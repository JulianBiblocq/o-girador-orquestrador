import { parseLutherieQueryParam } from './seoHeadManager.js';

/** Liste canonique des 6 slugs applicatifs réels de l'écosystème O Girador. */
export const ECOSYSTEM_APP_SLUGS = Object.freeze([
  'organizador',
  'mostrador',
  'afinador',
  'sequenciador',
  'cantador',
  'dancador',
]);

/** Libellés officiels (orthographe brésilienne pure — Règle 0). */
export const ECOSYSTEM_APP_LABELS = Object.freeze({
  organizador: 'Organizador',
  mostrador: 'Mostrador',
  afinador: 'Afinador',
  sequenciador: 'Sequenciador',
  cantador: 'Cantador',
  dancador: 'Dançador',
});

const KNOWN_APP_SLUG_SET = new Set(ECOSYSTEM_APP_SLUGS);
const NAMED_VIEWS = ['a-propos', 'catalogue-public', 'legal', 'admin', 'espace-client', 'checkout', 'ecosysteme'];
const LEGACY_HASH_VIEWS = new Set(['a-propos', 'catalogue-public', 'legal', 'admin', 'espace-client']);
const PATHNAME_TO_VIEW = Object.freeze(Object.fromEntries(NAMED_VIEWS.map((view) => [`/${view}`, view])));
export const VIEW_TO_PATH = Object.freeze({
  home: '/',
  tutos: '/tutos',
  ...Object.fromEntries(NAMED_VIEWS.map((view) => [view, `/${view}`])),
});

function buildRoute(overrides) {
  return {
    view: 'home',
    appSlug: null,
    articleSlug: null,
    routeLocale: null,
    sectionHash: '',
    canonicalPath: '/',
    isKnownAppSlug: false,
    redirectToPath: null,
    ...overrides,
  };
}

function normalizePathname(pathname = '/') {
  const raw = String(pathname || '/').trim();
  const withSlash = raw.startsWith('/') ? raw : `/${raw}`;
  const collapsed = withSlash.replace(/\/{2,}/g, '/');
  return collapsed.length > 1 ? collapsed.replace(/\/+$/, '') : '/';
}

function normalizeToken(value, prefix) {
  const raw = String(value || '').trim();
  if (!raw || raw === prefix) return '';
  return raw.startsWith(prefix) ? raw : `${prefix}${raw}`;
}

function safeDecodeSlug(segment) {
  try {
    return decodeURIComponent(segment).trim().toLowerCase();
  } catch {
    return String(segment || '').trim().toLowerCase();
  }
}

/** Retourne le chemin pathname canonique pour une vue interne nommée. */
export function resolvePathForView(view = 'home') {
  if (typeof view === 'string' && view.startsWith('/')) return view;
  return VIEW_TO_PATH[view] || '/';
}

/** Détecte un clic modifié (molette, Ctrl, Cmd, Shift, Alt) pour préserver l'ouverture en nouvel onglet. */
export function isModifiedLinkClick(event) {
  if (!event) return false;
  return Boolean(
    event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (typeof event.button === 'number' && event.button !== 0)
  );
}

/** Résout `(pathname, hash, search, options)` vers un descripteur de route SPA normalisé. */
export function matchAppRoute(pathname = '/', hash = '', search = '', options = {}) {
  const cleanPath = normalizePathname(pathname);
  const lowerPath = cleanPath.toLowerCase();
  const cleanHash = normalizeToken(hash, '#');
  const lowerHash = cleanHash.toLowerCase();
  const cleanSearch = normalizeToken(search, '?');
  const isPt = String(options?.locale || 'fr').toLowerCase().startsWith('pt');

  // Redirection propre des anciens tutoriels fictifs `/tutos` et `/#tutos` vers le Carnet `/guides`
  if (lowerPath === '/tutos' || (lowerPath === '/' && lowerHash === '#tutos')) {
    const target = isPt ? '/guides/pt' : '/guides';
    return buildRoute({
      view: 'carnet-index',
      routeLocale: isPt ? 'pt-BR' : 'fr',
      canonicalPath: target,
      redirectToPath: `${target}${cleanSearch}`,
    });
  }

  if (lowerPath === '/applications/interconnexions') {
    return buildRoute({
      view: 'ecosysteme',
      sectionHash: cleanHash,
      canonicalPath: '/ecosysteme',
      redirectToPath: `/ecosysteme${cleanSearch}${cleanHash}`,
    });
  }

  if (lowerPath === '/applications/orquestrador') {
    return buildRoute({
      view: 'home',
      sectionHash: cleanHash,
      canonicalPath: '/',
      redirectToPath: `/${cleanSearch}${cleanHash}`,
    });
  }

  if (lowerPath.startsWith('/applications/')) {
    const appSlug = safeDecodeSlug(cleanPath.slice('/applications/'.length).split('/')[0] || '');
    return buildRoute({
      view: 'app-guide',
      appSlug,
      sectionHash: cleanHash,
      canonicalPath: `/applications/${appSlug}`,
      isKnownAppSlug: KNOWN_APP_SLUG_SET.has(appSlug),
    });
  }

  if (lowerPath === '/guides') {
    return buildRoute({
      view: 'carnet-index',
      routeLocale: 'fr',
      sectionHash: cleanHash,
      canonicalPath: '/guides',
    });
  }

  if (lowerPath === '/guides/pt') {
    return buildRoute({
      view: 'carnet-index',
      routeLocale: 'pt-BR',
      sectionHash: cleanHash,
      canonicalPath: '/guides/pt',
    });
  }

  if (lowerPath.startsWith('/guides/pt/')) {
    const articleSlug = safeDecodeSlug(cleanPath.slice('/guides/pt/'.length).split('/')[0] || '');
    return buildRoute({
      view: 'carnet-article',
      routeLocale: 'pt-BR',
      articleSlug,
      sectionHash: cleanHash,
      canonicalPath: `/guides/pt/${articleSlug}`,
    });
  }

  if (lowerPath.startsWith('/guides/')) {
    const articleSlug = safeDecodeSlug(cleanPath.slice('/guides/'.length).split('/')[0] || '');
    return buildRoute({
      view: 'carnet-article',
      routeLocale: 'fr',
      articleSlug,
      sectionHash: cleanHash,
      canonicalPath: `/guides/${articleSlug}`,
    });
  }

  if (PATHNAME_TO_VIEW[lowerPath]) {
    return buildRoute({ view: PATHNAME_TO_VIEW[lowerPath], sectionHash: cleanHash, canonicalPath: lowerPath });
  }

  if (lowerPath === '/') {
    const hashView = lowerHash.startsWith('#') ? lowerHash.slice(1) : '';
    if (LEGACY_HASH_VIEWS.has(hashView)) {
      return buildRoute({ view: hashView, canonicalPath: `/${hashView}`, redirectToPath: `/${hashView}${cleanSearch}` });
    }
    if (parseLutherieQueryParam(cleanSearch)) {
      return buildRoute({ view: 'catalogue-public', sectionHash: cleanHash, canonicalPath: '/catalogue-public' });
    }
    const sectionHash =
      lowerHash === '#inscription-gratuite'
        ? '#equiper-mon-groupe'
        : lowerHash === '#triptyque'
          ? '#roda-ecosysteme'
          : cleanHash;
    return buildRoute({ view: 'home', sectionHash, canonicalPath: '/' });
  }

  return buildRoute({ view: 'home', sectionHash: cleanHash, canonicalPath: '/' });
}
