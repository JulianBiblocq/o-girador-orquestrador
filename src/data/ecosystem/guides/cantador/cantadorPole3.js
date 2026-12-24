/**
 * Pôle 3 de Cantador : Livret Treino (Karaoké 60 FPS, Ambitus & 6 Cartes Phonétiques) — 3 fiches phares (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const CANTADOR_POLE_3 = Object.freeze({
  id: 'pole-3',
  num: '03',
  title: Object.freeze({
    fr: 'Livret Treino : Karaoké 60 FPS, Ambitus & 6 Cartes Phonétiques',
    pt: 'Livreto Treino: Karaokê 60 FPS, Âmbito & 6 Cartões Fonéticos',
  }),
  subtitle: Object.freeze({
    fr: 'Tester sa tessiture utile, travailler la projection vocale et prononcer les sons clés du Nordeste & Yorùbá.',
    pt: 'Testar sua tessitura útil, treinar projeção vocal e pronunciar os sons-chave do Nordeste e Yorùbá.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'ca-07-ambitus-4-etapes',
      code: 'CA-07',
      level: 'practice',
      title: {
        fr: 'Parcours d’ambitus en 4 étapes & conseil de transposition',
        pt: 'Jornada de âmbito em 4 etapas & dica de transposição',
      },
      goal: {
        fr: 'Déterminer sa limite grave, sa limite aiguë et son centre de confort avec projection réelle.',
        pt: 'Descobrir seu limite grave, agudo e centro de conforto com projeção vocal real.',
      },
      context: {
        fr: 'L’atelier Ambitus valide une note uniquement si elle est tenue 2,0 s avec souffle stable et énergie suffisante pour porter au-dessus des tambours.',
        pt: 'A oficina de Âmbito valida a nota apenas se sustentada por 2,0 s com sopro estável e volume acima dos tambores.',
      },
      steps: {
        fr: [
          'Enchaînez les 4 étapes guidées : Balayage (sirène 5 s), Limite grave, Limite aiguë puis Escalier 5 notes.',
          'Consultez votre centre de confort et la tessiture synchronisée dans votre espace Organizador.',
          'Ouvrez n’importe quelle Toada pour lire instantanément si elle vous convient ou le décalage conseillé en demi-tons.',
        ],
        pt: [
          'Percorra as 4 etapas guiadas: Varredura (sirene 5 s), Limite grave, Limite agudo e Escada de 5 notas.',
          'Veja seu centro de conforto e a tessitura sincronizada no seu espaço Organizador.',
          'Abra qualquer Toada para verificar na hora o encaixe ou a transposição sugerida em semitons.',
        ],
      },
      tip: {
        fr: 'Ne chuchotez pas pendant le test : gardez une posture verticale et une émission naturelle de répétition.',
        pt: 'Não sussurre durante o teste: mantenha postura ereta e projeção natural de ensaio.',
      },
    }),
    buildGuideCard({
      id: 'ca-08-karaoke-jeux-voix',
      code: 'CA-08',
      level: 'practice',
      title: {
        fr: 'Karaoké 60 FPS & les 3 jeux de voix du Maracatu',
        pt: 'Karaokê 60 FPS & os 3 jogos de voz do Maracatu',
      },
      goal: {
        fr: 'Développer l’attaque franche, la brillance dans le masque (2 500–4 000 Hz) et la stabilité en marche.',
        pt: 'Desenvolver ataque direto, brilho na máscara (2 500–4 000 Hz) e estabilidade em marcha.',
      },
      context: {
        fr: 'Le Livret Treino réunit le défilement synchronisé 60 FPS et 3 exercices pratiques : Tir Franc, O Chamado et Voz no Passo.',
        pt: 'O Livreto Treino reúne rolagem sincronizada a 60 FPS e 3 exercícios práticos: Tiro Certo, O Chamado e Voz no Passo.',
      },
      steps: {
        fr: [
          'Lancez « Tir Franc » pour attaquer directement au centre de la note sans glisser par en dessous.',
          'Pratiquez « O Chamado » afin de placer la voix dans le masque sans forcer la gorge.',
          'Enchaînez « Voz no Passo » en marchant les 4 temps tout en tenant une colonne d’air régulière.',
        ],
        pt: [
          'Execute « Tiro Certo » para atacar direto no centro da nota sem escorregar por baixo.',
          'Pratique « O Chamado » para colocar a voz na máscara sem apertar a garganta.',
          'Finalize com « Voz no Passo » marchando nos 4 tempos com coluna de ar estável.',
        ],
      },
      tip: {
        fr: 'Sur le karaoké, les jetons techniques (`0`, `_`, `-`, `───`) sont masqués pour ne laisser que les syllabes chantées.',
        pt: 'No karaokê, os tokens técnicos (`0`, `_`, `-`, `───`) são ocultos para exibir apenas as sílabas cantadas.',
      },
    }),
    buildGuideCard({
      id: 'ca-09-cartes-phonetiques-ptbr',
      code: 'CA-09',
      level: 'practice',
      title: {
        fr: 'Les 6 cartes phonétiques PT-BR & miroir de diction Mestre',
        pt: 'Os 6 cartões fonéticos PT-BR & espelho de dicção Mestre',
      },
      goal: {
        fr: 'Chanter les nasales `ão/-am`, palatales `nh/lh` et le `x` Yorùbá avec un accent naturel et sans crispation.',
        pt: 'Cantar as nasais `ão/-am`, palatais `nh/lh` e o `x` Yorùbá com sotaque natural e sem tensão.',
      },
      context: {
        fr: 'Chaque carte surligne automatiquement les mots concernés dans les paroles actives de la Toada.',
        pt: 'Cada cartão destaca automaticamente as palavras correspondentes na letra ativa da Toada.',
      },
      steps: {
        fr: [
          'Cliquez sur une carte sonore (`ão/-am`, `nh/lh`, `x`, `-o/-e`, `r/rr`, `é/ó vs ê/ô`) pour écouter la clé audio.',
          'Observez le compteur de mots surlignés dans la Toada et répétez à 75 % de vitesse (« Mestre 75 % »).',
          'Utilisez le mode « Miroir (Mestre → Moi) » pour comparer immédiatement votre articulation.',
        ],
        pt: [
          'Clique em um cartão sonoro (`ão/-am`, `nh/lh`, `x`, `-o/-e`, `r/rr`, `é/ó vs ê/ô`) para ouvir a chave de áudio.',
          'Veja o contador de palavras destacadas na Toada e repita em velocidade de 75 % (« Mestre 75 % »).',
          'Use o modo « Espelho (Mestre → Eu) » para comparar de imediato sua articulação.',
        ],
      },
      tip: {
        fr: 'Consultez l’Article 18 du Carnet pour le mémento complet des 6 règles et l’Article 19 pour les 31 termes du lexique.',
        pt: 'Consulte o Artigo 18 do Caderno para o resumo das 6 regras e o Artigo 19 para os 31 termos do léxico.',
      },
    }),
  ]),
});
