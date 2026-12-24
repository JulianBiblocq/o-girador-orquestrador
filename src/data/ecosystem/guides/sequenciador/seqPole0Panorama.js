/**
 * Pôle 0 (Panorama) de la fiche applicative O Girador Sequenciador.
 * Présente les 5 piliers phares et les 2 parcours recommandés (Pratique vs Studio).
 */

export const SEQ_POLE_0_PANORAMA = Object.freeze({
  id: 'panorama',
  num: '00',
  title: Object.freeze({
    fr: 'Panorama du Studio Rythmique',
    pt: 'Panorama do Estúdio Rítmico',
  }),
  subtitle: Object.freeze({
    fr: 'Un studio rythmique pensé pour les percussions brésiliennes : lecture protégée à 360° pour toute la troupe, composition avancée, Balanço micro-temporel et passerelles 100 % Cloud.',
    pt: 'Um estúdio rítmico criado para as percussões brasileiras: leitura protegida em 360° para todo o grupo, composição avançada, Balanço microtemporal e pontes 100 % em Nuvem.',
  }),
  pillars: Object.freeze([
    {
      id: 'sequencer-song',
      icon: 'layers',
      title: Object.freeze({
        fr: 'Séquenceur linéaire & Mode Song',
        pt: 'Sequenciador linear & Modo Song',
      }),
      description: Object.freeze({
        fr: 'Grille Pistes protégée pour l’analyse verticale et Timeline DAW multipiste pour bâtir introductions, appels, breques et viradas.',
        pt: 'Grade Pistas protegida para análise vertical e Linha do Tempo DAW multifaixa para montar introduções, chamadas, breques e viradas.',
      }),
    },
    {
      id: 'roda-360',
      icon: 'disc',
      title: Object.freeze({
        fr: 'Roda 360° temps réel',
        pt: 'Roda 360° em tempo real',
      }),
      description: Object.freeze({
        fr: 'Cycle concentrique autour du Temps 1 à 12h, balai de paille anticipé M+1, pas-à-pas aux flèches et baguettes animées Ao Vivo à 60 FPS.',
        pt: 'Ciclo concêntrico em torno do Tempo 1 às 12h, vassoura antecipada M+1, passo a passo nas setas e baquetas animadas Ao Vivo a 60 FPS.',
      }),
    },
    {
      id: 'balanco-microtiming',
      icon: 'waves',
      title: Object.freeze({
        fr: 'Balanço & micro-timing par pas',
        pt: 'Balanço & micro-timing por passo',
      }),
      description: Object.freeze({
        fr: 'Courbes de Balanço à 16 pas capturables au pad, micro-décalage individuel, dynamique calibrée à 70 % et Banc de Lutherie 48 kHz.',
        pt: 'Curvas de Balanço de 16 passos capturáveis no pad, microdeslocamento individual, dinâmica calibrada a 70 % e Bancada de Lutheria 48 kHz.',
      }),
    },
    {
      id: 'tempo-signatures',
      icon: 'gauge',
      title: Object.freeze({
        fr: 'Dynamiques de tempo & signatures multiples',
        pt: 'Dinâmicas de andamento & fórmulas múltiplas',
      }),
      description: Object.freeze({
        fr: 'Changements de métrique par mesure (4/4, 2/4, 3/4, 6/8, 12/8), rampes de BPM progressives et automations de volume sur pistes et Bus.',
        pt: 'Mudanças de compasso livres (4/4, 2/4, 3/4, 6/8, 12/8), rampas progressivas de BPM e automações de volume em faixas e barramentos.',
      }),
    },
    {
      id: 'cloud-bounce-sections',
      icon: 'cloud',
      title: Object.freeze({
        fr: 'Double bounce Cloud & boucles /sections',
        pt: 'Double bounce em Nuvem & loops /sections',
      }),
      description: Object.freeze({
        fr: 'Rendu hors-ligne WAV -14 LUFS, Sections Globales bidirectionnelles (10 <-> 6 pupitres) et synchronisation directe vers Organizador, Cantador et Dançador.',
        pt: 'Renderização offline WAV -14 LUFS, Seções Globais bidirecionais (10 <-> 6 naipes) e sincronização direta com Organizador, Cantador e Dançador.',
      }),
    },
  ]),
  tracks: Object.freeze([
    {
      id: 'practice',
      badge: Object.freeze({
        fr: 'Parcours Pratique · Élève, Rue & Découverte',
        pt: 'Percurso Prática · Aluno, Rua & Descoberta',
      }),
      title: Object.freeze({
        fr: 'Écouter, comprendre le geste et répéter sans jamais dérégler la partition',
        pt: 'Ouvir, compreender o gesto e ensaiar sem risco de alterar a partitura',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Roda 360° (balayage Progressif au balai de paille à 6h ou Par mesure à 12h), exploration pas-à-pas aux flèches ← / → en Pause et vue Pistes 100 % protégées en lecture pure.',
          'Popover pédagogique au clic sur chaque pas : écoute du coup isolé, description technique du geste et inversion intégrale Droitier / Gaucher.',
          'Isolation Focus instantanée au clic sur le badge coloré du nom de votre instrument, baguettes animées Ao Vivo et paroles de Toada synchronisées au centre.',
          'Accès libre sans inscription sur la Vitrine en écoute intégrale (création découverte jusqu’à 30 mesures), Tocar Junto, Speed Trainer par paliers BPM et PWA 100 % hors-ligne.',
        ]),
        pt: Object.freeze([
          'Roda 360° (varredura Progressiva com vassoura em 6h ou Por compasso às 12h), exploração passo a passo com ← / → em Pausa e visão Pistas 100 % protegidas em leitura pura.',
          'Popover pedagógico ao clicar em cada passo: escuta isolada do toque, postura técnica e inversão integral Destro / Canhoto.',
          'Isolamento Focus imediato ao clicar no selo colorido do nome do seu instrumento, baquetas animadas Ao Vivo e letra da Toada sincronizada no centro.',
          'Acesso livre sem cadastro na Vitrine em escuta integral (criação descoberta até 30 compassos), Tocar Junto, Speed Trainer por patamares de BPM e PWA 100 % offline.',
        ]),
      }),
    },
    {
      id: 'studio',
      badge: Object.freeze({
        fr: 'Parcours Studio · Mestre & Arrangeur',
        pt: 'Percurso Estúdio · Mestre & Arranjador',
      }),
      title: Object.freeze({
        fr: 'Composer, sculpter les peaux 48 kHz, arranger, scanner et publier sur 1 ou 2 écrans',
        pt: 'Compor, esculpir peles em 48 kHz, arranjar, digitalizar e publicar em 1 ou 2 telas',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Onglet Éditeur Plein Écran : peinture clic gauche glissé, gomme clic droit glissé (1 Undo), Ciseau [a, b], plages Ctrl+C/X/V/D, Patchbay MIDI Learn et enregistrement ARM & REC Overdub (Live Erase).',
          'Architecture vivante : groupes liés Maître [M] / Esclave [E] à opacité différentielle, variations d’entrée de bloc 1ª VEZ, tirages (%) et Sections Globales bidirectionnelles (10 <-> 6 instruments).',
          'Timeline DAW, Console Master & Contrôle MIDI MCU : inversion de phase [ Ø ], Bus parallèles compressés (jauge GR), mixage physique 8 + 1 faders et Fenêtre Satellite [ 2 ÉCRANS ].',
          'A Oficina [O] : Banc de Lutherie (referencePitchHz), Balanço, La Presse A4 Éco-Encre & Mini-Rodas, Atelier Papier & Scan optique, Galerie des Signes et escouades ×2 à ×5 sur La Place 140°.',
        ]),
        pt: Object.freeze([
          'Aba Editor em Tela Cheia: pintura com arrasto esquerdo, borracha direita (1 Undo), Tesoura [a, b], trechos Ctrl+C/X/V/D, Patchbay MIDI Learn e gravação ARM & REC Overdub (Live Erase).',
          'Arquitetura viva: grupos Mestre [M] / Escravo [E] com opacidade diferencial, variações de entrada de bloco 1ª VEZ, sorteios (%) e Seções Globais bidirecionais (10 <-> 6 instrumentos).',
          'Timeline DAW, Console Master & Controle MIDI MCU: inversão de fase [ Ø ], Bus paralelos com compressor (medidor GR), mixagem física 8 + 1 faders e Janela Satélite [ 2 TELAS ].',
          'A Oficina [O]: Bancada de Lutheria (referencePitchHz), Balanço, A Prensa A4 Eco-Tinta & Mini-Rodas, Atelier Papel & Scan óptico, Galeria de Sinais e naipes ×2 a ×5 n’A Praça 140°.',
        ]),
      }),
    },
  ]),
});
