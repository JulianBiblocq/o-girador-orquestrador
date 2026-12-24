/**
 * Fiches P2-1 à P2-3 du Pôle 2 de Sequenciador (Peinture, Plages & Dynamique).
 */

import { buildGuideCard, buildSequenciadorGuideMedia } from '../guideSchemaHelpers.js';

export const SEQ_POLE_2_PART_A = Object.freeze([
  buildGuideCard({
    id: 'p2-1',
    code: 'P2-1',
    level: 'studio',
    shortcut: {
      fr: 'Clic G/D · Molette · Plein Écran',
      pt: 'Clique E/D · Roda · Tela Cheia',
    },
    title: {
      fr: 'Peindre, gommer en 1 Undo, scinder au Ciseau & Plein Écran',
      pt: 'Pintar, apagar em 1 Undo, dividir com Tesoura & Tela Cheia',
    },
    goal: {
      fr: 'Saisir les frappes officielles de chaque instrument avec une ergonomie Studio rapide et précise.',
      pt: 'Escrever os toques oficiais de cada instrumento com rapidez e precisão de estúdio.',
    },
    context: {
      fr: 'Toute l’écriture percussive est concentrée dans l’onglet Éditeur afin d’offrir une surface dédiée où chaque instrument expose uniquement ses vraies articulations acoustiques (sans lettre parasite).',
      pt: 'Toda a escrita percussiva concentra-se na aba Editor, oferecendo uma bancada dedicada onde cada instrumento exibe apenas suas articulações acústicas reais.',
    },
    steps: {
      fr: [
        'Passez en Mode Studio (via MENU), cliquez sur l’onglet [ ÉDITEUR ] ou sur le badge d’une piste, puis cliquez sur l’icône [ Plein Écran ] en haut à droite pour déployer tout l’espace de travail.',
        'Sélectionnez un outil de frappe dans le Dock inférieur (ou tapez sa lettre clavier : d/e/g/a/p/t en faible, Shift+Lettre en fort ; au Timbal, MAJ = Droite et min = Gauche), puis maintenez le clic gauche glissé pour peindre plusieurs pas.',
        'Maintenez le clic droit glissé pour gommer toute une série de pas d’un seul geste (enregistré comme 1 seul Undo Ctrl+Z), ou faites tourner la molette / [↑][↓] sur un pas pour basculer sa nuance.',
        'Activez l’outil Ciseau du Dock (ou Alt + Clic sur une case) pour scinder un pas en double coup successif [a, b] (Ra, ex. D/E ou d/I).',
      ],
      pt: [
        'Ative o Modo Estúdio (pelo MENU), abra a aba [ EDITOR ] ou clique no selo de uma faixa, e clique em [ Tela Cheia ] no canto superior direito para ampliar a grade.',
        'Escolha um toque no Dock inferior (ou digite sua letra: d/e/g/a/p/t para fraco, Shift+Letra para forte; no Timbal, MAI = Direita e min = Esquerda) e arraste com o botão esquerdo para pintar vários passos.',
        'Arraste com o botão direito para apagar vários passos num único gesto (registrado como 1 só Undo Ctrl+Z), ou gire a roda do mouse / [↑][↓] sobre um passo para alternar a nuance.',
        'Use a ferramenta Tesoura no Dock (ou Alt + Clique numa célula) para dividir um passo em toque duplo sucessivo [a, b] (Rá, ex. D/E ou d/I).',
      ],
    },
    tip: {
      fr: 'Sur grand écran en mode Plein Écran, l’inspecteur déploie côte à côte toutes les paires de frappes de l’instrument (ex. Abafado A et Bacalhau I sur Alfaia, ou Rimshot A/a sur Caixa).',
      pt: 'Em monitores amplos no modo Tela Cheia, o inspetor exibe lado a lado todos os pares do instrumento (como Abafado A e Bacalhau I na Alfaia, ou Rimshot A/a na Caixa).',
    },
    media: buildSequenciadorGuideMedia(
      'p2-1',
      'video',
      'Onglet Éditeur montrant la peinture glissée de pas, la gomme et la scission en double coup Ra au Ciseau',
      'Aba Editor mostrando pintura arrastada de passos, borracha e divisão em toque duplo Rá com a Tesoura'
    ),
  }),
  buildGuideCard({
    id: 'p2-2',
    code: 'P2-2',
    level: 'studio',
    shortcut: { fr: 'Ctrl+C / X / V / D', pt: 'Ctrl+C / X / V / D' },
    title: {
      fr: 'Sélectionner une plage de pas, Copier/Coller & Dupliquer à la suite',
      pt: 'Selecionar trecho de passos, Copiar/Colar & Duplicar em seguida',
    },
    goal: {
      fr: 'Manipuler des cellules rythmiques entières en préservant leurs silences internes et leurs accents.',
      pt: 'Manipular células rítmicas completas preservando suas pausas internas e acentuações.',
    },
    context: {
      fr: 'Construire un motif de 16 ou 32 pas repose souvent sur la répétition ou le décalage d’une cellule de 4 ou 8 pas (comme la malha de Caixa ou le balancement P/t du Mineiro).',
      pt: 'Construir um padrão de 16 ou 32 passos muitas vezes parte da repetição ou deslocamento de uma célula de 4 ou 8 passos (como a malha da Caixa ou o vaivém P/t do Mineiro).',
    },
    steps: {
      fr: [
        'Activez le bouton [ Sélect. ] dans le Dock inférieur, ou maintenez directement Ctrl/Cmd + Clic glissé (ou Shift + Clic) sur la grille de pas ; Ctrl+A sélectionne toute la mesure.',
        'Utilisez [ Ctrl+C ] pour copier ou [ Ctrl+X ] pour couper la plage encadrée (les pas doubles [a, b], vélocités et micro-timings sont embarqués).',
        'Cliquez sur le pas d’ancrage souhaité (dans le même motif ou un autre) et appuyez sur [ Ctrl+V ] pour coller en respectant les écarts relatifs.',
        'Appuyez sur [ Ctrl+D ] (ou cliquez sur [ + Dupliquer ] dans la barre de sélection) pour répéter immédiatement la plage juste après elle-même.',
      ],
      pt: [
        'Ative o botão [ Selec. ] no Dock inferior, ou use diretamente Ctrl/Cmd + arrasto (ou Shift + Clique) sobre a grade; Ctrl+A seleciona o compasso inteiro.',
        'Use [ Ctrl+C ] para copiar ou [ Ctrl+X ] para recortar o trecho demarcado (incluindo passos divididos [a, b], volumes e micro-timings).',
        'Clique no passo de destino (no mesmo padrão ou em outro) e pressione [ Ctrl+V ] para colar respeitando os intervalos relativos.',
        'Pressione [ Ctrl+D ] (ou clique em [ + Duplicar ] na barra de seleção) para repetir imediatamente a célula logo em seguida.',
      ],
    },
    tip: {
      fr: 'Dès que vous recliquez sur un pinceau de frappe dans le Dock inférieur, la barre de sélection se referme d’elle-même pour vous redonner le crayon.',
      pt: 'Assim que você clica novamente num pincel de toque no Dock inferior, a barra de seleção fecha sozinha devolvendo o modo de pintura.',
    },
    media: buildSequenciadorGuideMedia(
      'p2-2',
      'video',
      'Sélection d’une plage de pas en surbrillance puis duplication immédiate sur les temps suivants',
      'Seleção de um trecho de passos em destaque seguida de duplicação imediata nos tempos seguintes'
    ),
  }),
  buildGuideCard({
    id: 'p2-3',
    code: 'P2-3',
    level: 'studio',
    shortcut: { fr: '70 % · Decay · Micro-timing', pt: '70 % · Decay · Micro-timing' },
    title: {
      fr: 'Sculpter la Dynamique (70 %), le Decay & les nuances par pas',
      pt: 'Esculpir a Dinâmica (70 %), o Decay & as nuances por passo',
    },
    goal: {
      fr: 'Façonner le poids acoustique, la longueur de peau et le placement fin de chaque frappe ou plage de pas.',
      pt: 'Moldar o peso acústico, a sustentação da pele e o posicionamento fino de cada golpe ou trecho.',
    },
    context: {
      fr: 'Dans Sequenciador, la vélocité nominale d’un pas est calibrée à 70 %, préservant +3,1 dB de réserve dynamique naturelle jusqu’à 100 % pour faire ressortir les appels sans jamais saturer le bus Master.',
      pt: 'No Sequenciador, a velocidade nominal de um passo é calibrada em 70 %, preservando +3,1 dB de margem dinâmica até 100 % para destacar chamadas sem saturar o Master.',
    },
    steps: {
      fr: [
        'Sélectionnez un pas isolé (ou une plage de plusieurs pas) dans l’onglet Éditeur pour afficher ses paramètres dans l’inspecteur latéral droit.',
        'Ajustez le Volume autour du nominal 70 % : abaissez les ghost-notes de soutien (35–55 %) et poussez les appels décisifs vers 90–100 %.',
        'Dosez le Decay (longueur de résonance de peau ou d’étouffement) et le Micro-timing individuel pour faire respirer l’articulation.',
        'Sur un pas scindé au Ciseau [a, b], cliquez sur le sous-pas gauche ou droit afin de sculpter séparément l’attaque d’amorce et le rebond.',
      ],
      pt: [
        'Selecione um passo isolado (ou um trecho de passos) na aba Editor para abrir seus parâmetros no inspetor lateral direito.',
        'Ajuste o Volume em torno do nominal 70 % : suavize as notas fantasmas de apoio (35–55 %) e eleve as chamadas principais para 90–100 %.',
        'Regule o Decay (tempo de ressonância ou abafamento da pele) e o Micro-timing individual para refinar a articulação.',
        'Num passo dividido pela Tesoura [a, b], clique na metade esquerda ou direita para esculpir separadamente o ataque inicial e o rebote.',
      ],
    },
    tip: {
      fr: 'Chaque frappe de l’inspecteur propose aussi un bouton rapide [ Learn ] et un accès direct vers le Patchbay complet (voir fiches P2-5 pour le MIDI Learn et P2-6 pour l’enregistrement ARM & REC).',
      pt: 'Cada golpe do inspetor também traz um atalho [ Learn ] e acesso direto ao Patchbay completo (confira as fichas P2-5 para MIDI Learn e P2-6 para gravação ARM & REC).',
    },
    media: buildSequenciadorGuideMedia(
      'p2-3',
      'image',
      'Inspecteur latéral de frappe réglant le Volume nominal 70 %, le Decay et les nuances fines par pas',
      'Inspetor lateral de golpe ajustando o Volume nominal de 70 %, o Decay e as nuances finas por passo'
    ),
  }),
]);
