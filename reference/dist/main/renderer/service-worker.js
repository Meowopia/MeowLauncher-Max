// service-worker.js
const CONFIG = {
  CACHE_NAME: "video-cache-v1", // 缓存名称
  METADATA_KEY: "video-metadata", // 元数据键名
  CACHE_EXPIRATION: 30 * 24 * 60 * 60 * 1000, // 30天
  MAX_CACHE_COUNT: 10, // 最大缓存数量
  MAX_FETCH_PER_MONTH: 5, // 每月最大请求次数
};

const State = {
  cacheQueue: new Map(), // 缓存队列
  pendingCacheOps: new Map(), // 进行中的缓存操作
  isCleaning: false, // 清理操作状态
};

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// 请求拦截事件
self.addEventListener("fetch", (event) => {
  handleFetchRequest(event);
});

/**
 * 处理所有请求，拦截符合条件的视频请求
 */
async function handleFetchRequest(event) {
  event.respondWith(processVideoRequest(event));
}

/**
 * 处理视频请求的主流程
 */
async function processVideoRequest(event) {
  try {
    const url = new URL(event.request.url);
    const cacheKey = url.origin + url.pathname;
    // 只处理特定条件的视频请求
    if (
      !shouldInterceptVideoRequest(url) ||
      !(await checkRequestOrigin(event)) ||
      State.cacheQueue.has(cacheKey) ||
      State.pendingCacheOps.has(cacheKey)
    ) {
      return fetch(event.request);
    }

    return await handleVideoRequest(event.request);
  } catch (error) {
    console.error("[SW] 处理视频请求失败:", error);
    return fetch(event.request);
  }
}

/**
 * 判断是否应该拦截视频请求
 */
function shouldInterceptVideoRequest(url) {
  if (/\.mp4$/i.test(url.pathname) && url.hostname.includes("launcher")) {
    return true;
  }

  return false;
}

/**
 * 检查请求是否来自特定页面
 */
async function checkRequestOrigin(event) {
  if (!event.clientId) {
    return false;
  }

  try {
    const client = await self.clients.get(event.clientId);
    return client && client.url.includes("index.html");
  } catch (error) {
    console.error("[SW] 检查请求来源失败:", error);
    return false;
  }
}

/**
 * 处理单个视频请求
 */
async function handleVideoRequest(request) {
  const url = new URL(request.url);
  const cacheKey = url.origin + url.pathname;
  const fileName = getFileNameFromUrl(cacheKey);

  // console.log(`[SW] 处理视频请求: ${fileName}`);

  try {
    // 检查是否有有效缓存
    const cachedResponse = await getValidCachedResponse(cacheKey);
    if (cachedResponse) {
      return cachedResponse;
    }

    // 获取网络响应
    const networkResponse = await fetch(new Request(url, { headers: {} }), {
      mode: "no-cors",
    });

    // 异步缓存视频（不阻塞响应）
    scheduleVideoCaching(cacheKey, networkResponse.clone());

    // 立即返回网络响应
    return networkResponse;
  } catch (error) {
    console.error(`[SW] 处理视频失败: ${fileName}`, error);
  }
}

/**
 * 获取有效的缓存响应
 */
async function getValidCachedResponse(cacheKey) {
  const [cache, metadata] = await Promise.all([caches.open(CONFIG.CACHE_NAME), getMetadata()]);

  const cached = await cache.match(cacheKey);
  if (!cached) {
    return null;
  }

  const videoMeta = metadata[cacheKey] || {};
  const currentMonth = getCurrentMonth();

  // 如果月份不同，重置元数据
  if (videoMeta.month !== currentMonth) {
    return null;
  }

  // 检查缓存是否过期
  const isCacheValid = videoMeta.cacheTime && Date.now() - videoMeta.cacheTime < CONFIG.CACHE_EXPIRATION;

  // 检查拉取限制
  const isUnderFetchLimit = videoMeta.fetchCount < CONFIG.MAX_FETCH_PER_MONTH;

  if (isCacheValid && isUnderFetchLimit) {
    await updateVideoMetadata(cacheKey, {
      accessCount: (videoMeta.accessCount || 0) + 1,
      lastUsed: Date.now(),
    });

    // console.log(`[SW] 从缓存返回: ${getFileNameFromUrl(cacheKey)}`);
    return cached;
  }

  return null;
}

/**
 * 视频缓存（异步执行）
 */
