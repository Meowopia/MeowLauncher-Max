export const legacyClientProfile = 'cn-56.4.15.0';

export function supportsClientProfile(profile) {
  return profile === legacyClientProfile || profile === 'cn-56.5.13.0';
}
