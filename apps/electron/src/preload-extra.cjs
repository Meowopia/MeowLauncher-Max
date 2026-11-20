const { contextBridge: meowBridge, ipcRenderer: meowIpc } = require('electron');
meowBridge.exposeInMainWorld('meow', {
  capabilities: { gameDownload: false, gameLaunch: false },
  content: { request: route => meowIpc.invoke('meow:content', route) },
  account: { login: input => meowIpc.invoke('meow:login', input), status: () => meowIpc.invoke('meow:status'), logout: () => meowIpc.invoke('meow:logout') },
  openRegistration: () => meowIpc.invoke('meow:register'),
  openSettings: () => meowIpc.invoke('meow:settings'),
  settings: { read: () => meowIpc.invoke('meow:config'), save: value => meowIpc.invoke('meow:save-config', value), pickClient: () => meowIpc.invoke('meow:pick-client') },
  plugins: () => meowIpc.invoke('meow:plugins')
});
