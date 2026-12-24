/**
 * Données tabulaires bilingues FR | PT-BR du mémento de la Grammaire Vocale v2
 * utilisées dans l'Article 18 du Carnet d'Atelier (`cantadorCarnetBuilders.mjs`).
 */

export const VOCAL_GRAMMAR_TABLE_ROWS = Object.freeze([
  {
    instrument: { fr: '0 / 𝄽', pt: '0 / 𝄽' },
    batterNote: { fr: 'Silence vocal explicite', pt: 'Silêncio vocal explícito' },
    resonantNote: { fr: 'Temps muet / soupir', pt: 'Tempo mudo / pausa' },
    interval: { fr: 'Aucune ré-attaque', pt: 'Sem nova articulação' },
    character: { fr: 'Filtré du défilement karaoké', pt: 'Oculto na rolagem karaokê' },
  },
  {
    instrument: { fr: '_', pt: '_' },
    batterNote: { fr: 'Tenue ou mélisme legato', pt: 'Sustentação ou melisma legato' },
    resonantNote: { fr: 'Même syllabe prolongée', pt: 'Mesma sílaba prolongada' },
    interval: { fr: 'Sans coup de glote', pt: 'Sem golpe de glote' },
    character: { fr: 'Change de hauteur en liant', pt: 'Muda de altura mantendo o ar' },
  },
  {
    instrument: { fr: '-', pt: '-' },
    batterNote: { fr: 'Coupe syllabique interne', pt: 'Divisão silábica interna' },
    resonantNote: { fr: 'MAR- CA- ÇÃO', pt: 'MAR- CA- ÇÃO' },
    interval: { fr: 'Lié à <u> du Varal', pt: 'Espelho do <u> do Varal' },
    character: { fr: 'Jamais utilisé comme tenue en v2', pt: 'Nunca usado como pausa na v2' },
  },
  {
    instrument: { fr: "'", pt: "'" },
    batterNote: { fr: 'Élision vocalique', pt: 'Elisão vocálica' },
    resonantNote: { fr: "E'O / d'água", pt: "E'O / d'água" },
    interval: { fr: 'Même subdivision', pt: 'Mesma subdivisão' },
    character: { fr: 'Apostrophe ASCII normalisée', pt: 'Apóstrofo ASCII normalizado' },
  },
  {
    instrument: { fr: '/', pt: '/' },
    batterNote: { fr: 'Soudure de durée', pt: 'Ligadura de duração' },
    resonantNote: { fr: '4/4 · 1/4/3', pt: '4/4 · 1/4/3' },
    interval: { fr: 'Cheval sur deux temps', pt: 'Entre dois tempos' },
    character: { fr: 'Préfixe de mesure liée', pt: 'Prefixo de compasso ligado' },
  },
  {
    instrument: { fr: '───', pt: '───' },
    batterNote: { fr: 'Extension visuelle pure', pt: 'Extensão visual pura' },
    resonantNote: { fr: 'Iso-hauteur (grille UI)', pt: 'Mesma altura (grade UI)' },
    interval: { fr: 'Lecture seule visuelle', pt: 'Apenas referência visual' },
    character: { fr: 'Exclue des paroles karaoké', pt: 'Excluída da letra karaokê' },
  },
  {
    instrument: { fr: '<u>', pt: '<u>' },
    batterNote: { fr: 'Début de syllabe', pt: 'Início de sílaba' },
    resonantNote: { fr: '<u>m</u>ar<u>c</u>a<u>ç</u>ão', pt: '<u>m</u>ar<u>c</u>a<u>ç</u>ão' },
    interval: { fr: 'Bijection 1:1 avec « - »', pt: 'Bijeção 1:1 com « - »' },
    character: { fr: 'Texte fluide sur le Varal', pt: 'Texto fluido no Varal' },
  },
]);
