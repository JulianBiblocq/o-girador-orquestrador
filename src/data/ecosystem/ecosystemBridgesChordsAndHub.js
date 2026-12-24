/**
 * Cordes internes et rayons centraux de la Roda O Girador :
 * - 3 cordes internes contournant le moyeu central (`layer: 'chord'`)
 * - 1 pont fédérateur en rayons centraux depuis Orquestrador (`layer: 'hub'`)
 */

export const ECOSYSTEM_CHORD_AND_HUB_BRIDGES = Object.freeze([
  {
    id: 'afinador-sequenciador',
    anchorId: 'pont-afinador-sequenciador',
    from: 'afinador',
    to: 'sequenciador',
    direction: 'one-way',
    layer: 'chord',
    shortLabel: {
      fr: 'Diapason La & Cibles Hz',
      pt: 'Diapasão Lá & Alvos Hz',
    },
    summary: {
      fr: "En un clic, Sequenciador s'aligne sur le diapason La et les fréquences cibles réelles mesurées dans Afinador pour les pupitres Marcante, Meião, Repique, Caixa, Tarol, Timbal et Gonguê.",
      pt: 'Em um clique, o Sequenciador alinha o estúdio ao diapasão Lá e às frequências-alvo reais medidas no Afinador para os naipes Marcante, Meião, Repique, Caixa, Tarol, Timbal e Gonguê.',
    },
    payloadItems: {
      fr: [
        'Alignement en 1 clic du studio sur le diapason La de référence du groupe',
        'Fréquences cibles réelles en Hz des pupitres Marcante, Meião, Repique et Caixa',
        'Calibration acoustique des pupitres Tarol, Timbal et Gonguê selon l’univers',
      ],
      pt: [
        'Alinhamento em 1 clique do estúdio ao diapasão Lá de referência do grupo',
        'Frequências-alvo reais em Hz dos naipes Marcante, Meião, Repique e Caixa',
        'Calibração acústica dos naipes Tarol, Timbal e Gonguê conforme o universo',
      ],
    },
  },
  {
    id: 'organizador-sequenciador',
    anchorId: 'pont-organizador-sequenciador',
    from: 'organizador',
    to: 'sequenciador',
    direction: 'two-way',
    layer: 'chord',
    shortLabel: {
      fr: 'Pupitres, Répertoire & Jeux',
      pt: 'Naipes, Repertório & Treino',
    },
    summary: {
      fr: "Organizador transmet la nomenclature des instruments du groupe et relie chaque composition Sequenciador aux fiches du Répertoire, avec lancement direct des exercices rythmiques et suivi d'aisance.",
      pt: 'O Organizador fornece a nomenclatura de instrumentos do grupo e conecta cada composição do Sequenciador às fichas do Repertório, com abertura direta dos treinos rítmicos e acompanhamento de domínio.',
    },
    payloadItems: {
      fr: [
        'Nomenclature des pupitres et univers musical partagés par l’association',
        'Liaison des compositions et presets aux fiches morceaux du Répertoire',
        'Lancement SSO des parcours Speed Trainer et suivi d’aisance des membres',
      ],
      pt: [
        'Nomenclatura de naipes e universo musical compartilhados pela associação',
        'Vínculo de composições e presets às fichas musicais do Repertório',
        'Abertura SSO dos treinos Speed Trainer e acompanhamento do progresso',
      ],
    },
  },
  {
    id: 'organizador-cantador',
    anchorId: 'pont-organizador-cantador',
    from: 'organizador',
    to: 'cantador',
    direction: 'two-way',
    layer: 'chord',
    shortLabel: {
      fr: 'Toadas, Paroles & Partitions',
      pt: 'Toadas, Letras & Partituras',
    },
    summary: {
      fr: "Les chants du Répertoire, les paroles syllabiques, les partitions vocales et le diapason de référence circulent en continu entre Organizador et le laboratoire vocal Cantador.",
      pt: 'Os cantos do Repertório, letras silábicas, partituras vocais e o diapasão de referência circulam continuamente entre o Organizador e o laboratório vocal Cantador.',
    },
    payloadItems: {
      fr: [
        'Synchronisation des chants et Toadas liés aux fiches du Répertoire Varal',
        'Paroles découpées en syllabes, repères de mesure et partitions vocales',
        'Transmission du diapason de référence pour un travail vocal homogène',
      ],
      pt: [
        'Sincronização dos cantos e Toadas ligados às fichas do Repertório Varal',
        'Letras com divisão silábica, marcações de compasso e partituras vocais',
        'Transmissão do diapasão de referência para estudo vocal homogêneo',
      ],
    },
  },
  {
    id: 'orquestrador-sso-axe',
    anchorId: 'pont-orquestrador-sso-axe',
    from: 'orquestrador',
    to: 'organizador',
    connectedSlugs: Object.freeze([
      'organizador',
      'mostrador',
      'afinador',
      'cantador',
      'sequenciador',
      'dancador',
    ]),
    direction: 'two-way',
    layer: 'hub',
    shortLabel: {
      fr: 'SSO 1-clic, Catalogue & Axé',
      pt: 'SSO 1-clique, Catálogo & Axé',
    },
    summary: {
      fr: "Moyeu central de la suite, Orquestrador assure l'authentification unique en 1 clic vers les six applications satellites, la pré-écoute légère de la bibliothèque Cloud, le partage communautaire Terreiro et les récompenses en Points d'Axé.",
      pt: 'Eixo central da suíte, o Orquestrador garante autenticação única em 1 clique para as seis aplicações satélites, pré-escuta leve da biblioteca Cloud, partilha comunitária Terreiro e recompensas em Pontos de Axé.',
    },
    payloadItems: {
      fr: [
        'Authentification unique (SSO 1-clic) entre les 7 applications O Girador',
        'Pré-écoute légère du Catalogue Ouvert et diffusion des fiches partagées',
        'Partage culturel Terreiro et attribution des récompenses en Points d’Axé',
      ],
      pt: [
        'Autenticação única (SSO 1-clique) entre as 7 aplicações O Girador',
        'Pré-escuta leve do Catálogo Aberto e difusão de fichas compartilhadas',
        'Partilha cultural no Terreiro e concessão de recompensas em Pontos de Axé',
      ],
    },
  },
]);
