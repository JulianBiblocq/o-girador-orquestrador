/**
 * Pôle 3 d'Orquestrador : Terreiro Communautaire, Lutherie Partagée & Points d'Axé — 3 fiches (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const ORQUESTRADOR_POLE_3 = Object.freeze({
  id: 'pole-3',
  num: '03',
  title: Object.freeze({
    fr: 'Terreiro Communautaire, Lutherie Partagée & Points d’Axé',
    pt: 'Terreiro Comunitário, Luthieria Compartilhada & Pontos de Axé',
  }),
  subtitle: Object.freeze({
    fr: 'Valoriser la générosité des collectifs grâce à un barème clair de partage et une modération bienveillante.',
    pt: 'Valorizar a generosidade dos coletivos com uma tabela clara de troca e moderação cuidadosa.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'or-07-terreiro-partage',
      code: 'OR-07',
      level: 'practice',
      title: {
        fr: 'Partager fiches culturelles, lutherie et séquences dans le Terreiro',
        pt: 'Compartilhar fichas culturais, luthieria e sequências no Terreiro',
      },
      goal: {
        fr: 'Enrichir le répertoire de son association en échangeant des ressources vérifiées entre groupes.',
        pt: 'Enriquecer o repertório da associação trocando recursos validados entre grupos.',
      },
      context: {
        fr: 'Chaque ressource partagée passe par un statut de modération avant publication dans la banque commune.',
        pt: 'Cada recurso compartilhado passa por moderação antes da publicação no acervo comum.',
      },
      steps: {
        fr: [
          'Dans votre Espace Client, ouvrez la banque partagée du Terreiro.',
          'Parcourez les fiches culturelles, tutoriels de fabrication et séquences proposés par d’autres troupes.',
          'Importez une ressource : son attribution d’auteur est conservée et les Points d’Axé sont ajustés automatiquement.',
        ],
        pt: [
          'No seu Espaço do Cliente, abra o acervo compartilhado do Terreiro.',
          'Explore fichas culturais, tutoriais de fabricação e sequências publicadas por outros grupos.',
          'Importe um recurso: a autoria é preservada e os Pontos de Axé são atualizados automaticamente.',
        ],
      },
      tip: {
        fr: 'Seuls les éléments validés en `published` deviennent visibles par la communauté.',
        pt: 'Apenas itens aprovados como `published` ficam visíveis para a comunidade.',
      },
    }),
    buildGuideCard({
      id: 'or-08-bareme-points-axe',
      code: 'OR-08',
      level: 'studio',
      title: {
        fr: 'Comprendre le barème officiel des Points d’Axé',
        pt: 'Entender a tabela oficial dos Pontos de Axé',
      },
      goal: {
        fr: 'Connaître exactement les récompenses de publication, coûts d’import et dividendes reversés à l’auteur.',
        pt: 'Conhecer exatamente recompensas de publicação, custos de importação e dividendos pagos ao autor.',
      },
      context: {
        fr: 'Les 5 paliers immuables (`AXE_TIERS`) garantissent une économie d’entraide transparente sans argent réel.',
        pt: 'Os 5 níveis fixos (`AXE_TIERS`) garantem uma economia solidária transparente sem dinheiro real.',
      },
      steps: {
        fr: [
          'Varal (fiche culturelle, toada) : publication `+10`, import `5`, dividende auteur `+2`.',
          'Lutherie (tutoriel, modèle) & Séquence (rythme ou chorégraphie) : publication `+25`, import `15/20`, dividende `+5`.',
          'Combo (rythme + chorégraphie) : `+40` (`35` / `+10`) ; Bundle (pack complet) : `+60` (`50` / `+15`).',
        ],
        pt: [
          'Varal (ficha cultural, toada): publicação `+10`, importação `5`, dividendo ao autor `+2`.',
          'Luthieria (tutorial, modelo) e Sequência (ritmo ou coreografia): publicação `+25`, importação `15/20`, dividendo `+5`.',
          'Combo (ritmo + coreografia): `+40` (`35` / `+10`); Bundle (pacote completo): `+60` (`50` / `+15`).',
        ],
      },
      tip: {
        fr: 'Partager une fiche de lutherie utile finance facilement plusieurs imports de séquences pour votre groupe.',
        pt: 'Compartilhar uma ficha útil de luthieria financia facilmente várias importações para seu grupo.',
      },
    }),
    buildGuideCard({
      id: 'or-09-carnet-atelier-bilingue',
      code: 'OR-09',
      level: 'practice',
      title: {
        fr: 'Le Carnet d’Atelier & Culture bilingue (`/guides` & `/guides/pt`)',
        pt: 'O Caderno de Oficina & Cultura bilíngue (`/guides` & `/guides/pt`)',
      },
      goal: {
        fr: 'Offrir un point de référence unique pour l’accordage, la lutherie, la Bula, la diction chantée et le lexique.',
        pt: 'Oferecer referência única para afinação, luthieria, Bula, dicção cantada e léxico.',
      },
      context: {
        fr: 'Les 19 articles du Carnet sont synchronisés depuis les dépôts sources (`npm run sync:guides`) et pré-rendus en HTML statique.',
        pt: 'Os 19 artigos do Caderno são sincronizados dos códigos-fonte (`npm run sync:guides`) e pré-renderizados em HTML.',
      },
      steps: {
        fr: [
          'Ouvrez `/guides` (FR) ou `/guides/pt` (PT-BR) et filtrez par catégorie (Accordage, Lutherie, Notation & Bula, Chant & Culture).',
          'Recherchez un terme sans vous soucier des accents (ex. `alfaia`, `cal`, `gongue`, `xango`).',
          'Suivez les liens de bas d’article pour pratiquer aussitôt dans l’application dédiée.',
        ],
        pt: [
          'Abra `/guides` (FR) ou `/guides/pt` (PT-BR) e filtre por categoria (Afinação, Luthieria, Notação e Bula, Canto e Cultura).',
          'Busque qualquer termo sem se preocupar com acentos (ex.: `alfaia`, `cal`, `gongue`, `xango`).',
          'Siga os links no fim do artigo para praticar imediatamente no aplicativo certo.',
        ],
      },
      tip: {
        fr: 'Chaque article vérifié possède son balisage `TechArticle` / `HowTo` et ses liens `hreflang` FR/PT-BR.',
        pt: 'Cada artigo verificado traz marcação `TechArticle` / `HowTo` e links `hreflang` FR/PT-BR.',
      },
    }),
  ]),
});
