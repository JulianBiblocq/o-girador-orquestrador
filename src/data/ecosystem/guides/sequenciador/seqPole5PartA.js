/**
 * Fiches P5-5, P5-1 et P5-2 du Pôle 5 de Sequenciador (Nouveau Morceau, Presse A4 & Scan).
 */

import { buildGuideCard, buildSequenciadorGuideMedia } from '../guideSchemaHelpers.js';

export const SEQ_POLE_5_PART_A = Object.freeze([
  buildGuideCard({
    id: 'p5-5',
    code: 'P5-5',
    level: 'studio',
    shortcut: { fr: 'MENU > Créer une roda', pt: 'MENU > Criar uma roda' },
    title: {
      fr: 'Créer et préparer sa Roda : Roda vide, Gabarit de Batuque, Assistant du Mestre & Partition',
      pt: 'Criar e preparar sua Roda: Roda vazia, Modelo de Batuque, Assistente do Mestre & Partitura',
    },
    goal: {
      fr: 'Choisir la bonne porte d’entrée avant d’écrire le premier pas et partir d’une Roda déjà équilibrée.',
      pt: 'Escolher a porta de entrada certa antes de escrever o primeiro passo e partir de uma Roda já equilibrada.',
    },
    context: {
      fr: 'Avant la partition, il faut une formation : qui joue, où, à quel niveau, avec quel Balanço. La fenêtre Nouveau Morceau réunit quatre portes d’entrée selon que vous partez de rien, d’un Baque déjà mixé, d’une mise en scène guidée ou d’une feuille de papier.',
      pt: 'Antes da partitura, é preciso uma formação: quem toca, onde, em que nível, com qual Balanço. A janela Nova Toada reúne quatro portas de entrada conforme você parta do zero, de um Baque já mixado, de uma montagem guiada ou de uma folha de papel.',
    },
    steps: {
      fr: [
        'Ouvrez MENU > Créer une roda (Mode Studio) : la fenêtre Nouveau Morceau propose Créer Roda vide, Assistant du Mestre, Partir d’un gabarit et Importer Partition. Créer Roda vide efface tout et repart d’une page blanche : sauvegardez d’abord le morceau en cours.',
        'Partir d’un Gabarit de Batuque : choisissez un gabarit de la liste (Studio ou privé) puis Charger ce gabarit. Vous obtenez les pistes, volumes, pans, EQ, FX, liaisons Bus et ordre de la Roda déjà mixés, avec une grille vierge prête à remplir. Sans gabarit mémorisé, un message vous l’indique.',
        'Assistant du Mestre en 3 étapes : 1. La Place (posez ou glissez les instruments sur le cône 140°, Formations Express, Apito, Chant, et écoutez leur place en stéréo et en profondeur) ; 2. Son & Balanço (fondation rythmique, jeu des Alfaias, Banc de Lutherie, adhérence du Balanço par pupitre) ; 3. Structure & Signes (squelette de la Timeline, identité du morceau, Signes du Mestre). Terminez par Faire sonner la Roda !',
        'Importer Partition numérise une feuille manuscrite ou imprimée dans l’Atelier Papier (fiche P5-2). Astuce : une fois votre formation au point, mémorisez-la en Gabarit avec le bouton Gabarit du Baque de la tranche Master, ou depuis A Oficina [O] > Mes Gabarits (fiche P5-4), pour la retrouver en 1 clic.',
      ],
      pt: [
        'Abra MENU > Criar uma roda (Modo Estúdio): a janela Nova Toada oferece Criar Roda vazia, Assistente do Mestre, Partir de um modelo e Importar Partitura. Criar Roda vazia apaga tudo e recomeça do zero: salve antes a música em andamento.',
        'Partir de um Modelo de Batuque: escolha um modelo da lista (Estúdio ou privado) e use Carregar este modelo. Você recebe faixas, volumes, pans, EQ, FX, vínculos de Bus e ordem da Roda já mixados, com uma grade vazia pronta para preencher. Sem modelo memorizado, uma mensagem avisa.',
        'Assistente do Mestre em 3 etapas: 1. O Palco (posicione ou arraste os instrumentos no cone 140°, Formações Rápidas, Apito, Canto, e ouça o lugar deles em estéreo e em profundidade); 2. Som & Balanço (fundação rítmica, jogo das Alfaias, Bancada de Lutheria, aderência ao Balanço por naipe); 3. Estrutura & Sinais (esqueleto da Linha do Tempo, identidade da música, Sinais do Mestre). Termine com Fazer soar a Roda!',
        'Importar Partitura digitaliza uma folha manuscrita ou impressa no Atelier Papel (ficha P5-2). Dica: com a formação afinada, memorize-a como Modelo pelo botão Modelo do Baque da faixa Master, ou em A Oficina [O] > Meus Modelos (ficha P5-4), para reencontrá-la em 1 clique.',
      ],
    },
    tip: {
      fr: 'Dans l’Assistant, Écouter ma Roda joue la formation en direct avant de valider : déplacez un pion pendant l’écoute pour régler le stéréo et la profondeur, exactement comme sur La Place.',
      pt: 'No Assistente, Ouvir minha Roda toca a formação ao vivo antes de validar: mova um pino durante a escuta para acertar o estéreo e a profundidade, exatamente como n’A Praça.',
    },
    media: buildSequenciadorGuideMedia(
      'p5-5',
      'video',
      'Fenêtre Nouveau Morceau avec ses quatre portes d’entrée puis ouverture de l’Assistant du Mestre sur La Place',
      'Janela Nova Toada com as quatro portas de entrada e abertura do Assistente do Mestre no Palco'
    ),
  }),
  buildGuideCard({
    id: 'p5-1',
    code: 'P5-1',
    level: 'studio',
    shortcut: { fr: 'Tablature · O > La Presse', pt: 'Tablatura · O > A Prensa' },
    title: {
      fr: 'Imprimer Tablatures Linéaires & Planches de Mini-Rodas A4 Éco-Encre',
      pt: 'Imprimir Tablaturas Lineares & Pranchas de Mini-Rodas A4 Eco-Tinta',
    },
    goal: {
      fr: 'Générer des supports papier A4 nets, complets et économes en encre pour tout le groupe.',
      pt: 'Gerar folhas A4 nítidas, completas e econômicas em tinta para todo o grupo.',
    },
    context: {
      fr: 'Certains élèves mémorisent mieux sur une tablature horizontale continue, d’autres sur des roues visuelles. La Presse réunit les deux formats avec une légende officielle sans contradiction.',
      pt: 'Alguns alunos memorizam melhor numa tablatura horizontal contínua, outros em rodas visuais. A Prensa reúne ambos os formatos com legenda oficial unificada.',
    },
    steps: {
      fr: [
        'Ouvrez MENU > Tablature / Partition ou A Oficina [O] > Édition & Scène > La Presse (et sur mobile, Menu Outils > Imprimer les partitions).',
        'En mode Partition Linéaire, filtrez tout le conducteur ou votre pupitre seul : la mise en page adapte le nombre de mesures par ligne et joint la légende complète des 8 pupitres.',
        'Basculez sur Planche de Mini-Rodas A4 pour imprimer 8 ou 12 roues par feuille sur fond blanc éco-encre, avec opacité différentielle Maître/Esclave fidèle.',
        'Choisissez le mode Condensé automatique (factorisation M.X–Y ×N avec distinction des rentrées 1ª VEZ) ou composez votre sélection sur mesure dans le Panier de mesures.',
      ],
      pt: [
        'Abra MENU > Tablatura / Partitura ou A Oficina [O] > Edição & Palco > A Prensa (e no celular, Menu > Imprimir partituras).',
        'No modo Partitura Linear, escolha o condutor completo ou apenas seu naipe: a diagramação ajusta os compassos por linha e anexa a legenda oficial dos 8 naipes.',
        'Alterne para Prancha de Mini-Rodas A4 para imprimir 8 ou 12 rodas por folha em fundo branco eco-tinta, preservando a opacidade diferencial Mestre/Escravo.',
        'Use o modo Condensado automático (agrupamento M.X–Y ×N destacando entradas 1ª VEZ) ou monte sua folha personalizada na Cesta de compassos.',
      ],
    },
    tip: {
      fr: 'Imprimez également la Légende Complète A4 depuis l’Atelier Papier pour l’afficher sur le mur du local de répétition.',
      pt: 'Imprima também a Legenda Completa A4 pela Oficina Papel para fixar no mural do espaço de ensaio.',
    },
    media: buildSequenciadorGuideMedia(
      'p5-1',
      'image',
      'Aperçu d’une Planche de Mini-Rodas A4 éco-encre dans La Presse d’A Oficina',
      'Pré-visualização de uma Prancha de Mini-Rodas A4 eco-tinta em A Prensa d’A Oficina'
    ),
  }),
  buildGuideCard({
    id: 'p5-2',
    code: 'P5-2',
    level: 'studio',
    shortcut: { fr: 'O > Atelier Papier', pt: 'O > Atelier Papel' },
    title: {
      fr: 'Imprimer une Feuille Vierge & Scanner une Partition Manuscrite',
      pt: 'Imprimir Folha em Branco & Digitalizar Partitura Manuscrita',
    },
    goal: {
      fr: 'Écrire un arrangement au stylo sur le terrain puis le convertir en morceau jouable par détection optique.',
      pt: 'Anotar um arranjo à caneta no ensaio e convertê-lo em música tocável por detecção óptica.',
    },
    context: {
      fr: 'En répétition de rue, noter une idée sur papier quadrillé est souvent immédiat. Les gabarits calibrés à repères optiques relient directement le carnet du Mestre au moteur de Sequenciador.',
      pt: 'No ensaio de rua, anotar uma ideia no papel quadriculado é imediato. Os modelos calibrados com marcas ópticas ligam o caderno do Mestre direto ao Sequenciador.',
    },
    steps: {
      fr: [
        'Dans A Oficina [O] > Édition & Scène > Atelier Papier & Scan, choisissez Partition Batuque (Grille 32×25 paysage ou fiches A/B/C/D) ou Atelier Papier du Chant (Toada), puis imprimez en A4.',
        'Notez vos frappes en respectant les 5 Règles d’Or de la Légende Papier : barres de temps | franches, double barre horizontale sur le I (Bacalhau), barre croisée du t (Mineiro), slash D/E pour les pas scindés et double barre finale ||.',
        'Photographiez la feuille (depuis l’onglet Scanner sur PC ou Scan & Imports sur mobile), ajustez le recadrage aux 4 carrés optiques et lancez l’assistant de transcription.',
        'Vérifiez les éventuels points de vigilance signalés d’un clic dans le popover du pupitre, sauvegardez votre brouillon de scan sur le Cloud ou injectez directement dans le séquenceur.',
      ],
      pt: [
        'Em A Oficina [O] > Edição & Palco > Atelier Papel & Scan, escolha Partitura Batuque (Grade 32×25 paisagem ou folhas A/B/C/D) ou Atelier Papel do Canto (Toada) e imprima em A4.',
        'Escreva os toques seguindo as 5 Regras de Ouro: barras de tempo | longas, dois traços horizontais no I (Bacalhau), corte nítido no t (Mineiro), barra inclinada D/E nos duplos e barra dupla final ||.',
        'Fotografe a página (na aba Scanner no PC ou Scan & Importações no celular), alinhe o recorte nas 4 marcas ópticas e acione o assistente de transcrição.',
        'Revise eventuais pontos de atenção clicando no popover do naipe, salve o rascunho na Nuvem ou injete diretamente no sequenciador.',
      ],
    },
    tip: {
      fr: 'Sur une sous-ligne de variation (↳), laissez les carreaux inchangés vides pour hériter du Maître, et tracez un tiret (-) uniquement là où vous voulez forcer un vrai silence.',
      pt: 'Numa sublinha de variação (↳), deixe em branco as casas que repetem o Mestre e use o traço (-) apenas onde quiser forçar um silêncio real.',
    },
    media: buildSequenciadorGuideMedia(
      'p5-2',
      'image',
      'Modale Atelier Papier réunissant l’impression de fiches vierges A4 et la détection optique par scan',
      'Modal Atelier Papel reunindo impressão de folhas em branco A4 e detecção óptica por digitalização'
    ),
  }),
]);
