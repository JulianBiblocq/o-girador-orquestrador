/**
 * Fiches P4-4 à P4-6 du Pôle 4 de Sequenciador (Bluetooth, Contrôleurs MIDI MCU & Faders).
 */

import { buildGuideCard, buildSequenciadorGuideMedia } from '../guideSchemaHelpers.js';

export const SEQ_POLE_4_PART_B = Object.freeze([
  buildGuideCard({
    id: 'p4-4',
    code: 'P4-4',
    level: 'practice',
    shortcut: { fr: 'O > Audio · Mode Éco', pt: 'O > Áudio · Modo Eco' },
    title: {
      fr: 'Calibrer une enceinte Bluetooth & préserver 60 FPS en Mode Éco',
      pt: 'Calibrar caixa Bluetooth & manter 60 FPS no Modo Eco',
    },
    goal: {
      fr: 'Synchroniser à la milliseconde l’impact visuel des baguettes sans fil et soulager les tablettes modestes.',
      pt: 'Sincronizar ao milissegundo o impacto visual em caixas sem fio e poupar energia no tablet.',
    },
    context: {
      fr: 'Les enceintes Bluetooth introduisent un délai matériel de transmission (souvent 80 à 220 ms). Sequenciador garde l’horloge audio immuable et recale l’image pour que l’œil et l’oreille frappent ensemble.',
      pt: 'Caixas Bluetooth adicionam um atraso físico de transmissão (geralmente 80 a 220 ms). O Sequenciador mantém o relógio de áudio intacto e alinha a imagem para olho e ouvido baterem juntos.',
    },
    steps: {
      fr: [
        'Cliquez sur le badge de sortie audio près du transport ou ouvrez A Oficina [O] > Système > Sorties Audio.',
        'Choisissez votre profil d’écoute : Casque / Filaire (0 ms), Haut-parleur intégré ou Enceinte Bluetooth.',
        'Utilisez l’assistant de calage visuel ou par détection acoustique pour aligner exactement le rebond des baguettes Ao Vivo et de la Roda sur le son perçu.',
        'Sur smartphone ou tablette ancienne, ouvrez A Oficina [O] > Système > Mode Éco pour alléger les effets graphiques tout en conservant 100 % de la qualité audio 48 kHz.',
      ],
      pt: [
        'Clique no selo de saída de áudio perto do transporte ou abra A Oficina [O] > Sistema > Saídas de Áudio.',
        'Selecione seu perfil de escuta: Fone com fio (0 ms), Alto-falante interno ou Caixa Bluetooth.',
        'Use o assistente de alinhamento visual ou por pulso acústico para cravar o impacto das baquetas Ao Vivo e da Roda com o som ouvido.',
        'Em celulares ou tablets mais antigos, abra A Oficina [O] > Sistema > Modo Eco para aliviar os efeitos gráficos mantendo 100 % da qualidade de áudio em 48 kHz.',
      ],
    },
    tip: {
      fr: 'La pastille discrète sur le bouton A Oficina reflète en direct la fluidité graphique (60 FPS) de votre appareil sans jamais perturber la lecture.',
      pt: 'O indicador discreto no botão A Oficina mostra em tempo real a fluidez gráfica (60 FPS) do aparelho sem interferir na reprodução.',
    },
    media: buildSequenciadorGuideMedia(
      'p4-4',
      'image',
      'Assistant de calibration visuelle Bluetooth et réglages du Mode Éco dans A Oficina',
      'Assistente de calibração visual Bluetooth e ajustes do Modo Eco em A Oficina'
    ),
  }),
  buildGuideCard({
    id: 'p4-5',
    code: 'P4-5',
    level: 'studio',
    shortcut: { fr: 'O -> Contrôleurs MIDI (MCU)', pt: 'O -> Controladores MIDI (MCU)' },
    title: {
      fr: 'Piloter le transport et les commandes Studio depuis un contrôleur MIDI',
      pt: 'Controlar o transporte e os comandos Studio por controlador MIDI',
    },
    goal: {
      fr: 'Commander Play, Stop, REC, Boucle, Undo et Sauvegarde en protocole universel MCU ou par apprentissage dédié.',
      pt: 'Comandar Play, Stop, REC, Loop, Undo e Salvamento pelo protocolo universal MCU ou por aprendizado dedicado.',
    },
    context: {
      fr: 'Déclencher la lecture, l’enregistrement, le métronome ou la sauvegarde directement depuis un clavier maître ou une surface USB, sans lâcher ses baguettes.',
      pt: 'Acione reprodução, gravação, metrônomo e salvamento direto de um teclado controlador USB, sem soltar as baquetas nem voltar ao mouse.',
    },
    steps: {
      fr: [
        'Branchez votre contrôleur MIDI en USB : Sequenciador écoute automatiquement tous les ports et les 16 canaux (vérifiez la pastille verte de connexion dans A Oficina [O] -> Contrôleurs MIDI).',
        'Basculez votre clavier en mode DAW (protocole Mackie Control Universal / MCU) pour activer Play (note 94), Stop (93), Record (95), Retour / Avance rapide (91 / 92) et Boucle (86) sans déclencher aucun son parasite.',
        'Sur un contrôleur compatible MCU (ex. KeyLab Essential), pilotez aussi directement Save (80, ouvre la sauvegarde), Undo (81, annuler), Punch (88, pré-roll) et Metronome (89).',
        'Pour un contrôleur hors standard MCU, cliquez sur Apprendre en face des 5 commandes de transport dans le panneau Contrôleurs MIDI puis pressez le bouton physique souhaité.',
      ],
      pt: [
        'Conecte o controlador MIDI via USB : o Sequenciador escuta todas as portas e os 16 canais automaticamente (confira o indicador verde em A Oficina [O] -> Controladores MIDI).',
        'Ative o modo DAW (padrão Mackie Control Universal / MCU) no controlador para usar imediatamente Play (nota 94), Stop (93), Record (95), Retroceder / Avançar (91 / 92) e Loop (86) sem disparar sons acidentais.',
        'Em controladores compatíveis com MCU (ex. KeyLab Essential), acione também Save (80, abre o modal de salvamento), Undo (81, desfazer), Punch (88, pré-contagem) e Metronome (89).',
        'Caso seu aparelho não siga o padrão MCU, clique em Aprender ao lado dos 5 comandos de transporte no painel Controladores MIDI e pressione o botão físico desejado.',
      ],
    },
    tip: {
      fr: 'Repassez le clavier maître du mode DAW vers un programme User / Analog Lab lorsque vous jouez chromatiquement sur le synthétiseur de la Toada, afin que les octaves graves ne déclenchent pas le transport.',
      pt: 'Alterne o teclado do modo DAW para um programa User / Analog Lab quando quiser tocar notas melódicas no sintetizador da Toada, evitando que teclas graves acionem atalhos de transporte.',
    },
    media: buildSequenciadorGuideMedia(
      'p4-5',
      'image',
      'Panneau Contrôleurs MIDI dans A Oficina avec pastille verte active, Patchbay et commandes de transport MCU',
      'Painel Controladores MIDI em A Oficina com indicador verde ativo, Patchbay e controles de transporte MCU'
    ),
  }),
  buildGuideCard({
    id: 'p4-6',
    code: 'P4-6',
    level: 'studio',
    shortcut: { fr: 'Faders 1-9 · Part 1/2 · Bank', pt: 'Faders 1-9 · Part 1/2 · Bank' },
    title: {
      fr: 'Mixer au fader physique et naviguer par banques de pistes',
      pt: 'Mixar com faders físicos e navegar por bancos de canais',
    },
    goal: {
      fr: 'Piloter volumes, panoramiques et groupes pliables sans latence sur toute la console.',
      pt: 'Controlar volumes, panoramas e barramentos retráteis sem latência em toda a mesa.',
    },
    context: {
      fr: 'Équilibrer volumes, panoramiques et bus à l’oreille avec 8 + 1 faders physiques à 60 FPS, même sur une Roda complète dépassant 8 pupitres.',
      pt: 'Equilibre volumes, panoramas e barramentos de ouvido com 8 + 1 faders físicos a 60 FPS, mesmo em projetos com mais de 8 pistas.',
    },
    steps: {
      fr: [
        'Ouvrez l’onglet Mixeur : chaque tranche garde son numéro fixe dans le projet (01, 02, BUS 03, 06), tandis que les 8 cartouches de numéros illuminés en terracotta signalent les 8 tranches visibles pilotées par vos faders.',
        'Déplacez les faders 1 à 8 pour ajuster le volume des pistes actives, le fader 9 pour le Master permanent, et tournez les potentiomètres 1 à 8 pour ouvrir le panoramique stéréo (-100 % à +100 %).',
        'Au-delà de 8 pistes visibles, décalez la fenêtre tranche par tranche avec Part 2 / Prev (-1, note MCU 48) et Part 1 / Next (+1, note 49), ou sautez par page de 8 tranches avec Live / Bank (+8, notes 46 / 47).',
        'Repliez un dossier de Bus pour exclure ses pistes enfants masquées du routage MIDI et concentrer immédiatement vos 8 faders physiques sur les groupes et pupitres visibles.',
      ],
      pt: [
        'Abra a aba Mixer : cada canal mantém sua numeração fixa no projeto (01, 02, BUS 03, 06), enquanto os 8 selos numéricos destacados em terracota indicam os 8 canais visíveis controlados pelos faders.',
        'Mova os faders 1 a 8 para ajustar o volume dos canais ativos, o fader 9 para o Master fixo, e gire os knobs 1 a 8 para posicionar o panorama estéreo (-100 % a +100 %).',
        'Acima de 8 canais visíveis, desloque a janela canal por canal com Part 2 / Prev (-1, nota MCU 48) e Part 1 / Next (+1, nota 49), ou salte de 8 em 8 canais com Live / Bank (+8, notas 46 / 47).',
        'Recolha uma pasta de Bus para excluir suas pistas-filhas ocultas do roteamento MIDI e concentrar os 8 faders físicos diretamente nos grupos e instrumentos visíveis.',
      ],
    },
    tip: {
      fr: 'En fin d’arrangement, repliez vos bus de pupitres (Alfaias, Caixas, Toada) : vos 8 premiers faders contrôlent alors tout l’équilibre du groupe d’un seul geste sans changer de banque.',
      pt: 'Na mixagem final, recolha todos os barramentos de naipe (Alfaias, Caixas, Toada) : seus 8 primeiros faders controlarão o equilíbrio inteiro do grupo sem precisar trocar de banco.',
    },
    media: buildSequenciadorGuideMedia(
      'p4-6',
      'video',
      'Mixeur piloté au fader MIDI avec repli de Bus, 8 cartouches de numéros illuminés en terracotta et navigation de banques',
      'Mixer controlado por faders MIDI com pasta de Bus recolhida, 8 selos numéricos destacados em terracota e navegação de bancos'
    ),
  }),
]);
