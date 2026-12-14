/**
 * Constantes et validation pure du formulaire d'Accès Pilote Accompagné.
 */

export const PILOT_UNIVERSES = [
  'maracatu',
  'batucada_samba',
  'sambareggae',
  'capoeira',
  'fanfare_other',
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
];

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
