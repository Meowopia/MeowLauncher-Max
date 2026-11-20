import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
let parserPath;
try{
  parserPath=require.resolve('@babel/parser');
}catch(error){
  if(error.code!=='MODULE_NOT_FOUND')throw error;
  // This fallback supports existing combined checkouts with the parser installed in the shared UI.
  parserPath=require.resolve('../../../shared/official-ui/node_modules/@babel/parser');
}
export const {parse}=require(parserPath);
