// Isolated visual fixture; excluded from production Vite build entries.
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/styles.css';
import '../src/official.css';
import LaunchBlock from '../src/components/LaunchBlock.jsx';
import Toolbox from '../src/components/Toolbox.jsx';
import TitleBar from '../src/components/TitleBar.jsx';
import CollectionRail from '../src/components/CollectionRail.jsx';
import { GameConfirmModal } from '../src/components/GameModals.jsx';
function Review() {
  const [status, setStatus] = useState(new URLSearchParams(location.search).get('initial') === 'install' ? 'not-installed' : 'downloading');
  const [action, setAction] = useState('');
  const [modal, setModal] = useState(false);
  const [edition, setEdition] = useState('fast');
  return <div className={`shell edition-${edition}`} style={{ background: '#242126' }}>
    <CollectionRail clientEdition={edition} onSwitchEdition={() => setEdition(edition === 'full' ? 'fast' : 'full')} />
    <TitleBar account={{ name: '这是用于检查顶部重叠的超长账户名称', account: '99999999', platform: 'qq' }} />
    <div style={{ padding: 32, color: '#fff' }}>按钮独立检查 · 当前状态：{status} · 最近操作：{action || '无'}</div>
    <button style={{ marginLeft: 32 }} onClick={() => setModal(true)}>检查弹窗按钮</button>
    <LaunchBlock version={status === 'not-installed' ? null : { name: 'fixture', version: '1', dir: 'fixture', verified: { ok: true } }}
      install={{ status, percent: 45, mode: 'install', bytesReceived: 45e6, bytesTotal: 100e6, bytesPerSecond: 5 * 1024 ** 2 }}
      progress={{ percent: 45 }} gameName="地下城与勇士" totalVersions={1}
      settingItems={[{ key: 'cancel-download', label: '取消下载' }]}
      onPause={() => { setAction('暂停'); setStatus('paused'); }}
      onResume={() => { setAction('继续'); setStatus('downloading'); }}
      onInstall={() => { setAction('安装'); setStatus('downloading'); }}
      onSelectSetting={() => { setAction('取消'); setStatus('cancelled'); }} />
    <Toolbox items={[]} />
    <GameConfirmModal open={modal} title="按钮外观核对" content="仅用于检查确认、取消及关闭按钮，不执行下载或删除。"
      onOk={() => { setAction('确定'); setModal(false); }} onCancel={() => setModal(false)} onClose={() => setModal(false)} />
  </div>;
}
createRoot(document.getElementById('root')).render(<Review />);
