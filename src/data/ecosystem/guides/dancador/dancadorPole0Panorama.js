/**
 * Pôle 0 (Panorama) de la fiche applicative O Girador Dançador.
 * Présente les 4 piliers chorégraphiques réellement implémentés et les 2 parcours.
 */

export const DANCADOR_POLE_0_PANORAMA = Object.freeze({
  id: 'panorama',
  num: '00',
  title: Object.freeze({
    fr: 'Panorama du Studio Chorégraphique',
    pt: 'Panorama do Estúdio Coreográfico',
  }),
  subtitle: Object.freeze({
    fr: 'Un studio pensé pour la danse des cortèges : table chorégraphique calée sur les mesures de Sequenciador, formations métriques 1 m², orientation scène (Face / Dos / Miroir), Studio Caméra et espace élève ralenti sans altérer la hauteur.',
    pt: 'Um estúdio criado para a dança de cortejo: linha coreográfica alinhada aos compassos do Sequenciador, formações métricas 1 m², orientação cênica (Frente / Costas / Espelho), Estúdio Câmera e área do aluno com câmera lenta sem alterar o tom.',
  }),
  pillars: Object.freeze([
    {
      id: 'table-choreo',
      icon: 'layers',
      title: Object.freeze({
        fr: 'Table Multi-Pistes & Mesures',
        pt: 'Linha Multifaixa & Compassos',
      }),
      description: Object.freeze({
        fr: 'Assemblez vos blocs de pas et signaux directement sur la grille `audio_masters` importée de Sequenciador.',
        pt: 'Monte blocos de passos e sinais diretamente sobre a grade `audio_masters` importada do Sequenciador.',
      }),
    },
    {
      id: 'catalogue-formations',
      icon: 'disc',
      title: Object.freeze({
        fr: 'Catalogue, Orientation & Scène SVG',
        pt: 'Catálogo, Orientação & Palco SVG',
      }),
      description: Object.freeze({
        fr: 'Pastilles Pied Gauche / Pied Droit (Face / Dos / Miroir) et placements sur grille métrique `1 m²` avec zone Batuque.',
        pt: 'Selos Pé Esquerdo / Pé Direito (Frente / Costas / Espelho) e posições em grade métrica `1 m²` com área Batuque.',
      }),
    },
    {
      id: 'studio-camera',
      icon: 'waves',
      title: Object.freeze({
        fr: 'Studio Caméra & Vignettes',
        pt: 'Estúdio Câmera & Miniaturas',
      }),
      description: Object.freeze({
        fr: 'Filmez au pré-compte avec repères de cadrage, recadrage carré et découpage de vignettes multi-mesures.',
        pt: 'Grave com pré-contagem, guias de enquadramento, recorte quadrado e seleção de miniaturas por compasso.',
      }),
    },
    {
      id: 'espace-eleve',
      icon: 'gauge',
      title: Object.freeze({
        fr: 'Espace Élève & Boucles',
        pt: 'Área do Aluno & Loops',
      }),
      description: Object.freeze({
        fr: 'Ralenti `0.25x–1.0x` à hauteur préservée, boucles `/sections` sans coupure et bascule Mix / Percussions seules.',
        pt: 'Câmera lenta `0.25x–1.0x` com altura preservada, loops `/sections` contínuos e troca Mix / Só percussão.',
      }),
    },
  ]),
  tracks: Object.freeze([
    {
      id: 'practice',
      badge: Object.freeze({
        fr: 'Parcours Danseur · Apprentissage & Boucles',
        pt: 'Percurso Dançarino · Estudo & Loops',
      }),
      title: Object.freeze({
        fr: 'Travailler un pas dans le bon sens et au tempo confortable',
        pt: 'Treinar um passo na orientação certa e no andamento confortável',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Ouvrez le pas en vue Miroir automatique s’il est filmé de face, ou en lecture directe s’il est filmé de dos.',
          'Ralentissez la lecture entre `0.25x` et `1.0x` avec préservation naturelle du timbre audio.',
          'Bouclez une section `/sections` et basculez entre le Mix complet et la piste percussions seules (`baqueAudioUrl`).',
        ]),
        pt: Object.freeze([
          'Abra o passo em espelho automático se gravado de frente, ou em visão direta se gravado de costas.',
          'Reduza a velocidade entre `0.25x` e `1.0x` preservando o timbre natural do áudio.',
          'Repita uma seção `/sections` e alterne entre o Mix completo e a faixa só percussão (`baqueAudioUrl`).',
        ]),
      }),
    },
    {
      id: 'studio',
      badge: Object.freeze({
        fr: 'Parcours Chorégraphe · Montage, Scène & Caméra',
        pt: 'Percurso Coreógrafo · Montagem, Palco & Câmera',
      }),
      title: Object.freeze({
        fr: 'Composer la chorégraphie, filmer les pas et vérifier l’espace scénique',
        pt: 'Compor a coreografia, filmar os passos e validar o espaço de palco',
      }),
      points: Object.freeze({
        fr: Object.freeze([
          'Importez le master `audio_masters` depuis Sequenciador pour caler automatiquement tempo, signatures et sections.',
          'Disposez vos danseurs sur la grille `1 m²` autour du Batuque avec contrôle des distances et trajectoires.',
          'Filmez chaque pas dans le Studio Caméra, ajustez le cadrage carré et découpez vos prises sur les mesures.',
        ]),
        pt: Object.freeze([
          'Importe o master `audio_masters` do Sequenciador para alinhar andamento, fórmulas e seções automaticamente.',
          'Posicione o elenco na grade `1 m²` ao redor do Batuque com checagem de distâncias e trajetórias.',
          'Grave cada passo no Estúdio Câmera, ajuste o enquadramento quadrado e corte as tomadas nos compassos.',
        ]),
      }),
    },
  ]),
});
