/**
 * Utilitaires de calcul des statuts d'abonnement et de la matrice de droits (Soft Lock)
 */
import { calculateTrialStatus } from './trialRights.js';
import { DEFAULT_ECOSYSTEM_ACCESS } from '../constants/ecosystemUrls.js';

export { calculateTrialStatus, DEFAULT_ECOSYSTEM_ACCESS };

export const CANONICAL_UNIVERSES = Object.freeze(['maracatu', 'batucada', 'sambareggae', 'samba', 'capoeira']);

export function normalizeUniverseKey(rawUniverse) {
  if (!rawUniverse || typeof rawUniverse !== 'string') return 'maracatu';
  const clean = rawUniverse.trim().toLowerCase().replace(/[\s_-]+/g, '');
  return CANONICAL_UNIVERSES.includes(clean) ? clean : 'maracatu';
}

export function calculateSubscriptionStatus(endDateStr, planType) {
  if (planType === 'permanent' || planType === 'mestre' || planType === 'exempt') {
    return { status: 'active', label: 'Permanent / Illimité', badgeClass: 'bg-purple-800 text-purple-100', daysRemaining: Infinity, isWarning: false, isExpired: false };
  }
  // Clause de sauvegarde / Grandfathering : groupes historiques sans date de fin explicite
  if (!endDateStr) {
    return { status: 'active', label: 'Actif (Inclus)', badgeClass: 'bg-emerald-700 text-white font-bold', daysRemaining: Infinity, isWarning: false, isExpired: false };
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expirationDate = new Date(endDateStr);
  expirationDate.setHours(0, 0, 0, 0);
  const diffDays = Math.ceil((expirationDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { status: 'expired', label: 'Restreint / Expiré', badgeClass: 'bg-red-800 text-red-100', daysRemaining: diffDays, isWarning: true, isExpired: true };
  }
  if (diffDays <= 7) {
    return { status: 'warning_7', label: `Relance (J-${diffDays})`, badgeClass: 'bg-orange-700 text-white font-bold animate-pulse', daysRemaining: diffDays, isWarning: true, isExpired: false };
  }
  if (diffDays <= 15) {
    return { status: 'warning_15', label: `Relance (J-${diffDays})`, badgeClass: 'bg-amber-700 text-white font-bold', daysRemaining: diffDays, isWarning: true, isExpired: false };
  }
  if (diffDays <= 30) {
    return { status: 'warning_30', label: `Relance (J-${diffDays})`, badgeClass: 'bg-yellow-600 text-white font-semibold', daysRemaining: diffDays, isWarning: true, isExpired: false };
  }
  return { status: 'active', label: 'Actif', badgeClass: 'bg-emerald-700 text-white font-bold', daysRemaining: diffDays, isWarning: false, isExpired: false };
}

export function getAccessRights(group, userData = null) {
  const trialInfo = calculateTrialStatus(userData);
  if (!group && !trialInfo) {
    return {
      canCreateEvents: false, canEditTreasury: false, isProSequencer: false, isReadOnlyManager: true,
      hasSequenceurAccess: false, hasManagerAccess: false, hasVitrineAccess: false, hasCantadorAccess: false, hasAfinadorAccess: false,
      ecosystemAccess: { ...DEFAULT_ECOSYSTEM_ACCESS, vitrine: false, sequenciador: false, dancador: false, hub: false, cantador: false, afinador: false },
      softLockBanner: "Aucun groupe sélectionné.",
      statusInfo: calculateSubscriptionStatus(null, 'none'),
      trialInfo: null
    };
  }

  const statusInfo = calculateSubscriptionStatus(group?.endDate, group?.planType);
  let isExpired = statusInfo.isExpired;

  // Accès aux applications (Toggles administratifs) - Repli rétrocompatible sur DEFAULT_ECOSYSTEM_ACCESS
  const hasSequenceurAccess = group?.appAccess?.sequenceur !== false || Boolean(trialInfo?.canWrite);
  const hasManagerAccess = group?.appAccess?.manager !== false || Boolean(trialInfo?.canWrite);
  const hasVitrineAccess = group?.appAccess?.vitrine !== false;
  const hasCantadorAccess = (group?.appAccess?.cantador ?? group?.ecosystemAccess?.cantador ?? DEFAULT_ECOSYSTEM_ACCESS.cantador) !== false || Boolean(trialInfo?.canWrite);
  const hasDancadorAccess = Boolean(group?.appAccess?.dancador) || Boolean(trialInfo?.canWrite);
  const resolvedAfinadorAccess =
    group?.appAccess?.afinador !== undefined
      ? Boolean(group.appAccess.afinador)
      : group?.ecosystemAccess?.afinador !== undefined
        ? Boolean(group.ecosystemAccess.afinador)
        : Boolean(DEFAULT_ECOSYSTEM_ACCESS.afinador);
  const hasAfinadorAccess = resolvedAfinadorAccess || Boolean(trialInfo?.canWrite);

  let isReadOnlyManager = isExpired || !hasManagerAccess;
  let canCreateEvents = !isExpired && hasManagerAccess;
  let canEditTreasury = !isExpired && hasManagerAccess;
  let isProSequencer = !isExpired && hasSequenceurAccess;
  let softLockBanner = null;

  if (trialInfo) {
    if (trialInfo.isTrialActive) {
      isExpired = false;
      isReadOnlyManager = false;
      canCreateEvents = true;
      canEditTreasury = true;
      isProSequencer = true;
      if (trialInfo.softLockBanner) softLockBanner = trialInfo.softLockBanner;
    } else if (trialInfo.isGracePeriod || trialInfo.isExpired) {
      isExpired = true;
      isReadOnlyManager = true;
      canCreateEvents = false;
      canEditTreasury = false;
      isProSequencer = false;
      softLockBanner = trialInfo.softLockBanner;
    }
  } else if (isExpired) {
    softLockBanner = "⚠️ Votre abonnement a expiré. Votre espace Manager est basculé en mode lecture seule. Les fonctionnalités d'écriture et de création sont désactivées jusqu'au renouvellement.";
  } else if (statusInfo.status === 'warning_7') {
    softLockBanner = `🚨 Urgence : Votre abonnement expire dans ${statusInfo.daysRemaining} jour(s). Pensez à renouveler pour conserver vos accès illimités.`;
  } else if (statusInfo.status === 'warning_15') {
    softLockBanner = `🔔 Rappel : Votre abonnement arrive à échéance dans ${statusInfo.daysRemaining} jours.`;
  } else if (statusInfo.status === 'warning_30') {
    softLockBanner = `ℹ️ Notification : Pensez au renouvellement annuel de votre Bloco d'ici ${statusInfo.daysRemaining} jours.`;
  }

  return {
    statusInfo: trialInfo ? { ...statusInfo, ...trialInfo } : statusInfo,
    trialInfo, isExpired, isReadOnlyManager, canCreateEvents, canEditTreasury, isProSequencer,
    hasSequenceurAccess, hasManagerAccess, hasVitrineAccess, hasCantadorAccess, hasDancadorAccess, hasAfinadorAccess,
    ecosystemAccess: {
      ...DEFAULT_ECOSYSTEM_ACCESS,
      ...(group?.ecosystemAccess || {}),
      cantador: hasCantadorAccess,
      afinador: hasAfinadorAccess,
    },
    universeAccess: {
      maracatu: true, batucada: false, sambareggae: false, samba: false, capoeira: false,
      ...(group?.universeAccess || {})
    },
    unlockedPacks: group?.unlockedPacks || [],
    softLockBanner
  };
}
