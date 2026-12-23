/**
 * Gestionnaire SEO dynamique d'Orquestrador :
 * - force `noindex, nofollow` sur les vues privées (`admin`, `espace-client`, `checkout`)
 * - maintient `index, follow` et `<link rel="canonical">` sur les vues publiques
 *   et les fiches de lutherie ouvertes via `?lutherie=<doc|model>_<id>`.
 */

export const ORQUESTRADOR_ORIGIN = 'https://www.o-girador.com';
export const PRIVATE_VIEWS = new Set(['admin', 'espace-client', 'checkout']);

const VIEW_META = {
  home: {
    fr: {
      title: "O Girador Orquestrador — L'Écosystème des Percussions & Cultures Brésiliennes",
      description: "Hub Central de la plateforme O Girador : Séquenceur de rythmes brésiliens, gestion d'association Bloco et univers culturels.",
    },
    pt: {
      title: 'O Girador Orquestrador — Ecossistema das Percussões & Culturas Brasileiras',
      description: 'Hub Central da plataforma O Girador: Sequenciador de ritmos brasileiros, gestão de associação e universos culturais.',
    },
    canonical: `${ORQUESTRADOR_ORIGIN}/`,
  },
  'catalogue-public': {
    fr: {
      title: 'Catalogue Ouvert & Fiches de Lutherie — O Girador Orquestrador',
      description: 'Découvrez les rythmes, chorégraphies, fiches culturelles et recettes de lutherie partagés par les associations O Girador.',
    },
    pt: {
      title: 'Catálogo Aberto & Fichas de Luthieria — O Girador Orquestrador',
      description: 'Descubra ritmos, coreografias, fichas culturais e tutoriais de luthieria compartilhados pelas associações O Girador.',
    },
    canonical: `${ORQUESTRADOR_ORIGIN}/#catalogue-public`,
  },
  tutos: {
    fr: {
      title: 'Tutoriels — O Girador Orquestrador',
      description: 'Guides vidéo et parcours pas à pas pour prendre en main l’écosystème O Girador.',
    },
    pt: {
      title: 'Tutoriais — O Girador Orquestrador',
      description: 'Guias e percursos passo a passo para dominar o ecossistema O Girador.',
    },
    canonical: `${ORQUESTRADOR_ORIGIN}/#tutos`,
  },
  'a-propos': {
    fr: {
      title: 'À propos — O Girador Orquestrador',
      description: 'Histoire et vision artisanale derrière O Girador, la suite dédiée aux musiques et cultures brésiliennes.',
    },
    pt: {
      title: 'Sobre — O Girador Orquestrador',
      description: 'História e visão artesanal por trás do O Girador, a suíte dedicada às culturas brasileiras.',
    },
    canonical: `${ORQUESTRADOR_ORIGIN}/#a-propos`,
  },
  legal: {
    fr: {
      title: 'Mentions Légales & CGU — O Girador Orquestrador',
      description: 'Mentions légales, politique de confidentialité et conditions d’utilisation de la suite O Girador.',
    },
    pt: {
      title: 'Termos Legais & Privacidade — O Girador Orquestrador',
      description: 'Avisos legais, política de privacidade e termos de uso da suíte O Girador.',
    },
    canonical: `${ORQUESTRADOR_ORIGIN}/#legal`,
  },
};

/** Extrait `?lutherie=doc_<id>` ou `?lutherie=model_<id>` depuis `location.search`. */
export function parseLutherieQueryParam(search = '') {
  const params = new URLSearchParams(String(search || ''));
  const raw = (params.get('lutherie') || '').trim();
  const match = raw.match(/^(doc|model)_([A-Za-z0-9_-]+)$/);
  if (!match) return null;
  return { kind: match[1], id: match[2], param: `${match[1]}_${match[2]}` };
}

/** Résout les balises SEO (`robots`, `title`, `description`, `canonical`) selon la vue active. */
export function resolveSeoMetadata({ activeView = 'home', lutherieRecipe = null, locale = 'fr' } = {}) {
  const lang = String(locale || 'fr').toLowerCase().startsWith('pt') ? 'pt' : 'fr';
  const robots = PRIVATE_VIEWS.has(activeView) ? 'noindex, nofollow' : 'index, follow';

  if (activeView === 'catalogue-public' && lutherieRecipe && lutherieRecipe.queryKey) {
    const rawDesc = lutherieRecipe.summaryParagraphs?.[0] || lutherieRecipe.instrument || '';
    const suffix = lang === 'pt' ? 'Luthieria | O Girador Orquestrador' : 'Lutherie | O Girador Orquestrador';
    return {
      robots,
      title: `${lutherieRecipe.title} — ${suffix}`,
      description: rawDesc.slice(0, 158) || VIEW_META['catalogue-public'][lang].description,
      canonical: `${ORQUESTRADOR_ORIGIN}/?lutherie=${encodeURIComponent(lutherieRecipe.queryKey)}`,
    };
  }

  const entry = VIEW_META[activeView] || VIEW_META.home;
  return {
    robots,
    title: entry[lang].title,
    description: entry[lang].description,
    canonical: entry.canonical,
  };
}

function upsertHeadTag(docObj, selector, createTag, attrs) {
  let el = docObj.head?.querySelector?.(selector) || docObj.querySelector?.(selector);
  if (!el && docObj.head && typeof docObj.createElement === 'function') {
    el = docObj.createElement(createTag);
    docObj.head.appendChild(el);
  }
  if (!el) return;
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
}

/** Applique les métadonnées SEO dans le `<head>` du document. */
export function applySeoHead(meta, docObj = typeof document !== 'undefined' ? document : null) {
  if (!docObj || !meta) return;
  docObj.title = meta.title;
  upsertHeadTag(docObj, 'meta[name="robots"]', 'meta', { name: 'robots', content: meta.robots });
  upsertHeadTag(docObj, 'meta[name="description"]', 'meta', { name: 'description', content: meta.description });
  upsertHeadTag(docObj, 'link[rel="canonical"]', 'link', { rel: 'canonical', href: meta.canonical });
}
