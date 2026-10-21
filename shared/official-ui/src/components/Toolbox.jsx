import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import iconArrowLeft from '../assets/official/launcher/toolbox/icon-toolbox-arrow-left-BrKg6qYR.png';
import iconChecked from '../assets/official/launcher/toolbox/icon-toolbox-checked-CRWpwXBN.png';
import iconTip from '../assets/official/launcher/toolbox/icon-toolbox-tip-CjHac-MQ.png';
import iconUnchecked from '../assets/official/launcher/toolbox/icon-toolbox-unchecked-bEgwvyFM.png';
import iconWrench from '../assets/official/launcher/toolbox/icon-toolbox-wrench-NIwi5Nqa.svg';

// Official lobby toolbox (index-UfOIYXJv.js `toolboxWrapper` component + the
// `index-sfv3_ks8.css` module rules). The official build binds its entries to
// the launcher quick-link config returned by the server; this replica keeps the
// documented adapter contract (`items` in, `onActivate(id)` out) and ships a
// local quick-entry set that maps to windows the launcher really supports.
const PANEL_MIN_HEIGHT = 372;
const PANEL_MAX_HEIGHT = 580;
const DEFAULT_VISIBLE_COUNT = 8;
const CLOSE_DELAY_MS = 300;
const DEFAULT_STORAGE_KEY = 'meow.toolbox.v1';

function readStorage(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage disabled - panel still works, settings just are not persisted */
  }
}

function Chevron({ direction }) {
  const path = direction === 'up' ? 'M2 8L6 4L10 8' : 'M2 4L6 8L10 4';
  return (
    <svg viewBox="0 0 12 12" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d={path} strokeLinecap="butt" strokeLinejoin="miter" />
    </svg>
  );
}

function SortHandle({ className }) {
  const dots = [];
  for (let row = 0; row < 3; row += 1) {
    dots.push(
      <rect key={`l${row}`} x="1" y={1 + row * 5} width="2" height="2" fill="#FFFFFF66" />,
      <rect key={`r${row}`} x="6" y={1 + row * 5} width="2" height="2" fill="#FFFFFF66" />,
    );
  }
  return (
    <svg className={className} viewBox="0 0 12 18" fill="none">
      {dots}
    </svg>
  );
}

