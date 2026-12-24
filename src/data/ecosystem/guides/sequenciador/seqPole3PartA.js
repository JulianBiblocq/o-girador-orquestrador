/**
 * Fiches P3-1 et P3-2 du Pôle 3 de Sequenciador (Timeline DAW, Sections & Signatures).
 */

import { buildGuideCard, buildSequenciadorGuideMedia } from '../guideSchemaHelpers.js';

export const SEQ_POLE_3_PART_A = Object.freeze([
  buildGuideCard({
    id: 'p3-1',
    code: 'P3-1',
    level: 'studio',
    shortcut: { fr: 'Tab · Sections · Ctrl+D', pt: 'Tab · Seções · Ctrl+D' },
    title: {
      fr: 'Conducteur Timeline DAW & Sections Globales bidirectionnelles (10 <-> 6)',
      pt: 'Condutor na Linha do Tempo DAW & Seções Globais bidirecionais (10 <-> 6)',
    },
    goal: {
      fr: 'Enchaîner introductions, bases, appels, breques et viradas et réutiliser ses sections entre formations.',
      pt: 'Encadear introduções, bases, chamadas, breques e viradas e reutilizar seções entre formações.',
    },
    context: {
      fr: 'Là où la Roda montre l’intérieur d’une mesure à la loupe circulaire, la Timeline offre la vue panoramique horizontale de toute l’œuvre et permet d’échanger des Sections Globales complètes quelle que soit la taille de formation.',
      pt: 'Enquanto a Roda revela o interior de um compasso em 360°, a Linha do Tempo exibe toda a música horizontalmente e permite trocar Seções Globais completas entre qualquer formação.',
    },
    steps: {
      fr: [
        'Appuyez sur [Tab] (ou cliquez sur l’onglet [ SÉQUENCEUR ]) pour basculer entre la Roda et la Timeline multipiste ; utilisez Ctrl + Molette pour zoomer ou dézoomer.',
        'Double-cliquez sur une cellule de mesure pour assigner ou créer un motif, tirez la poignée droite d’un bloc pour l’étirer, ou dupliquez une sélection via [Ctrl+D] ([Ctrl+C / X / V], [Suppr]).',
        'Posez des marqueurs de sections nommés (ex. Intro, Baque Virado, Convenção) sur la règle supérieure et encadrez une zone de boucle avec [L].',
        'Sauvegardez ou importez des Sections Globales Cloud bidirectionnelles (10 <-> 6 instruments) : choisissez l’arbitrage [ Insérer | Écraser ] à la mesure cible et laissez le moteur créer automatiquement les éventuelles pistes manquantes (+N) tout en préservant les liaisons Maître/Esclave.',
      ],
      pt: [
        'Pressione [Tab] (ou clique na aba [ SEQUENCIADOR ]) para alternar entre a Roda e a Linha do Tempo multifaixa; use Ctrl + Roda do mouse para ajustar o zoom.',
        'Dê um duplo clique numa célula de compasso para escolher ou criar um padrão, arraste a borda direita de um bloco para estendê-lo, ou duplique trechos com [Ctrl+D] ([Ctrl+C / X / V], [Delete]).',
        'Adicione marcadores nomeados de seção (ex. Intro, Baque Virado, Convenção) na régua superior e ative uma região de loop com [L].',
        'Salve ou importe Seções Globais na Nuvem de forma bidirecional (10 <-> 6 instrumentos): escolha entre [ Inserir | Sobrescrever ] no compasso desejado com criação automática das pistas faltantes (+N) e preservação dos vínculos Mestre/Escravo.',
      ],
    },
    tip: {
      fr: 'Chaque fois qu’un motif recommence après un autre motif différent, sa variation 1ª VEZ se déclenche automatiquement sur la 1re mesure de ce nouveau bloc contigu.',
      pt: 'Sempre que um padrão recomeça após outro padrão diferente, sua variação 1ª VEZ dispara automaticamente no 1º compasso desse novo bloco contínuo.',
    },
    media: buildSequenciadorGuideMedia(
      'p3-1',
      'video',
      'Conducteur Timeline DAW avec sections colorées et arbitrage Insérer ou Écraser sur une plage occupée',
      'Condutor na Linha do Tempo DAW com seções coloridas e escolha Inserir ou Sobrescrever em área ocupada'
    ),
  }),
  buildGuideCard({
    id: 'p3-2',
    code: 'P3-2',
    level: 'studio',
    shortcut: { fr: '4/4 · 2/4 · 12/8 · BPM', pt: '4/4 · 2/4 · 12/8 · BPM' },
    title: {
      fr: 'Signatures libres par mesure & Rampes de Tempo / Automation',
      pt: 'Fórmulas livres por compasso & Rampas de Tempo / Automação',
    },
    goal: {
      fr: 'Écrire des cassures métriques (relances en 2/4, passages ternaires 12/8), accélérations et crescendos.',
      pt: 'Escrever quebras métricas (retomadas em 2/4, trechos em 12/8), acelerações de cortejo e crescendos.',
    },
    context: {
      fr: 'Une convenção ou une relance coupe fréquemment un 4/4 par une mesure courte en 2/4 ou une montée progressive de BPM ; le moteur audio recalcule les subdivisions sans jamais perdre la pulsation.',
      pt: 'Uma convenção ou retomada frequentemente corta um 4/4 com um compasso curto em 2/4 ou uma subida progressiva de BPM; o motor recalcula tudo sem perder o pulso.',
    },
    steps: {
      fr: [
        'Cliquez sur l’indicateur de métrique d’une mesure dans la règle supérieure de la Timeline pour choisir 4/4, 2/4, 3/4, 6/8 ou 12/8 (ainsi que triolets ou sextolets par temps dans l’Éditeur).',
        'Cliquez sur la valeur de BPM d’une mesure pour fixer un changement brusque ou tracer une rampe d’accélération / ralentissement linéaire ou en courbe douce.',
        'Cliquez sur l’icône de courbe d’une piste ou d’un Bus de pupitre pour déplier sa piste d’automation de volume.',
        'Ajoutez et glissez vos points d’automation pour sculpter une montée de Caixas en Barulho ou un fondu de sortie.',
      ],
      pt: [
        'Clique na fórmula de compasso na régua superior da Linha do Tempo para definir 4/4, 2/4, 3/4, 6/8 ou 12/8 (além de tercinas ou sextinas por tempo no Editor).',
        'Clique no BPM de um compasso para aplicar mudança imediata ou desenhar uma rampa linear ou suave de aceleração / desaceleração.',
        'Clique no ícone de curva numa faixa ou Canal de Bus para abrir sua linha de automação de volume.',
        'Crie e arraste pontos de automação para desenhar crescendos de Caixas em Barulho ou fades de encerramento.',
      ],
    },
    tip: {
      fr: 'Lors d’un passage d’une mesure 4/4 à une mesure 2/4, la Roda adapte d’elle-même ses quartiers angulaires et son balayage anticipé M+1.',
      pt: 'Na passagem de um compasso 4/4 para 2/4, a Roda adapta automaticamente seus setores angulares e a antecipação M+1.',
    },
    media: buildSequenciadorGuideMedia(
      'p3-2',
      'image',
      'Signatures métriques libres par mesure et courbes d’automation de Tempo et de Volume sur la Timeline',
      'Fórmulas de compasso livres e curvas de automação de Andamento e Volume na Linha do Tempo'
    ),
  }),
]);