function scheduleVideoCaching(cacheKey, response) {
  if (State.cacheQueue.has(cacheKey) || State.pendingCacheOps.has(cacheKey)) {
    return;
  }

  State.cacheQueue.set(cacheKey, {
    cacheKey,
    response,
    fileName: getFileNameFromUrl(cacheKey),
    timestamp: Date.now(),
  });

  console.log(`[SW] 加入缓存队列: ${getFileNameFromUrl(cacheKey)}`);

  // 延迟处理，避免阻塞
  setTimeout(processCacheQueue, 0);
}

/**
 * 处理缓存队列
 */
async function processCacheQueue() {
  if (State.pendingCacheOps.size > 0 || State.cacheQueue.size === 0) {
    return;
  }

  const [cacheKey, operation] = State.cacheQueue.entries().next().value;
  State.cacheQueue.delete(cacheKey);

  await processSingleCache(operation);

  if (State.cacheQueue.size > 0) {
    setTimeout(processCacheQueue, 0);
  }
}

/**
 * 处理单个缓存任务
 */
async function processSingleCache(operation) {
  const { cacheKey, response, fileName } = operation;

  // 标记为处理中
  State.pendingCacheOps.set(cacheKey, true);

  try {
    console.log(`[SW] 开始缓存: ${fileName}`);

    // 检查是否已缓存
    const cache = await caches.open(CONFIG.CACHE_NAME);
    const existing = await cache.match(cacheKey);

    if (existing) {
      console.log(`[SW] 视频已缓存: ${fileName}`);
      await updateCacheMetadata(cacheKey);
      return;
    }

    // 检查拉取限制
    const metadata = await getMetadata();
    const videoMeta = metadata[cacheKey] || {};
    const currentMonth = getCurrentMonth();

    if (videoMeta.fetchCount >= CONFIG.MAX_FETCH_PER_MONTH && videoMeta.month === currentMonth) {
      console.log(`[SW] 已达拉取限制，跳过缓存: ${fileName}`);
      return;
    }

    await performCleanupIfNeeded();

    const hasSpace = await ensureCacheSpace(cacheKey);
    if (!hasSpace) {
      console.log(`[SW] 缓存空间不足: ${fileName}`);
      return;
    }

    // 缓存视频
    await cache.put(cacheKey, response);
    console.log(`[SW] 缓存完成: ${fileName}`);

    // 更新元数据
    await updateCacheMetadata(cacheKey);
  } catch (error) {
    console.error(`[SW] 缓存失败: ${fileName}`, error);
  } finally {
    // 清理处理状态
    State.pendingCacheOps.delete(cacheKey);
  }
}

/**
 * 更新缓存元数据
 */
async function updateCacheMetadata(cacheKey) {
  const metadata = await getMetadata();
  const currentMonth = getCurrentMonth();
  const videoMeta = metadata[cacheKey] || {};

  // 如果月份不同，重置计数
  const newMeta =
    videoMeta.month === currentMonth ? { ...videoMeta } : { fetchCount: 0, accessCount: 0, month: currentMonth };

  await updateVideoMetadata(cacheKey, {
    ...newMeta,
    fetchCount: (newMeta.fetchCount || 0) + 1,
    cacheTime: Date.now(),
    lastUsed: Date.now(),
  });
}

async function ensureCacheSpace(newCacheKey) {
  const cache = await caches.open(CONFIG.CACHE_NAME);
  const requests = await cache.keys();

  const videoRequests = requests.filter((req) => !req.url.includes(CONFIG.METADATA_KEY));

  if (videoRequests.length < CONFIG.MAX_CACHE_COUNT) {
    return true;
  }

  return await makeSpaceForNewCache(newCacheKey);
}

async function makeSpaceForNewCache(newCacheKey) {
  try {
    const cache = await caches.open(CONFIG.CACHE_NAME);
    const requests = await cache.keys();
    const metadata = await getMetadata();

    // 过滤出可以删除的视频请求
    const candidateRequests = requests.filter(
      (req) => !req.url.includes(CONFIG.METADATA_KEY) && req.url !== newCacheKey,
    );

    if (candidateRequests.length === 0) {
      return false;
    }

    // 找到最久未使用的缓存
    let oldestRequest = null;
    let oldestTime = Infinity;

    for (const request of candidateRequests) {
      const videoMeta = metadata[request.url];
      const lastUsed = videoMeta?.lastUsed || 0;

      if (lastUsed < oldestTime) {
        oldestTime = lastUsed;
        oldestRequest = request;
      }
    }

    if (oldestRequest) {
      await cache.delete(oldestRequest);
      console.log(`[SW] 删除旧缓存: ${getFileNameFromUrl(oldestRequest.url)}`);
      return true;
    }

    return false;
  } catch (error) {
    console.error("[SW] 清理缓存空间失败:", error);
    return false;
  }
}

