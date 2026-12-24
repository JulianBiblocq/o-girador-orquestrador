/**
 * Fiches P2-4 à P2-6 du Pôle 2 de Sequenciador (Variations, MIDI Learn & REC Overdub).
 */

import { buildGuideCard, buildSequenciadorGuideMedia } from '../guideSchemaHelpers.js';

export const SEQ_POLE_2_PART_B = Object.freeze([
  buildGuideCard({
    id: 'p2-4',
    code: 'P2-4',
    level: 'studio',
    shortcut: { fr: '1ª VEZ · % · [M]/[E]', pt: '1ª VEZ · % · [M]/[E]' },
    title: {
      fr: 'Programmer Variations, Règle 1ª VEZ & Liaisons Maître/Esclave',
      pt: 'Programar Variações, Regra 1ª VEZ & Vínculos Mestre/Escravo',
    },
    goal: {
      fr: 'Faire respirer la tourne et synchroniser les appels/réponses entre pupitres liés.',
      pt: 'Dar vida orgânica à levada e sincronizar chamadas e respostas entre faixas vinculadas.',
    },
    context: {
      fr: 'En situation réelle, un pupitre ne répète pas mécaniquement la même mesure : l’entrée d’un bloc possède souvent une attaque spécifique (1ª VEZ), et le Marcante entraîne Meião et Repique dans ses appels.',
      pt: 'Na rua, um naipe não repete mecanicamente o mesmo compasso: a entrada de um bloco costuma ter um ataque próprio (1ª VEZ), e o Marcante puxa Meião e Repique nas chamadas.',
    },
    steps: {
      fr: [
        'Dans l’onglet Éditeur, ajoutez une ou plusieurs sous-variations au motif courant : ne modifiez que les pas qui changent par rapport à la phrase maîtresse.',
        'Activez le badge [ 1ª VEZ ] sur une variation d’amorce : elle sera jouée prioritairement sur la 1re mesure de chaque nouveau bloc contigu de ce motif dans la Timeline.',
        'Activez le dé et réglez les pourcentages (%) des autres sous-variations pour que le moteur les tire au sort sur les mesures suivantes du bloc.',
        'Liez vos pistes en groupe Maître [M] / Esclave [E] (ex. Meião/Repique liés à Marcante, ou Tarol lié à Caixa) : les pas hérités s’affichent à ~42 % d’opacité et les réponses propres à 100 %.',
      ],
      pt: [
        'No Editor, crie subvariações para o padrão atual alterando apenas os passos que mudam em relação à base mestra.',
        'Ative o selo [ 1ª VEZ ] numa variação de entrada: ela tocará prioritariamente no 1º compasso de cada novo bloco contínuo desse padrão na Linha do Tempo.',
        'Ative o dado e defina as probabilidades (%) das demais subvariações para sorteio orgânico nos compassos seguintes do bloco.',
        'Vincule faixas em grupo Mestre [M] / Escravo [E] (ex. Meião/Repique ao Marcante, ou Tarol à Caixa): passos herdados aparecem a ~42 % e respostas próprias a 100 %.',
      ],
    },
    tip: {
      fr: 'En mode d’entraînement Base pure, les tirages aléatoires (%) se mettent en veille mais l’amorce 1ª VEZ est fidèlement conservée pour travailler les vraies rentrées.',
      pt: 'No modo de estudo Base pura, os sorteios (%) silenciam, mas a entrada 1ª VEZ é preservada para treinar as viradas reais de abertura.',
    },
    media: buildSequenciadorGuideMedia(
      'p2-4',
      'image',
      'Variations 1ª VEZ et pourcentages de tirage avec opacité différentielle Maître et Esclave',
      'Variações 1ª VEZ e probabilidades em porcentagem com opacidade diferencial Mestre e Escravo'
    ),
  }),
  buildGuideCard({
    id: 'p2-5',
    code: 'P2-5',
    level: 'studio',
    shortcut: { fr: 'O -> Apprentissage MIDI', pt: 'O -> Aprendizado MIDI' },
    title: {
      fr: 'Assigner chaque frappe aux pads ou touches MIDI (MIDI Learn)',
      pt: 'Associar cada toque aos pads ou teclas MIDI (MIDI Learn)',
    },
    goal: {
      fr: 'Configurer son kit sur mesure dans le Patchbay MIDI pour jouer les vraies articulations au pad ou au clavier.',
      pt: 'Configurar seu kit sob medida no Patchbay MIDI para tocar as articulações reais nos pads ou no teclado.',
    },
    context: {
      fr: 'Associer librement les frappes des instruments (D, d, e, A, G...) aux pads d’un multipad ou aux touches d’un clavier pour jouer sans latence par-dessus la Roda et préparer l’enregistrement en direct.',
      pt: 'Conecte livremente os toques dos instrumentos (D, d, e, A, G...) aos pads ou teclas do controlador para tocar ao vivo sobre a Roda e preparar a gravação em tempo real.',
    },
    steps: {
      fr: [
        'Ouvrez A Oficina [O] -> Contrôleurs MIDI (ou le raccourci MIDI de l’inspecteur) et activez le bouton Apprentissage MIDI.',
        'Cliquez à l’écran sur la lettre de la frappe à associer (par exemple D ou e sur le tambour voulu), puis frappez le pad ou la touche choisie sur votre contrôleur : l’assignation est mémorisée instantanément dans le navigateur.',
        'Désactivez Apprentissage MIDI et jouez librement pendant que la Roda tourne : chaque coup déclenche le moteur audio sans latence et illumine la frappe correspondante à l’écran.',
        'Gérez votre configuration dans le tableau du Patchbay (Note MIDI -> Instrument + Frappe) : cliquez sur [ X ] pour effacer une ligne isolée ou sur Effacer toutes les assignations pour repartir à zéro.',
      ],
      pt: [
        'Abra A Oficina [O] -> Controladores MIDI (ou o atalho MIDI do inspetor) e ative o botão Aprendizado MIDI.',
        'Clique na letra do toque desejado na tela (por exemplo D ou e) e bata no pad ou tecla correspondente do controlador : o vínculo é memorizado na hora no navegador.',
        'Desative Aprendizado MIDI e toque livremente com a Roda girando : cada golpe aciona o motor de áudio sem latência e ilumina a letra correspondente na interface.',
        'Revise seus vínculos na tabela do Patchbay (Nota MIDI -> Instrumento + Toque) : clique em [ X ] para remover uma linha específica ou em Limpar todas as associações antes de montar um novo kit.',
      ],
    },
    tip: {
      fr: 'Pour saisir les notes mélodiques d’une Toada dans l’onglet Éditeur, laissez l’apprentissage de percussions désactivé : sélectionnez un pas vocal, jouez directement la hauteur au clavier maître et avancez avec les flèches Gauche et Droite.',
      pt: 'Para escrever notas melódicas na Toada na aba Editor, mantenha o aprendizado de percussão desligado : selecione um passo vocal, toque a altura no teclado e avance com as setas Esquerda e Direita.',
    },
    media: buildSequenciadorGuideMedia(
      'p2-5',
      'video',
      'Apprentissage MIDI dans A Oficina associant les frappes D et e au Patchbay avec flash sur les pastilles',
      'Aprendizado MIDI em A Oficina associando os toques D e e ao Patchbay com destaque luminoso nos selos'
    ),
  }),
  buildGuideCard({
    id: 'p2-6',
    code: 'P2-6',
    level: 'studio',
    shortcut: {
      fr: 'ARM · R (REC) · Suppr / Retour arr.',
      pt: 'ARM · R (REC) · Del / Backspace',
    },
    title: {
      fr: 'Enregistrer ses frappes en direct en boucle (ARM & REC Overdub)',
      pt: 'Gravar toques ao vivo em loop (ARM & REC Overdub)',
    },
    goal: {
      fr: 'Construire un motif percussif couche après couche en temps réel et corriger à la volée sans couper le cycle.',
      pt: 'Construir um padrão percussivo camada por camada em tempo real e limpar passos na hora sem interromper o ciclo.',
    },
    context: {
      fr: 'Capturer le geste naturel aux pads ou au clavier dans l’onglet Éditeur pendant que le motif tourne en boucle, en superposant les passes avec quantification automatique.',
      pt: 'Capture a levada natural nos pads ou no teclado na aba Editor enquanto o padrão gira em loop, somando camadas a cada volta com quantização automática.',
    },
    steps: {
      fr: [
        'Ouvrez l’Éditeur d’un pupitre de percussion et cliquez sur ARM sur la carte du motif à enregistrer (un seul motif est armé à la fois et se désarme automatiquement à la fermeture de l’Éditeur).',
        'Lancez Loop dans la barre supérieure pour faire tourner le motif en continu, puis enclenchez REC (R) à la souris, avec la touche R ou via le bouton Record du contrôleur MIDI (note MCU 95).',
        'Jouez vos frappes assignées en temps réel : chaque coup est entendu instantanément et inscrit sur le pas le plus proche en surimpression (Loop Overdub) sans écraser les passes précédentes.',
        'Maintenez Suppr ou Backspace pendant la lecture (Live Erase) pour gommer à la volée tous les pas traversés par la tête de lecture sans interrompre la boucle.',
      ],
      pt: [
        'Abra o Editor de uma percussão e clique em ARM no cartão do padrão que deseja gravar (apenas um padrão fica armado por vez, desarmando automaticamente ao fechar o Editor).',
        'Acione Loop na barra superior para girar o motivo continuamente e ative REC (R) pelo botão na tela, pela tecla R ou pelo botão Record do controlador MIDI (nota MCU 95).',
        'Toque seus pads ou teclas em tempo real : cada golpe é ouvido na hora e gravado no passo mais próximo em modo sobreposição (Loop Overdub), somando novas camadas sem apagar as notas anteriores.',
        'Segure Del ou Backspace durante a reprodução (Live Erase) para limpar em tempo real os passos atravessados pela agulha sem parar o loop.',
      ],
    },
    tip: {
      fr: 'Sur les pistes vocales (Puxador et Coro du bus Toada), l’enregistrement bascule sur une prise micro en boucle fermée : 1 mesure de décompte capturant l’anacrouse, coupe nette en fin de motif et calage visuel sur la ligne rouge du Temps 1.',
      pt: 'Nas pistas vocais (Puxador e Coro do bus Toada), a gravação opera como tomada de microfone em ciclo fechado : 1 compasso de contagem capturando a anacruse, corte exato no fim do padrão e alinhamento na linha vermelha do Tempo 1.',
    },
    media: buildSequenciadorGuideMedia(
      'p2-6',
      'video',
      'Enregistrement ARM et REC en boucle dans l’onglet Éditeur avec surimpression Overdub et gomme Live Erase',
      'Gravação ARM e REC em loop na aba Editor com sobreposição Overdub e limpeza Live Erase'
    ),
  }),
]);
