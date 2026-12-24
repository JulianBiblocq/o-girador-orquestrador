/**
 * Assembleur Niveau 2 pour `/applications/organizador` :
 * charge les 12 pôles synchronisés depuis `organizadorDeepPoles.json`
 * et rattache l'article Carnet vérifié de lecture d'une Bula percussions.
 */

import rawPoles from '../generated/organizadorDeepPoles.json' with { type: 'json' };
import { CARNET_ARTICLES } from '../../carnet/carnetRegistry.js';

const BULA_ARTICLE = CARNET_ARTICLES.find(
  (item) => item.id === 'lire-bula-tablature-percussions-bresiliennes'
);

export const ORGANIZADOR_DEEP_REFERENCE_GROUPS = Object.freeze(
  rawPoles.map((pole) => {
    if (pole.id === 'pole-mestre' && BULA_ARTICLE) {
      return Object.freeze({
        ...pole,
        articles: Object.freeze([BULA_ARTICLE, ...pole.articles]),
      });
    }
    return Object.freeze({
      ...pole,
      articles: Object.freeze([...pole.articles]),
    });
  })
);
