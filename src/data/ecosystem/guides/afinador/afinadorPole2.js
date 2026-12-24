/**
 * Pôle 2 d'Afinador : Accordage des Peaux, Cordes & Tirants — 3 fiches phares.
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const AFINADOR_POLE_2 = Object.freeze({
  id: 'pole-2',
  num: '02',
  title: Object.freeze({
    fr: 'Accordage des Peaux, Cordes & Tirants',
    pt: 'Afinação de Peles, Cordas & Tirantes',
  }),
  subtitle: Object.freeze({
    fr: 'Capturer la frappe nette malgré le bruit ambiant, équilibrer chaque tirant en étoile et maîtriser les cordes en « V ».',
    pt: 'Captar o golpe nítido mesmo com ruído ambiente, equilibrar cada tirante em estrela e dominar as cordas em "V".',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'af-04-strikegate-impulsionnel',
      code: 'AF-04',
      level: 'practice',
      title: {
        fr: 'Lecture impulsionnelle anti-bruit ambiant (StrikeGate)',
        pt: 'Leitura impulsiva anti-ruído ambiente (StrikeGate)',
      },
      goal: {
        fr: 'Obtenir une mesure fiable en Hz et en cents même au milieu d’une salle de répétition animée.',
        pt: 'Obter medição confiável em Hz e cents mesmo no meio de uma sala de ensaio movimentada.',
      },
      context: {
        fr: 'Contrairement à un accordeur de guitare chromatique qui dérive sur les harmoniques d’une peau, StrikeGate verrouille la fenêtre d’analyse juste après l’impact.',
        pt: 'Ao contrário de um afinador cromático comum que oscila nos harmônicos da pele, o StrikeGate trava a janela de análise logo após o impacto.',
      },
      steps: {
        fr: [
          'Placez le téléphone à 20–35 cm de la peau, micro dégagé et orienté vers le tambour.',
          'Frappez des coups réguliers espacés d’environ 1 seconde afin que StrikeGate isole chaque transitoire.',
          'Lisez la note stabilisée, le décalage en cents et la flèche de correction (tendre ou détendre).',
        ],
        pt: [
          'Posicione o celular a 20–35 cm da pele, com o microfone livre voltado para o tambor.',
          'Dê golpes regulares com cerca de 1 segundo de intervalo para que o StrikeGate isole cada transiente.',
          'Leia a nota estabilizada, o desvio em cents e a seta de correção (apertar ou afrouxar).',
        ],
      },
      tip: {
        fr: 'Évitez de laisser un autre tambour résonner à côté pendant la frappe : posez une main sur la peau opposée lors des mesures de bord.',
        pt: 'Evite deixar outro tambor ressoando ao lado durante a leitura: apoie uma mão na pele oposta ao medir as bordas.',
      },
    }),
    buildGuideCard({
      id: 'af-05-couronne-etoile-tirants',
      code: 'AF-05',
      level: 'practice',
      diagramId: 'star_tension_pattern',
      title: {
        fr: 'Équilibrage en étoile des tirants (pairs ou impairs)',
        pt: 'Equilíbrio em estrela dos tirantes (pares ou ímpares)',
      },
      goal: {
        fr: 'Égaliser la tension autour de toute la couronne pour supprimer les battements parasites et obtenir un son centré.',
        pt: 'Igualar a tensão em toda a coroa para eliminar batimentos indesejados e conseguir um timbre focado.',
      },
      context: {
        fr: 'Afinador calcule automatiquement la séquence en étoile optimale (4 à 16 tirants, y compris les configurations impaires 5, 7 ou 9 tirants) et repère tout point haut isolé.',
        pt: 'O Afinador calcula automaticamente a sequência em estrela ideal (4 a 16 tirantes, incluindo configurações ímpares de 5, 7 ou 9 tirantes) e detecta pontos altos isolados.',
      },
      steps: {
        fr: [
          'Ouvrez la couronne de tirants et suivez l’ordre numéroté en étoile en tapotant à 2–3 cm du cerclage devant chaque tirant.',
          'Serrez toujours par petits quarts ou huitièmes de tour sur les paires opposées sans jamais forcer un seul côté.',
          'Validez l’équilibre dès que tous les points convergent dans la zone verte autour de la médiane de couronne.',
        ],
        pt: [
          'Abra a coroa de tirantes e siga a ordem numerada em estrela batendo leve a 2–3 cm do aro diante de cada tirante.',
          'Aperte sempre em quartos ou oitavos de volta nos pares opostos sem jamais forçar um único lado.',
          'Valide o equilíbrio assim que todos os pontos convergirem na faixa verde em torno da mediana da coroa.',
        ],
      },
      tip: {
        fr: 'Avant de monter un point trop bas, vérifiez toujours le tirant exactement opposé : un point sur-tendu tire l’autre moitié du cerclage.',
        pt: 'Antes de subir um ponto baixo, verifique sempre o tirante oposto: um ponto alto demais puxa a outra metade do aro.',
      },
    }),
    buildGuideCard({
      id: 'af-06-alfaia-croisement-frappe-resonance',
      code: 'AF-06',
      level: 'studio',
      diagramId: 'alfaia_rope_crossing',
      title: {
        fr: 'Tension en croix d’Alfaia & écart Frappe ↔ Résonance',
        pt: 'Tensão em cruz na Alfaia & distância Batedeira ↔ Resposta',
      },
      goal: {
        fr: 'Garder le cerclage en bois parfaitement parallèle et maîtriser l’intervalle entre peau de frappe et peau de résonance.',
        pt: 'Manter o aro de madeira perfeitamente nivelado e controlar o intervalo entre pele batedeira e pele resposta.',
      },
      context: {
        fr: 'Sur une Alfaia à cordes en « V », le sens du croisement au ras du cerclage empêche les brins de se coincer ; sur les fûts à deux peaux indépendantes (Caixa, Tarol, Zabumba), l’écart Frappe / Résonance sculpte la projection.',
        pt: 'Na Alfaia de cordas em "V", o sentido do cruzamento rente ao aro impede os cabos de travar; nos tambores de duas peles independentes (Caixa, Tarol, Zabumba), a distância Batedeira / Resposta molda a projeção.',
      },
      steps: {
        fr: [
          'Sur Alfaia, passez toujours le brin extérieur par-dessus celui qui sort du trou du cerclage en bois (sans vriller ni coincer).',
          'Égalisez le cerclage sur tout le tour avant de monter la tension par passes progressives en observant la note globale.',
          'Sur les tambours à double peau indépendante, mesurez d’abord la peau de résonance puis calez la peau de frappe selon l’intervalle cible (ex. quarte ou quinte).',
        ],
        pt: [
          'Na Alfaia, passe sempre o cabo externo por cima do cabo que sai do furo do aro de madeira (sem torcer nem travar).',
          'Nivele o aro de madeira em toda a volta antes de subir a tensão em passes progressivos acompanhando a nota global.',
          'Nos tambores de duas peles independentes, meça primeiro a resposta e depois ajuste a batedeira no intervalo desejado (ex.: quarta ou quinta).',
        ],
      },
      tip: {
        fr: 'Utilisez le guide complet « Alfaia & Tambours à cordes en V » dans le Carnet d’Atelier pour le dépannage en bout de course.',
        pt: 'Consulte o guia completo "Alfaia e Tambores de cordas em V" no Caderno de Oficina para resgate em fim de curso.',
      },
    }),
  ]),
});
