/**
 * Pôle 4 de Dançador : Espace Élève (Ralenti, Boucles /sections & Mix / Batuque seul) — 3 fiches (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const DANCADOR_POLE_4 = Object.freeze({
  id: 'pole-4',
  num: '04',
  title: Object.freeze({
    fr: 'Espace Élève : Ralenti, Boucles & Bascule Audio',
    pt: 'Área do Aluno: Câmera Lenta, Loops & Troca de Áudio',
  }),
  subtitle: Object.freeze({
    fr: 'Répéter confortablement de 0.25x à 1.0x sans fausser le timbre, sur des boucles continues et la piste de votre choix.',
    pt: 'Praticar confortavelmente de 0.25x a 1.0x sem distorcer o tom, em loops contínuos e com a faixa desejada.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'da-10-ralenti-pitch-preserve',
      code: 'DA-10',
      level: 'practice',
      title: {
        fr: 'Ralenti pédagogique `0.25x–1.0x` à hauteur préservée (`preservesPitch`)',
        pt: 'Câmera lenta pedagógica `0.25x–1.0x` com tom preservado (`preservesPitch`)',
      },
      goal: {
        fr: 'Décomposer un enchaînement rapide sans voix grave déformée ni percussions sourdes.',
        pt: 'Estudar uma sequência rápida em detalhe sem distorcer a voz nem os tambores.',
      },
      context: {
        fr: 'L’utilitaire `audioPlaybackRate` borne la vitesse et active systématiquement `preservesPitch` sur la lecture audio.',
        pt: 'O módulo `audioPlaybackRate` controla a velocidade e ativa sempre `preservesPitch` na reprodução.',
      },
      steps: {
        fr: [
          'Ouvrez la chorégraphie ou le pas dans l’Espace Élève (`StudentPreview` / `ChoreographyPlayer`).',
          'Réglez la vitesse de lecture sur `0.25x`, `0.5x`, `0.75x` ou `1.0x` depuis la barre de transport.',
          'Remontez progressivement vers la vitesse réelle dès que vos appuis tombent naturellement sur le temps.',
        ],
        pt: [
          'Abra a coreografia ou passo na Área do Aluno (`StudentPreview` / `ChoreographyPlayer`).',
          'Ajuste a velocidade para `0.25x`, `0.5x`, `0.75x` ou `1.0x` na barra de transporte.',
          'Suba gradualmente até `1.0x` quando os apoios encaixarem naturalmente no pulso.',
        ],
      },
      tip: {
        fr: 'Combinez le ralenti `0.5x` et le mode Miroir pour mémoriser rapidement les croisements d’appuis.',
        pt: 'Combine câmera lenta `0.5x` e modo Espelho para memorizar rápido os cruzamentos de pés.',
      },
    }),
    buildGuideCard({
      id: 'da-11-boucles-sections-continu',
      code: 'DA-11',
      level: 'practice',
      title: {
        fr: 'Boucles `/sections` sans coupure & écran scindé',
        pt: 'Loops `/sections` contínuos & tela dividida',
      },
      goal: {
        fr: 'Travailler un passage exigeant en boucle fluide tout en gardant le fil des temps forts.',
        pt: 'Repetir um trecho exigente em loop fluido mantendo a leitura clara dos tempos fortes.',
      },
      context: {
        fr: 'Les sections musicales issues du Sequenciador s’enchaînent en boucle continue avec le bandeau `BeatTrackerBar`.',
        pt: 'As seções musicais vindas do Sequenciador repetem-se em loop contínuo junto à barra `BeatTrackerBar`.',
      },
      steps: {
        fr: [
          'Sélectionnez la section voulue dans le lecteur élève (ex. Appel, Base ou Virada).',
          'Activez la répétition continue : la boucle enchaîne la fin et le début sans silence brutal.',
          'Utilisez l’écran scindé (`SplitScreenView`) pour comparer deux angles ou suivre les repères en direct.',
        ],
        pt: [
          'Selecione a seção desejada no reprodutor do aluno (ex.: Chamada, Base ou Virada).',
          'Ative a repetição contínua: o loop conecta fim e início sem interrupção brusca.',
          'Use a tela dividida (`SplitScreenView`) para acompanhar dois ângulos ou alertas em tempo real.',
        ],
      },
      tip: {
        fr: 'Le halo visuel `useBeatPulseHalo` vous aide à rester calé même dans un local bruyant.',
        pt: 'O pulso visual `useBeatPulseHalo` ajuda a manter o ritmo mesmo em ambientes barulhentos.',
      },
    }),
    buildGuideCard({
      id: 'da-12-bascule-mix-baque',
      code: 'DA-12',
      level: 'practice',
      title: {
        fr: 'Bascule Mix complet / Percussions seules (`baqueAudioUrl`)',
        pt: 'Alternância Mix completo / Só percussão (`baqueAudioUrl`)',
      },
      goal: {
        fr: 'Passer à volonté de l’écoute complète (chants + cloches) aux percussions pures pour affûter son placement rythmique.',
        pt: 'Alternar entre o mix completo (vozes + campanas) e só percussão para afiar o encaixe rítmico.',
      },
      context: {
        fr: '`audioStemHelpers` active le sélecteur dès que `audioUrl` et `baqueAudioUrl` sont tous deux publiés et distincts.',
        pt: '`audioStemHelpers` exibe o seletor sempre que `audioUrl` e `baqueAudioUrl` estiverem publicados e distintos.',
      },
      steps: {
        fr: [
          'Ouvrez le menu audio du lecteur élève pendant la lecture d’une chorégraphie.',
          'Basculez sur « Batuque seul » pour entendre nettement l’assise des Alfaias et de la cloche.',
          'Revenez en « Mix complet » pour caler vos mouvements sur les réponses du chœur.',
        ],
        pt: [
          'Abra o menu de áudio do reprodutor durante a reprodução de uma coreografia.',
          'Alterne para « Batuque só » para ouvir claramente a base das Alfaias e da campana.',
          'Volte para « Mix completo » para encaixar os movimentos nas respostas do coro.',
        ],
      },
      tip: {
        fr: 'Votre carnet d’aisance local et cloud conserve vos progrès par pas pour informer le groupe.',
        pt: 'Seu registro de progresso local e em nuvem salva a evolução por passo para apoiar o grupo.',
      },
    }),
  ]),
});
