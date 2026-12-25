/**
 * Helpers purs extraits de GlobalHealthStats (Mode Cliquet).
 */

export function hasPackAccess(packId, associationData, userData) {
  if (associationData?.isAdmin || associationData?.role === 'admin') return true;
  if (userData?.isSystemAdmin === true || userData?.role === 'super-admin' || userData?.role === 'mestre') return true;
  if (associationData?.appAccess?.[packId] === true) return true;
  const packs = associationData?.unlockedPacks || [];

  let userMaxLevel = 1;
  for (const p of packs) {
    if (p.includes('integrale')) userMaxLevel = Math.max(userMaxLevel, 4);
    else if (p.includes('gestion')) userMaxLevel = Math.max(userMaxLevel, 3);
    else if (p.includes('createur') || p.includes('association') || p.includes('essentiel')) {
      userMaxLevel = Math.max(userMaxLevel, 2);
    }
  }

  const levelMap = {
    ecosysteme: 4,
    dancador: 4,
    integrale: 4,
    manager: 3,
    vitrine: 3,
    gestion: 3,
    sequenceur: 2,
    createur: 2,
    association: 2,
    essentiel: 2,
  };
  const requiredLevel = levelMap[packId] || 5;

  if (packs.some((p) => p.includes(packId))) return true;
  return userMaxLevel >= requiredLevel;
}
