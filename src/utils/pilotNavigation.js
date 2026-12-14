/**
 * Utilitaires de détection d'arrivée depuis la Démo et de navigation vers le formulaire Pilote.
 */

const DEMO_UTM_SOURCES = new Set(['demo', 'demo_mostrador', 'mostrador']);

/**
 * Analyse la query string courante pour identifier un visiteur issu d'une démo.
 */
export function detectDemoArrival(search = '') {
  try {
    const params = new URLSearchParams(search);
    const utmSource = String(params.get('utm_source') || '').trim().toLowerCase();
    const utmMedium = String(params.get('utm_medium') || '').trim().toLowerCase();
    return {
      isFromDemo: DEMO_UTM_SOURCES.has(utmSource),
      utmSource,
      utmMedium,
    };
  } catch {
    return { isFromDemo: false, utmSource: '', utmMedium: '' };
  }
}

/**
 * Fait défiler vers la section #equiper-mon-groupe (en revenant sur l'accueil si besoin).
 */
export function scrollToPilotAccess(activeView, onNavigate) {
  if (activeView !== 'home' && typeof onNavigate === 'function') {
    onNavigate('home');
  }
  if (typeof window === 'undefined') return;
  window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#equiper-mon-groupe`);
  setTimeout(() => {
    const el = document.getElementById('equiper-mon-groupe');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, activeView === 'home' ? 20 : 120);
}
