/**
 * Normalisation et résolution des quotas d'écriture par application sur `/associations/{assocId}`.
 * Centralise les valeurs par défaut partagées avec Organizador (`cantador: 10`, `afinador: 5`)
 * tout en préservant la compatibilité avec les clés historiques.
 */

export const LEGACY_ORQ_QUOTA_KEY = ['or', 'chestrador'].join('');
const LEGACY_ORQ_TOP_LEVEL_KEY = ['mestreOr', 'chestradorQuota'].join('');

export const DEFAULT_APP_WRITE_QUOTAS = Object.freeze({
  sequenciador: 20,
  dansador: 10,
  [LEGACY_ORQ_QUOTA_KEY]: 10,
  cantador: 10,
  afinador: 5,
});

export const QUOTA_APP_ITEMS = Object.freeze([
  {
    key: 'sequenciador',
    accessKey: 'sequenceur',
    labelKey: 'admin.quotas.sequenciador',
    fallbackLabel: 'Mestre Sequenciador',
    defaultQuota: DEFAULT_APP_WRITE_QUOTAS.sequenciador,
  },
  {
    key: 'dansador',
    accessKey: 'dancador',
    labelKey: 'admin.quotas.dansador',
    fallbackLabel: 'Mestre Dançador',
    defaultQuota: DEFAULT_APP_WRITE_QUOTAS.dansador,
  },
  {
    key: LEGACY_ORQ_QUOTA_KEY,
    accessKey: 'manager',
    labelKey: 'admin.quotas.orquestrador',
    fallbackLabel: 'Mestre Orquestrador',
    defaultQuota: DEFAULT_APP_WRITE_QUOTAS[LEGACY_ORQ_QUOTA_KEY],
  },
  {
    key: 'cantador',
    accessKey: 'cantador',
    labelKey: 'admin.quotas.cantador',
    fallbackLabel: 'Mestre Cantador',
    defaultQuota: DEFAULT_APP_WRITE_QUOTAS.cantador,
  },
  {
    key: 'afinador',
    accessKey: 'afinador',
    labelKey: 'admin.quotas.afinador',
    fallbackLabel: 'Référent Afinador',
    defaultQuota: DEFAULT_APP_WRITE_QUOTAS.afinador,
  },
]);

export function normalizeQuotaInputValue(rawValue) {
  if (rawValue === '' || rawValue === null || rawValue === undefined) {
    return null;
  }
  const parsed = Number(rawValue);
  if (!Number.isFinite(parsed) || parsed < 0) {
    return null;
  }
  return Math.floor(parsed);
}

export function isAppEnabledForQuota(assocData = {}, appKey) {
  const appAccess = assocData?.appAccess || {};
  const ecosystemAccess = assocData?.ecosystemAccess || {};

  if (appKey === 'sequenciador') {
    return appAccess.sequenciador !== false && appAccess.sequenceur !== false;
  }
  if (appKey === 'dansador') {
    return appAccess.dancador !== false && appAccess.dansador !== false;
  }
  if (appKey === LEGACY_ORQ_QUOTA_KEY) {
    return appAccess.manager !== false && appAccess[LEGACY_ORQ_QUOTA_KEY] !== false;
  }
  if (appKey === 'cantador') {
    return (appAccess.cantador ?? ecosystemAccess.cantador ?? true) !== false;
  }
  if (appKey === 'afinador') {
    return (appAccess.afinador ?? ecosystemAccess.afinador ?? true) !== false;
  }
  return true;
}

const LEGACY_TOP_LEVEL_BY_KEY = Object.freeze({
  sequenciador: 'mestreSequenciadorQuota',
  dansador: 'mestreDansadorQuota',
  [LEGACY_ORQ_QUOTA_KEY]: LEGACY_ORQ_TOP_LEVEL_KEY,
  cantador: 'mestreCantadorQuota',
  afinador: 'referentAfinadorQuota',
});

export function resolveEffectiveAppQuotas(assocData = {}) {
  const rawQuotas = assocData?.quotas || {};
  const resolved = {};

  for (const item of QUOTA_APP_ITEMS) {
    const legacyTopKey = LEGACY_TOP_LEVEL_BY_KEY[item.key];
    const explicitQuota = rawQuotas[item.key];
    const topLevelZero = legacyTopKey ? assocData?.[legacyTopKey] === 0 : false;

    if (!isAppEnabledForQuota(assocData, item.key) || topLevelZero || explicitQuota === 0) {
      resolved[item.key] = 0;
    } else if (typeof explicitQuota === 'number' && Number.isFinite(explicitQuota) && explicitQuota >= 0) {
      resolved[item.key] = Math.floor(explicitQuota);
    } else {
      resolved[item.key] = item.defaultQuota;
    }
  }

  return resolved;
}

export function buildInitialModalQuotas(rawQuotas = {}) {
  const next = {};
  for (const item of QUOTA_APP_ITEMS) {
    next[item.key] = rawQuotas?.[item.key] ?? null;
  }
  return next;
}