/**
 * 执行清理操作
 */
async function performCleanupIfNeeded() {
  if (State.isCleaning) {
    return; // 已经在清理中
  }

  State.isCleaning = true;

  try {
    await cleanupExpiredCache();
    await cleanupOldMetadata();
  } catch (error) {
    console.error("[SW] 清理操作失败:", error);
  } finally {
    State.isCleaning = false;
  }
}

/**
 * 清理过期缓存
 */
async function cleanupExpiredCache() {
  const cache = await caches.open(CONFIG.CACHE_NAME);
  const requests = await cache.keys();
  const metadata = await getMetadata();
  const now = Date.now();

  let changed = false;

  for (const request of requests) {
    const url = request.url;

    // 跳过元数据
    if (url.includes(CONFIG.METADATA_KEY)) {
      continue;
    }

    const videoMeta = metadata[url];
    const isExpired = !videoMeta?.cacheTime || now - videoMeta.cacheTime >= CONFIG.CACHE_EXPIRATION;

    if (isExpired) {
      await cache.delete(request);
      delete metadata[url];
      changed = true;
    }
  }

  if (changed) {
    await saveMetadata(metadata);
  }
}

/**
 * 清理旧元数据
 */
async function cleanupOldMetadata() {
  const metadata = await getMetadata();
  const currentMonth = getCurrentMonth();
  let changed = false;

  // 删除非本月的元数据
  Object.keys(metadata).forEach((key) => {
    if (metadata[key]?.month && metadata[key].month !== currentMonth) {
      delete metadata[key];
      changed = true;
    }
  });

  if (changed) {
    await saveMetadata(metadata);
  }
}

/**
 * 获取元数据
 */
async function getMetadata() {
  try {
    const cache = await caches.open(CONFIG.CACHE_NAME);
    const metadataUrl = new URL(CONFIG.METADATA_KEY, "http://localhost").href;
    const response = await cache.match(metadataUrl);

    if (response) {
      return (await response.json()) || {};
    }
  } catch (error) {
    console.error("[SW] 读取元数据失败:", error);
  }

  return {};
}

/**
 * 保存元数据
 */
async function saveMetadata(metadata) {
  try {
    const cache = await caches.open(CONFIG.CACHE_NAME);
    const metadataUrl = new URL(CONFIG.METADATA_KEY, "http://localhost").href;
    const response = new Response(JSON.stringify(metadata), {
      headers: { "Content-Type": "application/json" },
    });

    await cache.put(metadataUrl, response);
  } catch (error) {
    console.error("[SW] 保存元数据失败:", error);
  }
}

/**
 * 更新视频元数据
 */
async function updateVideoMetadata(cacheKey, updates) {
  try {
    const metadata = await getMetadata();
    const currentMeta = metadata[cacheKey] || {};
    const currentMonth = getCurrentMonth();

    // 如果月份不同，重置计数
    if (!currentMeta.month || currentMeta.month !== currentMonth) {
      metadata[cacheKey] = {
        fetchCount: 0,
        accessCount: 0,
        month: currentMonth,
        ...updates,
      };
    } else {
      metadata[cacheKey] = {
        ...currentMeta,
        ...updates,
      };
    }

    await saveMetadata(metadata);
  } catch (error) {
    console.error("[SW] 更新元数据失败:", error);
  }
}

/**
 * 获取当前月份（格式：YYYY-MM）
 */
function getCurrentMonth() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
}

/**
 * 从URL中提取文件名
 */
function getFileNameFromUrl(urlString) {
  try {
    const url = new URL(urlString);
    return url.pathname.split("/").pop() || "视频文件";
  } catch {
    if (typeof urlString === "string") {
      const lastSlash = urlString.lastIndexOf("/");
      return lastSlash >= 0 ? urlString.substring(lastSlash + 1) : urlString;
    }
    return "视频文件";
  }
}
