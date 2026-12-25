/**
 * Constantes et validation pure du formulaire d'Accès Pilote Accompagné.
 */

export const PILOT_UNIVERSES = [
  'maracatu',
  'batucada',
  'samba',
  'sambareggae',
  'capoeira',
  'other_percussion',
];

export const PILOT_GROUP_SIZES = ['lt15', '15_35', '35_60', '60plus'];

export const PILOT_CONTACT_ROLES = [
  'mestre_direction',
  'bureau_president',
  'referent',
];

export const PILOT_TOOLS = [
  'organizador_mostrador',
  'sequenciador',
  'cantador',
  'afinador',
  'dancador',
];

const FIRESTORE_PILOT_UNIVERSE_MAP = Object.freeze({
  maracatu: 'maracatu',
  batucada: 'batucada_samba',
  samba: 'batucada_samba',
  batucada_samba: 'batucada_samba',
  sambareggae: 'sambareggae',
  capoeira: 'capoeira',
  other_percussion: 'fanfare_other',
  fanfare_other: 'fanfare_other',
});

const UNIVERSE_MESSAGE_PREFIX = Object.freeze({
  batucada: '[Univers : Batucada]',
  samba: '[Univers : Bateria de Samba]',
});

/**
 * Normalise l'univers sélectionné dans le formulaire vers le contrat Firestore /pilot_requests.
 */
export function normalizePilotUniverseForFirestore(rawUniverse) {
  const key = String(rawUniverse || 'maracatu').trim().toLowerCase();
  return FIRESTORE_PILOT_UNIVERSE_MAP[key] || 'fanfare_other';
}

/**
 * Préserve la distinction Batucada / Bateria de Samba dans le message administratif sans excéder 2000 caractères.
 */
export function buildPilotMessageWithUniverse(rawUniverse, rawMessage) {
  const baseMessage = String(rawMessage || '').trim();
  const key = String(rawUniverse || '').trim().toLowerCase();
  const prefix = UNIVERSE_MESSAGE_PREFIX[key];
  if (!prefix) return baseMessage.slice(0, 2000);
  const combined = baseMessage ? `${prefix} ${baseMessage}` : prefix;
  return combined.slice(0, 2000);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function createInitialPilotForm() {
  return {
    groupName: '',
    universe: 'maracatu',
    cityCountry: '',
    groupSize: '15_35',
    contactName: '',
    contactRole: 'mestre_direction',
    email: '',
    phone: '',
    desiredTools: ['organizador_mostrador'],
    message: '',
    rgpdConsent: false,
    website: '',
  };
}

/**
 * Retourne la clé d'erreur i18n ou null si le formulaire est valide.
 */
export function validatePilotForm(form) {
  if (
    !form.groupName.trim() ||
    !form.universe ||
    !form.cityCountry.trim() ||
    !form.contactName.trim() ||
    !form.email.trim()
  ) {
    return 'pilotForm.errors.required';
  }
  if (!EMAIL_PATTERN.test(form.email.trim())) {
    return 'pilotForm.errors.invalidEmail';
  }
  if (!form.rgpdConsent) {
    return 'pilotForm.errors.rgpdRequired';
  }
  return null;
}
