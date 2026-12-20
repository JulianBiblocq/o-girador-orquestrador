import { sanitizePitchHz } from './pitchHzContract.js';

export const SUPPORTED_UNIVERSES = Object.freeze([
  'maracatu',
  'batucada',
  'sambareggae',
  'samba',
  'capoeira',
]);

/**
 * Normalise un identifiant d'univers vers l'une des 5 clés canoniques.
 * @param {unknown} raw
 * @returns {string}
 */
export function normalizeUniverseKey(raw) {
  const cleaned = String(raw || '').trim().toLowerCase();
  if (!cleaned) return 'maracatu';
  if (cleaned === 'samba-reggae' || cleaned === 'samba_reggae' || cleaned === 'sambareggae' || cleaned === 'afrosamba') {
    return 'sambareggae';
  }
  if (cleaned === 'samba' || cleaned === 'samba_enredo' || cleaned === 'samba-enredo' || cleaned === 'pagode') {
    return 'samba';
  }
  if (SUPPORTED_UNIVERSES.includes(cleaned)) return cleaned;
  return 'maracatu';
}

/**
 * Résout l'univers actif d'une association depuis ses champs Firestore.
 * @param {Record<string, any> | null | undefined} associationData
 * @returns {string}
 */
export function resolveAssociationUniverse(associationData) {
  const explicit =
    associationData?.univers ??
    associationData?.universe ??
    associationData?.universeId ??
    associationData?.style;
  if (explicit) return normalizeUniverseKey(explicit);

  const access = associationData?.universeAccess;
  if (access && typeof access === 'object' && !access.maracatu) {
    const enabledOthers = SUPPORTED_UNIVERSES.filter((key) => key !== 'maracatu' && access[key] === true);
    if (enabledOthers.length === 1) return enabledOthers[0];
  }
  return 'maracatu';
}

/**
 * Formate une fréquence en Hz à la française/portugaise (ex: 440 -> "440", 435.8 -> "435,8").
 * @param {number} hz
 * @returns {string}
 */
export function formatPitchHz(hz) {
  const num = Number(hz);
  if (!Number.isFinite(num)) return '440';
  const rounded = Math.round(num * 100) / 100;
  return String(rounded).replace('.', ',');
}

function isPositiveFinite(val) {
  const num = typeof val === 'number' ? val : Number(val);
  return Number.isFinite(num) && num > 0;
}

function findReferenceBellInSlots(bells) {
  if (!Array.isArray(bells)) return null;
  const ref = bells.find((bell) => bell?.isReference && isPositiveFinite(bell?.targetHz ?? bell?.hz));
  return ref ? Number(ref.targetHz ?? ref.hz) : null;
}

/**
 * Extrait la fréquence de la cloche étalon si calibrée.
 * @param {Record<string, any> | null | undefined} batuqueTuning
 * @returns {number | null}
 */
export function extractReferenceBellHz(batuqueTuning) {
  if (!batuqueTuning || typeof batuqueTuning !== 'object') return null;

  const rootBellHz = findReferenceBellInSlots(batuqueTuning.bells);
  if (rootBellHz !== null) return Math.round(rootBellHz * 10) / 10;

  if (Array.isArray(batuqueTuning.sections)) {
    for (const section of batuqueTuning.sections) {
      const sectionBellHz = findReferenceBellInSlots(section?.bells);
      if (sectionBellHz !== null) return Math.round(sectionBellHz * 10) / 10;
      if (Array.isArray(section?.variants)) {
        for (const variant of section.variants) {
          const variantBellHz = findReferenceBellInSlots(variant?.bells);
          if (variantBellHz !== null) return Math.round(variantBellHz * 10) / 10;
        }
      }
    }
  }

  if (isPositiveFinite(batuqueTuning.referenceBellHz)) {
    return Math.round(Number(batuqueTuning.referenceBellHz) * 10) / 10;
  }
  return null;
}

function hasBellTarget(bells) {
  return Array.isArray(bells) && bells.some((b) => isPositiveFinite(b?.targetHz ?? b?.hz));
}

function hasVariantTarget(variant) {
  if (!variant || typeof variant !== 'object') return false;
  if (isPositiveFinite(variant.mestreTargetHz)) return true;
  if (isPositiveFinite(variant.dualHeadTargets?.batterHz)) return true;
  return hasBellTarget(variant.bells);
}

function hasSectionTarget(section) {
  if (!section || typeof section !== 'object') return false;
  if (isPositiveFinite(section.mestreTargetHz) || isPositiveFinite(section.targetHz)) return true;
  if (isPositiveFinite(section.dualHeadTargets?.batterHz)) return true;
  if (hasBellTarget(section.bells)) return true;
  if (Array.isArray(section.variants) && section.variants.some(hasVariantTarget)) return true;
  return false;
}

/**
 * Compte le nombre de pupitres ayant une cible fréquentielle configurée.
 * @param {Record<string, any> | null | undefined} batuqueTuning
 * @returns {number}
 */
export function countConfiguredSections(batuqueTuning) {
  if (!batuqueTuning || !Array.isArray(batuqueTuning.sections)) return 0;
  return batuqueTuning.sections.filter(hasSectionTarget).length;
}

/**
 * Consolide les informations d'accordage issues de batuqueTuning et associationData.
 * @param {Record<string, any> | null | undefined} batuqueTuning
 * @param {Record<string, any> | null | undefined} associationData
 */
export function extractBatuqueTuningSummary(batuqueTuning, associationData) {
  const hasBatuqueTuning = Boolean(batuqueTuning && typeof batuqueTuning === 'object');
  const rawPitchHz = batuqueTuning?.referencePitchHz ?? associationData?.referencePitchHz;
  return {
    diapasonHz: sanitizePitchHz(rawPitchHz),
    referenceBellHz: extractReferenceBellHz(batuqueTuning),
    configuredSectionsCount: countConfiguredSections(batuqueTuning),
    hasBatuqueTuning,
  };
}

/**
 * Retourne les identifiants candidats pour `/groups/{groupId}/config/batuqueTuning`
 * (forme normalisée en minuscules en priorité, puis variante brute si différente).
 * @param {string | null | undefined} groupId
 * @param {Record<string, any> | null | undefined} associationData
 * @returns {string[]}
 */
export function getBatuqueTuningCandidateGroupIds(groupId, associationData) {
  const raw = String(groupId || associationData?.groupId || associationData?.id || '').trim();
  if (!raw) return [];
  const norm = raw.toLowerCase();
  return norm === raw ? [norm] : [norm, raw];
}
