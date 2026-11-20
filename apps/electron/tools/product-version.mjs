import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {PRODUCT_NAME,PRODUCT_ASSET_PREFIX,PRODUCT_VERSION,INTERNAL_VERSION,parseVersion} from '../src/product-version.mjs';
const project=fileURLToPath(new URL('..',import.meta.url));
const metadata=JSON.parse(fs.readFileSync(path.join(project,'package.json'),'utf8'));
if(metadata.version!==INTERNAL_VERSION)throw Error('Launcher package version differs from its product version');
parseVersion(PRODUCT_VERSION);
export {PRODUCT_NAME,PRODUCT_ASSET_PREFIX,PRODUCT_VERSION,INTERNAL_VERSION};
