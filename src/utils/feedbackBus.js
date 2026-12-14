/**
 * Bus léger de notifications et modales de confirmation (zéro alert/confirm natif).
 */

const listeners = new Set();
let seq = 0;

function emit(event) {
  listeners.forEach((listener) => {
    try {
      listener(event);
    } catch (err) {
      console.error('[feedbackBus] Erreur abonné :', err);
    }
  });
}

/**
 * Affiche une notification toast non bloquante.
 * @param {string} message - Texte à afficher.
 * @param {'info'|'success'|'error'|'warning'} variant - Niveau visuel.
 */
export function notify(message, variant = 'info') {
  const text = String(message || '').trim();
  if (!text) return;
  seq += 1;
  emit({
    kind: 'toast',
    id: `toast_${seq}_${Date.now()}`,
    message: text,
    variant,
  });
}

/**
 * Ouvre une modale de confirmation asynchrone.
 * @param {string} message - Question ou avertissement.
 * @param {Object} options - Options facultatives (title, confirmLabel, cancelLabel).
 * @returns {Promise<boolean>}
 */
export function confirmDialog(message, options = {}) {
  return new Promise((resolve) => {
    seq += 1;
    emit({
      kind: 'confirm',
      id: `confirm_${seq}_${Date.now()}`,
      message: String(message || ''),
      title: options.title || '',
      confirmLabel: options.confirmLabel || '',
      cancelLabel: options.cancelLabel || '',
      resolve,
    });
  });
}

/**
 * Abonne un composant hôte aux événements du bus.
 */
export function subscribeFeedback(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
