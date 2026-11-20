import path from 'node:path';
import {VERSION_PATTERN} from './product-version.mjs';

// Installed launcher directory is version-less: C:\Game\Mrad\Mrad Launcher.
// Legacy version-named directories are still recognized so an old installation
// keeps sharing Core/game/AppData instead of creating a second root.
export const LAUNCHER_DIRECTORY='Mrad Launcher';
export function installLayout(executable){
  const p=path.win32,dir=p.dirname(p.normalize(executable)),leaf=p.basename(dir);
  const root=leaf===LAUNCHER_DIRECTORY||VERSION_PATTERN.test(leaf)||/^\d+\.\d+\.\d+\.\d+$/.test(leaf)?p.dirname(dir):dir;
  return {root,launcher:p.join(root,LAUNCHER_DIRECTORY),core:p.join(root,'Mrad Core'),game:p.join(root,'Mrad Client'),appData:p.join(root,'AppData')};
}
