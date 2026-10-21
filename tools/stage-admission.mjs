import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
export function stageAdmission(stage) {
 const ipc=path.join(stage,'main/modules/ipc.mjs'),preload=path.join(stage,'preload/preload.cjs');
 let source=fs.readFileSync(ipc,'utf8');
 const anchor="  logger.info('ipc registered',";
 if(!source.includes(anchor)||source.includes('registerMaxAdmissionIpc'))throw Error('Inspect shared IPC staging anchor');
 source="import { registerMaxAdmissionIpc } from './max-admission-ipc.mjs';\n"+source.replace(anchor,"  if (account) registerMaxAdmissionIpc({ipcMain, account, windows});\n"+anchor);
 fs.writeFileSync(ipc,source);
 source=fs.readFileSync(preload,'utf8');const preloadAnchor='  versionScheme:';
 if(!source.includes(preloadAnchor)||source.includes('maxAdmission:'))throw Error('Inspect preload staging anchor');
 source=source.replace(preloadAnchor,"  maxAdmission: Object.freeze({status: () => invoke('ml:max-admission:status'), resume: () => invoke('ml:max-admission:resume'), cancel: () => invoke('ml:max-admission:cancel')}),\n"+preloadAnchor);
 fs.writeFileSync(preload,source);
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))stageAdmission(process.argv[2]);
