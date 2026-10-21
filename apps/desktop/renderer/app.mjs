const $ = selector => document.querySelector(selector);
const bridge = window.max;
let state, editingId, timer, launching = false;
const toast = message => {$('#toast').textContent = message; $('#toast').hidden = false; clearTimeout(timer); timer = setTimeout(() => {$('#toast').hidden = true;}, 6500);};
const result = async promise => {const response = await promise; if (!response.ok) throw new Error(response.error || '操作失败'); return response.data;};
const action = fn => async () => {try {await fn();} catch (error) {toast(error.message);}};
const selected = () => state.editions.find(e => e.id === state.selected);
function render(next) {
  state = {...state, ...next};
  const edition = selected();
  $('#versions').replaceChildren(...state.editions.map(e => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = `version${e.id === state.selected ? ' selected' : ''}`; button.dataset.version = e.id;
    button.setAttribute('aria-pressed', String(e.id === state.selected));
    const tile = document.createElement('span'); tile.className = 'version-tile'; tile.textContent = e.name.startsWith('115') ? '115' : e.name.slice(0, 2);
    const copy = document.createElement('span'); copy.className = 'version-copy';
    const title = document.createElement('strong'); title.textContent = e.name;
    const sub = document.createElement('small'); sub.textContent = e.running ? '入口运行中' : e.inspection.ready ? '已配置' : '待配置';
    copy.append(title, sub);
    const dot = document.createElement('span'); dot.className = `version-dot ${e.running ? 'running' : e.inspection.ready ? 'ready' : ''}`;
    button.append(tile, copy, dot); button.onclick = action(async () => render(await result(bridge.select(e.id)))); return button;
  }));
  $('#version-name').textContent = edition.name;
  $('#profile-badge').textContent = edition.running ? '入口运行中' : edition.inspection.ready ? '已配置' : '未就绪';
  $('#profile-badge').className = `badge ${edition.running ? 'running' : edition.inspection.ready ? 'ready' : ''}`;
  $('#client-title').textContent = edition.profile.directory ? edition.profile.executable : '添加你的游戏客户端';
  $('#client-path').textContent = edition.profile.directory || '选择本版本的客户端目录与启动入口';
  $('#client-path').title = edition.profile.directory;
  $('#configure').textContent = edition.profile.directory ? '管理客户端' : '配置客户端';
  $('#configure').disabled = edition.running;
  $('#launch').disabled = !edition.inspection.ready || edition.running || launching;
  $('#launch span').textContent = launching ? '启动中…' : edition.running ? '入口运行中' : edition.profile.entryType === 'loader' ? '打开登录器' : '开始游戏';
  $('#launch-status').textContent = edition.running ? `入口进程运行中 · PID ${edition.pid || '…'}` : edition.inspection.ready ? `${edition.name} · 客户端已就绪` : '尚未完成客户端配置';
  $('#launch-hint').textContent = edition.running ? '入口进程状态不代表已连接或进入游戏' : edition.inspection.ready ? '使用本版本独立保存的入口与参数' : '先配置本版本的启动入口';
  $('#close-to-tray').checked = state.closeToTray;
  $('#app-version').textContent = state.version || '26.3-snapshot-1';
}
function openProfile() {
  const e = selected(); if (e.running) {toast('该版本入口正在运行，退出后再修改配置。'); return;}
  editingId = e.id;
  $('#profile-title').textContent = `${e.name} · 客户端配置`;
  $('#directory').value = e.profile.directory; $('#executable').value = e.profile.executable;
  $('#entry-type').value = e.profile.entryType; $('#args').value = JSON.stringify(e.profile.args, null, 2);
  $('#confirmed').checked = e.profile.confirmed; $('#profile-error').textContent = ''; $('#profile-dialog').showModal();
}
$('#configure').onclick = openProfile; $('#configure-args').onclick = openProfile;
for (const id of ['profile-close','profile-cancel']) $(`#${id}`).onclick = () => $('#profile-dialog').close();
for (const id of ['inspection-close','inspection-done']) $(`#${id}`).onclick = () => $('#inspection-dialog').close();
for (const id of ['settings-close','settings-done']) $(`#${id}`).onclick = () => $('#settings-dialog').close();
$('#browse-directory').onclick = action(async () => {const dir = await result(bridge.pickDirectory()); if (dir) {$('#directory').value = dir; $('#confirmed').checked = false;}});
$('#browse-executable').onclick = action(async () => {const picked = await result(bridge.pickExecutable($('#directory').value)); if (picked) {$('#directory').value = picked.directory; $('#executable').value = picked.executable; $('#confirmed').checked = false;}});
for (const id of ['directory','executable','entry-type','args']) $(`#${id}`).addEventListener('input', () => {$('#confirmed').checked = false;});
$('#profile-form').onsubmit = async event => {
  event.preventDefault(); $('#profile-error').textContent = ''; $('#profile-save').disabled = true;
  try {
    let args; try {args = JSON.parse($('#args').value);} catch {throw new Error('启动参数格式不正确，请填写 JSON 数组，例如 ["--host-ip=127.0.0.1"]。');}
    render(await result(bridge.save(editingId, {directory: $('#directory').value, executable: $('#executable').value, entryType: $('#entry-type').value, args, confirmed: $('#confirmed').checked})));
    $('#profile-dialog').close(); toast('配置已保存，仅对当前版本生效。');
  } catch (error) {$('#profile-error').textContent = error.message;} finally {$('#profile-save').disabled = false;}
};
$('#inspect').onclick = action(async () => {
  const inspection = await result(bridge.inspect(state.selected));
  $('#inspection-items').replaceChildren(...inspection.checks.map(c => {
    const item = document.createElement('div'); item.className = 'check-item'; item.dataset.ok = c.ok;
    const title = document.createElement('strong'); title.textContent = `${c.ok ? '✓' : '○'} ${c.label}${c.optional ? '（提示）' : ''}`;
    const detail = document.createElement('p'); detail.textContent = c.detail; item.append(title, detail); return item;
  })); $('#inspection-dialog').showModal();
});
$('#open-client').onclick = action(() => result(bridge.openFolder(state.selected)));
$('#data-folder').onclick = action(() => result(bridge.openFolder('data')));
$('#website').onclick = action(() => result(bridge.website()));
$('#settings').onclick = () => $('#settings-dialog').showModal();
$('#close-to-tray').onchange = action(async () => render(await result(bridge.preferences($('#close-to-tray').checked))));
document.querySelectorAll('[data-window]').forEach(b => {b.onclick = action(() => result(bridge.window(b.dataset.window)));});
$('#quit').onclick = action(() => result(bridge.window('quit')));
$('#launch').onclick = action(async () => {
  if (launching) return; const id = state.selected; launching = true; render(state);
  try {await result(bridge.launch(id)); toast('启动入口已创建。请在配套登录器或游戏中确认登录结果。');}
  finally {launching = false; render(await result(bridge.state()));}
});
window.addEventListener('error', e => toast(`界面异常：${e.message}`));
if (bridge) {bridge.onChange(render); result(bridge.state()).then(render).catch(e => toast(e.message));}
else {$('#launch-hint').textContent = '请使用 MeowLauncher Max.exe 打开'; toast('未连接桌面服务，请从 EXE 启动。');}
