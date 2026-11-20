// Components share the MC naming convention, not their release cadence.
export const PRODUCT_NAME='MeowLauncher Max';
export const PRODUCT_ASSET_PREFIX='MeowLauncher-Max';
export const PRODUCT_VERSION='26.1-snapshot-8';
export const INTERNAL_VERSION='26.1.0-snapshot-8';
export const VERSION_PATTERN=/^(\d{2})\.([1-9]\d*)(?:\.([1-9]\d*))?(?:-(snapshot|pre|rc)-([1-9]\d*))?$/;
export function parseVersion(value){
  const m=VERSION_PATTERN.exec(value);
  if(!m)throw Error('版本格式无效。');
  return [Number(m[1]),Number(m[2]),Number(m[3]||0),({snapshot:0,pre:1,rc:2})[m[4]]??3,Number(m[5]||0)];
}
