/**
 * Frise « Le Fil Rouge d'une Troupe » en 6 étapes concrètes
 * illustrant le cycle complet d'un morceau à travers la suite O Girador.
 */

export const ECOSYSTEM_FIL_ROUGE_STEPS = Object.freeze([
  {
    step: 1,
    slug: 'organizador',
    bridgeAnchorId: 'pont-organizador-afinador',
    title: {
      fr: 'Inventaire en pouces',
      pt: 'Inventário em polegadas',
    },
    description: {
      fr: 'Le parc de fûts, peaux et tirants est recensé dans Organizador pour structurer les pupitres de la troupe.',
      pt: 'O acervo de tambores, peles e tirantes é cadastrado no Organizador para estruturar os naipes do grupo.',
    },
  },
  {
    step: 2,
    slug: 'afinador',
    bridgeAnchorId: 'pont-afinador-sequenciador',
    title: {
      fr: 'Accordage & Diapason La',
      pt: 'Afinação & Diapasão Lá',
    },
    description: {
      fr: 'Afinador mesure la cloche et les tambours pour sceller le diapason La et les cibles Hz réelles du Batuque.',
      pt: 'O Afinador mede a campana e os tambores para selar o diapasão Lá e os alvos Hz reais do Batuque.',
    },
  },
  {
    step: 3,
    slug: 'sequenciador',
    bridgeAnchorId: 'pont-cantador-sequenciador',
    title: {
      fr: 'Composition, Double bounce & Boucles',
      pt: 'Composição, Duplo bounce & Loops',
    },
    description: {
      fr: 'Sequenciador crée le Baque aligné en Hz, exporte les percussions seules et prépare les boucles /sections.',
      pt: 'O Sequenciador compõe o Baque alinhado em Hz, exporta a percussão solo e gera os loops /sections.',
    },
  },
  {
    step: 4,
    slug: 'cantador',
    bridgeAnchorId: 'pont-afinador-cantador',
    title: {
      fr: 'Chant au diapason',
      pt: 'Canto no diapasão',
    },
    description: {
      fr: 'Les chanteurs enregistrent les Toadas dans Cantador sur le diapason réel, puis renvoient les packs vocaux.',
      pt: 'As vozes gravam as Toadas no Cantador no diapasão real e devolvem os pacotes vocais ao estúdio.',
    },
  },
  {
    step: 5,
    slug: 'dancador',
    bridgeAnchorId: 'pont-sequenciador-dancador',
    title: {
      fr: 'Chorégraphie & Ralenti',
      pt: 'Coreografia & Câmera lenta',
    },
    description: {
      fr: 'Dançador reçoit les masters et signaux du Mestre, ralentit les boucles de 0.25x à 1.0x et relie les pas au Répertoire.',
      pt: 'O Dançador recebe masters e sinais do Mestre, desacelera loops de 0.25x a 1.0x e liga os passos ao Repertório.',
    },
  },
  {
    step: 6,
    slug: 'mostrador',
    secondarySlug: 'orquestrador',
    bridgeAnchorId: 'pont-organizador-mostrador',
    title: {
      fr: 'Rayonnement Mostrador & Espace du groupe',
      pt: 'Vitrine Mostrador & Espaço do grupo',
    },
    description: {
      fr: 'Mostrador publie dates et dossiers pro vers le public, pendant qu’O Girador relie le compte du groupe, le Terreiro et les Points d’Axé.',
      pt: 'O Mostrador publica datas e dossiês pro ao público, enquanto o O Girador reúne a conta do grupo, o Terreiro e os Pontos de Axé.',
    },
  },
]);
