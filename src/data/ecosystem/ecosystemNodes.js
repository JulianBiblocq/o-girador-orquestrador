/**
 * Source unique de vérité (SSOT) des 7 nœuds applicatifs de l'écosystème O Girador.
 * Respecte strictement la Règle 0 (orthographe brésilienne pure) et les palettes Cordel.
 */

export const ECOSYSTEM_NODES = Object.freeze([
  {
    slug: 'orquestrador',
    name: 'O Girador',
    roleTag: {
      fr: 'Accès du groupe & Carnet d’atelier',
      pt: 'Acesso do grupo & Caderno de oficina',
    },
    logoPath: '/logos/orquestrador.png',
    palette: {
      bg: '#4a2e1b',
      border: '#c5631c',
      accent: '#d97706',
      ink: '#fdf6e7',
      chipBg: '#f4e8cf',
      chipText: '#4a2e1b',
    },
    rodaPosition: { kind: 'hub' },
  },
  {
    slug: 'organizador',
    name: 'Organizador',
    roleTag: {
      fr: 'Troupe, Parc & Répertoire Varal',
      pt: 'Grupo, Acervo & Repertório Varal',
    },
    logoPath: '/logos/organizador.png',
    palette: {
      bg: '#f7edd5',
      border: '#8b4513',
      accent: '#a1551c',
      ink: '#4a2e1b',
      chipBg: '#f4e8cf',
      chipText: '#6e370f',
    },
    rodaPosition: { kind: 'ring', angleDeg: -126 },
  },
  {
    slug: 'mostrador',
    name: 'Mostrador',
    roleTag: {
      fr: 'Vitrine publique synchronisée',
      pt: 'Vitrine pública sincronizada',
    },
    logoPath: '/logos/mostrador.png',
    palette: {
      bg: '#fff1e6',
      border: '#ea580c',
      accent: '#ea580c',
      ink: '#9a3412',
      chipBg: '#ffedd5',
      chipText: '#9a3412',
    },
    rodaPosition: { kind: 'satellite', parentSlug: 'organizador', angleDeg: -168 },
  },
  {
    slug: 'afinador',
    name: 'Afinador',
    roleTag: {
      fr: 'Accordeur acoustique & Diapason',
      pt: 'Afinador acústico & Diapasão',
    },
    logoPath: '/logos/afinador.png',
    palette: {
      bg: '#fef3c7',
      border: '#b45309',
      accent: '#d97706',
      ink: '#78350f',
      chipBg: '#fef3c7',
      chipText: '#92400e',
    },
    rodaPosition: { kind: 'ring', angleDeg: -54 },
  },
  {
    slug: 'cantador',
    name: 'Cantador',
    roleTag: {
      fr: 'Cabine vocale, Toadas & Ambitus',
      pt: 'Cabine vocal, Toadas & Âmbito',
    },
    logoPath: '/logos/cantador.png',
    palette: {
      bg: '#eef2ff',
      border: '#4338ca',
      accent: '#4f46e5',
      ink: '#312e81',
      chipBg: '#e0e7ff',
      chipText: '#312e81',
    },
    rodaPosition: { kind: 'ring', angleDeg: 18 },
  },
  {
    slug: 'sequenciador',
    name: 'Sequenciador',
    roleTag: {
      fr: 'Studio rythmique & Boucles',
      pt: 'Estúdio rítmico & Loops',
    },
    logoPath: '/logos/sequenciador.png',
    palette: {
      bg: '#18181b',
      border: '#d97706',
      accent: '#f59e0b',
      ink: '#fef3c7',
      chipBg: '#27272a',
      chipText: '#fde68a',
    },
    rodaPosition: { kind: 'ring', angleDeg: 90 },
  },
  {
    slug: 'dancador',
    name: 'Dançador',
    roleTag: {
      fr: 'Studio chorégraphique & Pas',
      pt: 'Estúdio coreográfico & Passos',
    },
    logoPath: '/logos/dancador.png',
    palette: {
      bg: '#fef2f2',
      border: '#991b1b',
      accent: '#b91c1c',
      ink: '#7f1d1d',
      chipBg: '#fee2e2',
      chipText: '#991b1b',
    },
    rodaPosition: { kind: 'ring', angleDeg: 162 },
  },
]);

/** Index rapide par slug applicatif. */
export const ECOSYSTEM_NODES_BY_SLUG = Object.freeze(
  Object.fromEntries(ECOSYSTEM_NODES.map((node) => [node.slug, node]))
);
