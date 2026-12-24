/**
 * Assembleur Niveau 2 pour `/applications/afinador` :
 * regroupe dynamiquement les 9 guides d'accordage et les 7 fiches de lutherie
 * synchronisés depuis `o-girador-afinador` dans le Carnet d'Atelier.
 */

import { CARNET_ARTICLES } from '../../carnet/carnetRegistry.js';

const AFINADOR_TUNING_ARTICLES = Object.freeze(
  CARNET_ARTICLES.filter((a) => a.relatedAppSlug === 'afinador' && a.category === 'tuning')
);

const AFINADOR_LUTHERIE_ARTICLES = Object.freeze(
  CARNET_ARTICLES.filter((a) => a.relatedAppSlug === 'afinador' && a.category === 'lutherie')
);

export const AFINADOR_DEEP_REFERENCE_GROUPS = Object.freeze([
  Object.freeze({
    id: 'afinador-tuning-guides',
    title: Object.freeze({
      fr: 'Guides d’Accordage par Famille d’Instruments (9 guides)',
      pt: 'Guias de Afinação por Família de Instrumentos (9 guias)',
    }),
    articles: AFINADOR_TUNING_ARTICLES,
  }),
  Object.freeze({
    id: 'afinador-lutherie-guides',
    title: Object.freeze({
      fr: 'Fiches d’Atelier & Lutherie Appliquée (7 fiches dont Chaulage 24 photos)',
      pt: 'Fichas de Oficina & Luthieria Aplicada (7 fichas incluindo Cal com 24 fotos)',
    }),
    articles: AFINADOR_LUTHERIE_ARTICLES,
  }),
]);
