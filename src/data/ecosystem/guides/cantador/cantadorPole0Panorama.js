/**
 * Pôle 0 (Panorama) de la fiche applicative O Girador Cantador.
 * Présente les 4 piliers vocaux et les 2 parcours (Élève vs Mestre / Studio).
 */

export const CANTADOR_POLE_0_PANORAMA = Object.freeze({
  id: 'panorama',
  num: '00',
  title: Object.freeze({
    fr: 'Panorama du Laboratoire Vocal & Toadas',
    pt: 'Panorama do Laboratório Vocal & Toadas',
  }),
  subtitle: Object.freeze({
    fr: 'Un studio vocal dédié aux chants du Nordeste : cabine synchronisée sur le diapason La [415–466 Hz], Piano Roll en Grammaire Vocale v2, Livret Treino à 60 FPS et partitions deux portées liées à Organizador et Sequenciador.',
    pt: 'Um estúdio vocal dedicado aos cantos do Nordeste: cabine alinhada ao diapasão Lá [415–466 Hz], Piano Roll em Gramática Vocal v2, Livreto Treino a 60 FPS e partituras de duas pautas ligadas ao Organizador e Sequenciador.',
  }),
  pillars: Object.freeze([
    {
      id: 'cabine-diapason',
      icon: 'gauge',
      title: Object.freeze({
        fr: 'Cabine & Diapason La',
        pt: 'Cabine & Diapasão Lá',
      }),
      description: Object.freeze({
        fr: 'Enregistrez sur la piste percussions seules (`baqueAudioUrl`) et les boucles `/sections` sans coupure de résonance.',
        pt: 'Grave sobre a faixa só percussão (`baqueAudioUrl`) e loops `/sections` sem corte de ressonância.',
      }),
    },
    {
      id: 'piano-roll-v2',
      icon: 'waves',
      title: Object.freeze({
        fr: 'Piano Roll & Grammaire v2',
        pt: 'Piano Roll & Gramática v2',
      }),
      description: Object.freeze({
        fr: 'Éditez appels Mestre/Puxador et réponses Coro avec les symboles dédiés : `0`, `_`, `-`, `\'`, `/`.',
        pt: 'Edite chamadas Mestre/Puxador e respostas Coro com símbolos dedicados: `0`, `_`, `-`, `\'`, `/`.',
      }),
    },
    {
      id: 'livret-treino',
      icon: 'disc',
      title: Object.freeze({
        fr: 'Livret Treino & Diction',
        pt: 'Livreto Treino & Dicção',
      }),
      description: Object.freeze({
        fr: 'Karaoké fluide 60 FPS, mesure d’ambitus, 3 jeux de voix et 6 cartes phonétiques du portugais brésilien.',
        pt: 'Karaokê fluido a 60 FPS, medição de âmbito, 3 jogos vocais e 6 cartões fonéticos do português brasileiro.',
      }),
    },
    {
      id: 'partitions-ponts',
      icon: 'cloud',
      title: Object.freeze({
        fr: 'Partitions & Ponts Cloud',
        pt: 'Partituras & Pontes Nuvem',
      }),
      description: Object.freeze({
        fr: 'Export 2 portées, packs Toadas et liaison directe avec le Varal d’Organizador et Sequenciador.',
        pt: 'Exportação em 2 pautas, pacotes de Toadas e ligação direta ao Varal do Organizador e Sequenciador.',
      }),
    },
  ]),
  tracks: Object.freeze([
    {
      id: 'practice',
      badge: Object.freeze({
        fr: 'Parcours Chanteur · Répétition & Diction',
        pt: 'Percurso Cantor · Ensaio & Dicção',
      }),
      title: Object.freeze({
        fr: 'Mémoriser une Toada et affiner sa prononciation brésilienne',
        pt: 'Memorizar uma Toada e refinar a pronúncia brasileira',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Calibrez votre ambitus en 4 étapes pour vérifier immédiatement si la Toada est dans votre confort vocal.',
          'Activez les 6 cartes phonétiques (`ão/-am`, `nh/lh`, `x`, `-o/-e`, `r/rr`, `é/ó`) pour surligner les sons clés dans le texte.',
          'Répétez en karaoké 60 FPS sur la boucle `/sections` de votre choix avec le mix complet ou la piste Mestre ralentie.',
        ]),
        pt: Object.freeze([
          'Calibre seu âmbito em 4 etapas para saber na hora se a Toada está na sua região confortável.',
          'Ative os 6 cartões fonéticos (`ão/-am`, `nh/lh`, `x`, `-o/-e`, `r/rr`, `é/ó`) para destacar os sons-chave na letra.',
          'Pratique no karaokê 60 FPS com o loop `/sections` escolhido, no mix completo ou com a voz guia reduzida.',
        ]),
      }),
    },
    {
      id: 'studio',
      badge: Object.freeze({
        fr: 'Parcours Mestre & Puxador · Cabine & Partitions',
        pt: 'Percurso Mestre & Puxador · Cabine & Partituras',
      }),
      title: Object.freeze({
        fr: 'Enregistrer la voix témoin et diffuser le pack vocal à toute la troupe',
        pt: 'Gravar a voz guia e publicar o pacote vocal para todo o grupo',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Calez la cabine sur le `referencePitchHz` publié par Afinador (`415–466 Hz`) et écoutez le batuque seul via `baqueAudioUrl`.',
          'Ajustez les syllabes, tenues et mélismes dans le Piano Roll en Grammaire Vocale v2 sans collision avec les silences.',
          'Publiez la fiche 2 portées et le pack vocal : Organizador alimente le Varal et Sequenciador joue la mélodie témoin.',
        ]),
        pt: Object.freeze([
          'Alinhe a cabine ao `referencePitchHz` publicado pelo Afinador (`415–466 Hz`) e ouça só o batuque via `baqueAudioUrl`.',
          'Ajuste sílabas, sustentações e melismas no Piano Roll em Gramática Vocal v2 sem colisão com pausas.',
          'Publique a ficha em 2 pautas e o pacote vocal: o Organizador abastece o Varal e o Sequenciador toca a melodia guia.',
        ]),
      }),
    },
  ]),
});