export default function Toolbox({ items = [], onActivate, storageKey = DEFAULT_STORAGE_KEY }) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState('tools');
  const [panelHeight, setPanelHeight] = useState(undefined);
  const [newExpanded, setNewExpanded] = useState(true);
  const [newSeen, setNewSeen] = useState([]);
  const [ordered, setOrdered] = useState([]);
  const [cards, setCards] = useState([]);
  const [sorting, setSorting] = useState(false);
  const [sortBackup, setSortBackup] = useState(null);
  const [dragId, setDragId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);
  const [resizing, setResizing] = useState(false);

  const wrapperRef = useRef(null);
  const panelRef = useRef(null);
  const closeTimer = useRef(null);
  const resizeState = useRef(null);
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const itemMap = useMemo(() => {
    const map = new Map();
    items.forEach((item) => map.set(item.id, item));
    return map;
  }, [items]);

  const defaultVisibleIds = useCallback(() => {
    const ids = items.filter((item) => !item.isNew).slice(0, DEFAULT_VISIBLE_COUNT).map((item) => item.id);
    items.forEach((item) => {
      if (item.isNew) ids.push(item.id);
    });
    return ids;
  }, [items]);

  const persist = useCallback(
    (nextOrdered, extras = {}) => {
      writeStorage(storageKey, {
        order: nextOrdered.map((item) => item.id),
        visible: nextOrdered.filter((item) => item.visible).map((item) => item.id),
        newExpanded: extras.newExpanded !== undefined ? extras.newExpanded : newExpanded,
        newSeen: extras.newSeen !== undefined ? extras.newSeen : newSeen,
        panelHeight: extras.panelHeight !== undefined ? extras.panelHeight : panelHeight,
      });
    },
    [storageKey, newExpanded, newSeen, panelHeight],
  );

  // Merge the quick-entry set with the persisted order / visibility, exactly the
  // way the official `_r()` merge does (unknown saved ids are dropped, newly
  // shipped entries are appended, new entries start visible).
  useEffect(() => {
    const saved = readStorage(storageKey) || {};
    const savedOrder = Array.isArray(saved.order) ? saved.order : [];
    const ids = [
      ...savedOrder.filter((id) => itemMap.has(id)),
      ...items.filter((item) => !savedOrder.includes(item.id)).map((item) => item.id),
    ];
    const visibleSet = Array.isArray(saved.visible) ? new Set(saved.visible) : null;
    const defaults = new Set(defaultVisibleIds());
    const next = ids.map((id) => {
      const item = itemMap.get(id);
      return { ...item, visible: visibleSet ? visibleSet.has(id) : defaults.has(id) };
    });
    setOrdered(next);
    setNewExpanded(saved.newExpanded !== false);
    setNewSeen(Array.isArray(saved.newSeen) ? saved.newSeen : []);
    setPanelHeight(typeof saved.panelHeight === 'number' ? saved.panelHeight : undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey, itemMap]);

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    if (resizing || resizeState.current) return;
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      setOpen(false);
      setMode('tools');
    }, CLOSE_DELAY_MS);
  }, [clearCloseTimer, resizing]);

  const openPanel = useCallback(() => {
    clearCloseTimer();
    setOpen(true);
  }, [clearCloseTimer]);

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer]);

  const newItems = ordered.filter((item) => item.isNew);
  const regularItems = ordered.filter((item) => !item.isNew && item.visible);
  const hasUnseen = newItems.some((item) => !newSeen.includes(item.id));

  const renderGridItem = (item, withNewBadge) => (
    <div
      key={item.id}
      className="toolbox-item"
      onClick={(event) => {
        event.stopPropagation();
        if (onActivate) onActivate(item.id);
      }}
    >
      {withNewBadge ? <div className="toolbox-new-badge">NEW</div> : null}
      <div
        className="toolbox-icon-wrapper"
        style={item.iconUrl ? { '--toolbox-custom-icon': `url(${item.iconUrl})` } : undefined}
      >
        <i
          className={`toolbox-item-icon${
            item.iconUrl ? ' is-custom' : item.iconClass ? ` is-${item.iconClass}` : ' is-placeholder'
          }`}
        />
      </div>
      <span className="toolbox-item-label">{item.label}</span>
    </div>
  );

  const toggleNewExpanded = (event) => {
    event.stopPropagation();
    const next = !newExpanded;
    setNewExpanded(next);
    persist(ordered, { newExpanded: next });
  };

  const enterCustomize = () => {
    clearCloseTimer();
    setCards(
      ordered.map((item) => ({
        id: item.id,
        label: item.label,
        isNew: item.isNew,
        iconUrl: item.iconUrl,
        iconClass: item.iconClass,
        visible: item.visible,
      })),
    );
    setSorting(false);
    setMode('customize');
    setOpen(true);
  };

  const backToTools = () => {
    setSorting(false);
    setMode('tools');
  };

  const toggleCard = (id) => {
    if (sorting) return;
    setCards((current) => current.map((card) => (card.id === id ? { ...card, visible: !card.visible } : card)));
  };

  const enterSorting = () => {
    setSortBackup(cards.map((card) => ({ ...card })));
    setSorting(true);
  };

  const confirmSorting = () => setSorting(false);

  const cancelSorting = () => {
    if (sortBackup) setCards(sortBackup.map((card) => ({ ...card })));
    setSortBackup(null);
    setSorting(false);
  };

  // Persist the customize panel and return to the tools grid (official `C()`).
  const saveCustomize = () => {
    const next = cards.map((card) => ({ ...card }));
    setOrdered(next);
    persist(next);
    setSorting(false);
    setMode('tools');
  };

  // Restore the default visible set (official `T()` / 恢复默认).
  const restoreDefault = () => {
    const defaults = new Set(defaultVisibleIds());
    const next = items.map((item) => ({ ...item, visible: defaults.has(item.id) }));
    setCards(next.map((item) => ({ ...item })));
    setOrdered(next);
    persist(next);
    setSorting(false);
  };

  const handleDragStart = (event, id) => {
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', id);
    event.stopPropagation();
    setDragId(id);
    setDragOverId(null);
  };

  const handleDragOver = (event, id) => {
    event.preventDefault();
    event.stopPropagation();
    if (dragId && dragId !== id) setDragOverId(id);
  };

  const handleDragLeave = () => setDragOverId(null);

  const handleDrop = (event, id) => {
    event.preventDefault();
    event.stopPropagation();
    const sourceId = event.dataTransfer.getData('text/plain');
    setDragId(null);
    setDragOverId(null);
    if (!sourceId || sourceId === id) return;
    setCards((current) => {
      const from = current.findIndex((card) => card.id === sourceId);
      const to = current.findIndex((card) => card.id === id);
      if (from === -1 || to === -1) return current;
      const next = [...current];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });
  };

  const handleDragEnd = () => {
    setDragId(null);
    setDragOverId(null);
  };

  // Official resize handle: drag the top edge between 372 and 580 px, persist the
  // height on mouse-up and close the panel when the pointer lands outside it.
  const startResize = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const startY = event.clientY;
    const startHeight = panelHeight || panelRef.current?.offsetHeight || PANEL_MIN_HEIGHT;
    resizeState.current = { startY, startHeight };
    let latestHeight = startHeight;
    setResizing(true);

    const onMove = (moveEvent) => {
      if (!resizeState.current) return;
      const delta = resizeState.current.startY - moveEvent.clientY;
      latestHeight = Math.min(PANEL_MAX_HEIGHT, Math.max(PANEL_MIN_HEIGHT, resizeState.current.startHeight + delta));
      setPanelHeight(latestHeight);
    };
    const onUp = (upEvent) => {
      resizeState.current = null;
      setResizing(false);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
      persist(ordered, { panelHeight: latestHeight });
      const wrapper = wrapperRef.current;
      if (wrapper && !wrapper.contains(document.elementFromPoint(upEvent.clientX, upEvent.clientY))) {
        scheduleClose();
      }
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  };

  return (
    <div className="toolbox-wrapper" ref={wrapperRef} onMouseEnter={openPanel} onMouseLeave={scheduleClose}>
      <button type="button" className={`toolbox-button${open ? ' is-active' : ''}`} aria-label="工具箱" aria-expanded={open} onClick={openPanel}>
        <img className="toolbox-icon" src={iconWrench} alt="" draggable={false} />
        <span className="toolbox-label">工具箱</span>
        {hasUnseen ? <span className="toolbox-badge" /> : null}
      </button>

      {open ? (
        <div
          className={`toolbox-panel${mode === 'customize' ? ' is-customize' : ''}`}
          style={panelHeight ? { height: `${panelHeight}px` } : undefined}
          ref={panelRef}
        >
          <div className="toolbox-resize-handle" onMouseDown={startResize} />

          {mode === 'tools' ? (
            <>
              <div className="toolbox-panel-header">
                <span className="toolbox-panel-title">工具箱</span>
                <div
                  className="toolbox-customize-btn"
                  onClick={(event) => {
                    event.stopPropagation();
                    enterCustomize();
                  }}
                >
                  自定义
                </div>
              </div>
              <div className="toolbox-panel-content">
                {newItems.length > 0 ? (
                  <div className="toolbox-section toolbox-section-new">
                    <div className="toolbox-section-header">
                      <span className="toolbox-section-title">新功能推荐</span>
                      <div className="toolbox-expand-btn" onClick={toggleNewExpanded}>
                        <Chevron direction={newExpanded ? 'up' : 'down'} />
                      </div>
                    </div>
                    {newExpanded ? <div className="toolbox-grid">{newItems.map((item) => renderGridItem(item, true))}</div> : null}
                  </div>
                ) : null}
                <div className="toolbox-section">
                  <div className="toolbox-section-header">
                    <span className="toolbox-section-title">常用功能</span>
                  </div>
                  <div className="toolbox-grid">
                    {regularItems.length > 0 ? (
                      regularItems.map((item) => renderGridItem(item, false))
                    ) : (
                      <div className="toolbox-empty-state">暂无快捷入口</div>
                    )}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="toolbox-customize-panel">
              <div className="toolbox-customize-topbar">
                <img
                  src={iconArrowLeft}
                  alt="返回"
                  className={`toolbox-customize-back${sorting ? ' is-disabled' : ''}`}
                  onClick={sorting ? undefined : backToTools}
                />
                <span className="toolbox-customize-title">自定义工具箱</span>
              </div>
              <div className="toolbox-subheader">
                <div className="toolbox-subheader-content">
                  <img className="toolbox-info-icon" src={iconTip} alt="" />
                  <span className="toolbox-hint-text">支持自定义显示、排序、设置将随账号保存</span>
                </div>
                <div className="toolbox-subheader-actions">
                  {sorting ? (
                    <>
                      <button type="button" className="toolbox-sort-action-btn is-confirm" onClick={confirmSorting}>
                        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M10 3L4.5 8.5L2 6" strokeLinecap="butt" strokeLinejoin="miter" />
                        </svg>
                      </button>
                      <button type="button" className="toolbox-sort-action-btn" onClick={cancelSorting}>
                        <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M9 3L3 9M3 3L9 9" strokeLinecap="butt" strokeLinejoin="miter" />
                        </svg>
                      </button>
                    </>
                  ) : (
                    <button type="button" className="toolbox-sort-btn" onClick={enterSorting}>
                      排序
                    </button>
                  )}
                </div>
              </div>
              <div className="toolbox-customize-body">
                {cards.length === 0 ? (
                  <div className="toolbox-customize-empty">暂无可配置项</div>
                ) : (
                  <div className="toolbox-card-grid">
                    {cards.map((card) => (
                      <div
                        key={card.id}
                        draggable={sorting}
                        className={[
                          'toolbox-card',
                          card.visible ? 'is-checked' : '',
                          sorting ? 'is-sorting' : 'no-drag',
                          dragId === card.id ? 'is-dragging' : '',
                          dragOverId === card.id ? 'is-drag-over' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onClick={sorting ? undefined : () => toggleCard(card.id)}
                        onDragStart={sorting ? (event) => handleDragStart(event, card.id) : undefined}
                        onDragOver={sorting ? (event) => handleDragOver(event, card.id) : undefined}
                        onDragLeave={sorting ? handleDragLeave : undefined}
                        onDrop={sorting ? (event) => handleDrop(event, card.id) : undefined}
                        onDragEnd={sorting ? handleDragEnd : undefined}
                      >
                        {sorting ? (
                          <SortHandle className="toolbox-sort-handle" />
                        ) : (
                          <div className="toolbox-card-check">
                            <img src={card.visible ? iconChecked : iconUnchecked} alt={card.visible ? '已选中' : '未选中'} />
                          </div>
                        )}
                        {card.isNew ? <span className="toolbox-card-new-badge">NEW</span> : null}
                        <div className="toolbox-card-icon-wrapper">
                          <i
                            className="toolbox-card-icon"
                            style={card.iconUrl ? { '--toolbox-card-icon': `url(${card.iconUrl})` } : undefined}
                          />
                        </div>
                        <div className="toolbox-card-label">{card.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              {sorting ? null : (
                <div className="toolbox-customize-footer">
                  <button type="button" className="toolbox-save-btn" onClick={saveCustomize}>
                    保存
                  </button>
                  <button type="button" className="toolbox-restore-btn" onClick={restoreDefault}>
                    恢复默认
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
