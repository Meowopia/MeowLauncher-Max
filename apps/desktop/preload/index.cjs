const {contextBridge, ipcRenderer} = require('electron');
const invoke = name => (...args) => ipcRenderer.invoke(`max:${name}`, ...args);
contextBridge.exposeInMainWorld('max', {
  state: invoke('state'), select: invoke('select'), save: invoke('save'), inspect: invoke('inspect'), launch: invoke('launch'), preferences: invoke('preferences'),
  pickDirectory: invoke('pick-directory'), pickExecutable: invoke('pick-executable'), openFolder: invoke('open-folder'), website: invoke('website'), window: invoke('window'),
  onChange: callback => {const listener = (_event, data) => callback(data); ipcRenderer.on('max:changed', listener); return () => ipcRenderer.removeListener('max:changed', listener);},
});
