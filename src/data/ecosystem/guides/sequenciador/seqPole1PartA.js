/**
 * Fiches P1-1 et P1-2 du Pôle 1 de Sequenciador (Roda 360° & Vue Pistes linéaire).
 */

import { buildGuideCard, buildSequenciadorGuideMedia } from '../guideSchemaHelpers.js';

export const SEQ_POLE_1_PART_A = Object.freeze([
  buildGuideCard({
    id: 'p1-1',
    code: 'P1-1',
    level: 'practice',
    shortcut: { fr: 'Espace · ← / → · RODA', pt: 'Espaço · ← / → · RODA' },
    title: {
      fr: 'Explorer la Roda 360°, le Pas-à-Pas (← / →) & le Popover pédagogique',
      pt: 'Explorar a Roda 360°, o Passo a Passo (← / →) & o Popover pedagógico',
    },
    goal: {
      fr: 'Visualiser le cycle circulaire du Batuque, décomposer chaque pas au ralenti et inspecter chaque geste sans jamais altérer le morceau.',
      pt: 'Visualizar o ciclo circular do Batuque, decompor cada passo quadro a quadro e inspecionar cada gesto sem risco de alterar a música.',
    },
    context: {
      fr: 'Le Maracatu et les musiques de cortège s’organisent en cycles concentriques où chaque pupitre répond aux autres autour du Temps 1 (12h). La Roda est 100 % verrouillée en lecture analytique pour éviter toute fausse manipulation en répétition.',
      pt: 'O Maracatu e os ritmos de cortejo giram em ciclos concêntricos em torno do Tempo 1 (12h). A Roda é 100 % protegida em leitura analítica para impedir toques acidentais durante o ensaio.',
    },
    steps: {
      fr: [
        'Appuyez sur [Espace] pour lancer ou figer la lecture en Pause (arrêt sur image exact) ; utilisez [Shift + Espace] pour un Stop à 12h, ou [Entrée] / [Home] pour revenir au début (boucle de section ou Mesure 1).',
        'En Pause ou à l’Arrêt sur la Roda, appuyez sur les flèches [←] et [→] pour explorer le Baque pas-à-pas : chaque appui déplace l’aiguille d’un cran, fait sonner les percussions actives (y compris les doubles coups Ra), anime le balai +180° et déclenche le geste des baguettes Ao Vivo.',
        'Choisissez votre lecture visuelle : en mode Progressif, le balai de paille (décalé de 6h derrière la baguette) révèle à l’avance les pas de la mesure suivante (M+1) ; en mode Par mesure, toute la roue bascule d’un bloc à 12h.',
        'Pendant la lecture, cliquez sur une autre mesure du ruban supérieur pour armer la transition au prochain 12h, ou cliquez sur n’importe quel pas de la Roda pour ouvrir sa fiche Popover pédagogique.',
      ],
      pt: [
        'Pressione [Espaço] para iniciar ou congelar a reprodução em Pausa (parada exata no passo); use [Shift + Espaço] para Stop às 12h, ou [Enter] / [Home] para voltar ao início (loop de seção ou Compasso 1).',
        'Em Pausa ou Stop na Roda, use as setas [←] e [→] para explorar o Baque passo a passo: cada toque avança ou recua a agulha um passo, toca as percussões ativas (incluindo toques duplos Rá), move a vassoura +180° e aciona o gesto das baquetas Ao Vivo.',
        'Escolha o modo visual: no modo Progressivo, a vassoura de palha (defasada em 6h atrás da baqueta) antecipa os passos do compasso seguinte (M+1); no modo Por compasso, a roda inteira vira às 12h.',
        'Durante a reprodução, clique em outro compasso na barra superior para armar a transição às próximas 12h, ou clique em qualquer passo da Roda para abrir sua ficha Popover pedagógica.',
      ],
    },
    tip: {
      fr: 'Figez la Roda avec [Espace] juste avant une virada puis avancez cran par cran avec [→] : vous observez simultanément le croisement des mains Ao Vivo et l’ouverture du balai de paille avant de relancer la lecture pile depuis ce pas.',
      pt: 'Congele a Roda com [Espaço] logo antes de uma virada e avance passo a passo com [→]: você analisa simultaneamente o cruzamento das mãos Ao Vivo e a abertura da vassoura de palha antes de retomar a música exatamente desse passo.',
    },
    media: buildSequenciadorGuideMedia(
      'p1-1',
      'video',
      'Roda 360° en lecture fluide avec baguettes Ao Vivo et ouverture du Popover pédagogique sur un pas',
      'Roda 360° em reprodução fluida com baquetas Ao Vivo e abertura do Popover pedagógico num passo'
    ),
  }),
  buildGuideCard({
    id: 'p1-2',
    code: 'P1-2',
    level: 'practice',
    shortcut: { fr: 'PISTES · < / >', pt: 'PISTAS · < / >' },
    title: {
      fr: 'Lire l’alignement vertical dans la vue Pistes linéaire',
      pt: 'Ler o alinhamento vertical na visão Pistas linear',
    },
    goal: {
      fr: 'Comparer d’un coup d’œil les appuis simultanés entre Gonguê, Caixas, Alfaias, Agbê, Mineiro et Toada.',
      pt: 'Comparar num relance os apoios verticais entre Gonguê, Caixas, Alfaias, Agbê, Mineiro e Toada.',
    },
    context: {
      fr: 'Complémentaire à la Roda circulaire, la grille linéaire met en évidence les emboîtements verticaux à la double-croche près (par exemple comment la mise en vibration gauche e de l’Alfaia précède le coup fort droit D face au Gonguê).',
      pt: 'Complementar à Roda circular, a grade linear evidencia o encaixe vertical de cada semicolcheia (por exemplo, como o toque leve esquerdo e da Alfaia prepara o golpe forte D diante do Gonguê).',
    },
    steps: {
      fr: [
        'Cliquez sur l’onglet [ PISTES ] dans la barre supérieure pour déplier la partition linéaire synchronisée mesure par mesure.',
        'Reculez ou avancez d’une mesure entière au clavier via [<] et [>] (ou [,] et [.]) pour analyser tranquillement un passage.',
        'Repérez l’opacité différentielle sur les pupitres liés : un fond atténué (~42 %) indique un pas hérité du Maître, tandis qu’un bloc 100 % opaque signale une variation propre de l’esclave.',
        'Cliquez sur n’importe quelle case (simple ou scindée en double coup Ra [a, b]) pour ouvrir sa fiche pédagogique détaillée.',
      ],
      pt: [
        'Clique na aba [ PISTAS ] na barra superior para abrir a partitura linear sincronizada compasso por compasso.',
        'Volte ou avance um compasso inteiro pelo teclado com [<] e [>] (ou [,] e [.]) para estudar um trecho com calma.',
        'Observe a opacidade diferencial nas faixas vinculadas: fundo suave (~42 %) indica herança do Mestre, enquanto bloco 100 % opaco destaca variação própria da escrava.',
        'Clique em qualquer célula (simples ou dividida em toque duplo Rá [a, b]) para abrir sua ficha pedagógica completa.',
      ],
    },
    tip: {
      fr: 'Comme la Roda, la vue Pistes interdit toute modification accidentelle au clic : toute écriture se fait volontairement dans l’onglet Éditeur.',
      pt: 'Assim como a Roda, a visão Pistas impede qualquer edição acidental por clique: toda escrita acontece intencionalmente na aba Editor.',
    },
    media: buildSequenciadorGuideMedia(
      'p1-2',
      'image',
      'Grille linéaire Pistes affichant l’alignement vertical des mesures M et M+1 du Batuque',
      'Grade linear Pistas exibindo o alinhamento vertical dos compassos M e M+1 do Batuque'
    ),
  }),
]);
