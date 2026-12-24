/**
 * Fiches P4-1 à P4-3 du Pôle 4 de Sequenciador (Lutherie 48 kHz, Balanço & Console Mixeur).
 */

import { buildGuideCard, buildSequenciadorGuideMedia } from '../guideSchemaHelpers.js';

export const SEQ_POLE_4_PART_A = Object.freeze([
  buildGuideCard({
    id: 'p4-1',
    code: 'P4-1',
    level: 'studio',
    shortcut: { fr: 'O > Lutherie', pt: 'O > Lutheria' },
    title: {
      fr: 'Accorder ses tambours sur le Banc de Lutherie 48 kHz',
      pt: 'Afinar os tambores na Bancada de Lutheria 48 kHz',
    },
    goal: {
      fr: 'Étager harmonieusement Marcante, Meião, Repique, Caixas et la cloche unique du Gonguê.',
      pt: 'Escalonar com harmonia Marcante, Meião, Repique, Caixas e a campana única do Gonguê.',
    },
    context: {
      fr: 'La signature sonore d’un groupe naît de l’intervalle d’accordage entre ses trois tailles d’Alfaias, du grain de timbre de ses Caixas/Tarol et de la résonance de son Gonguê en fer forgé.',
      pt: 'A identidade sonora de um grupo nasce do intervalo de afinação entre seus três tamanhos de Alfaias, da tensão de esteira das Caixas/Tarol e do ferro do Gonguê.',
    },
    steps: {
      fr: [
        'Appuyez sur [O] pour ouvrir A Oficina, puis sélectionnez Son & Balanço > Lutherie & Peaux.',
        'Réglez l’accordage fin (en demi-tons et Hz) et l’enveloppe de résonance de chaque tambour afin de séparer nettement le grave du Marcante, le corps du Meião et le chant du Repique.',
        'Écoutez les fûts isolément ou en accord groupé, et vérifiez la cohérence avec le diapason de référence du morceau (referencePitchHz, 440 Hz par défaut).',
        'Appliquez ou sauvegardez un profil acoustique pour retrouver instantanément la couleur de peaux de votre groupe.',
      ],
      pt: [
        'Pressione [O] para abrir A Oficina e selecione Som & Balanço > Lutheria & Peles.',
        'Ajuste a afinação fina (em semitons e Hz) e a ressonância de cada tambor para separar com clareza o grave do Marcante, o centro do Meião e o agudo do Repique.',
        'Ouça os tambores isolados ou em conjunto e confira a coerência com o diapasão de referência da música (referencePitchHz, padrão 440 Hz).',
        'Aplique ou salve um perfil acústico para recuperar instantaneamente a assinatura de peles do seu grupo.',
      ],
    },
    tip: {
      fr: 'Aligner le diapason referencePitchHz entre la lutherie du Batuque et la Toada garantit que le Gonguê et les voix chantent naturellement dans la même justesse.',
      pt: 'Alinhar o referencePitchHz entre a lutheria do Batuque e a Toada garante que o Gonguê e as vozes soem naturalmente afinados.',
    },
    media: buildSequenciadorGuideMedia(
      'p4-1',
      'image',
      'Banc de Lutherie 48 kHz dans A Oficina avec accordage fin en demi-tons, Hz et tenue de peau',
      'Bancada de Lutheria 48 kHz em A Oficina com afinação fina em semitons, Hz e sustentação de pele'
    ),
  }),
  buildGuideCard({
    id: 'p4-2',
    code: 'P4-2',
    level: 'studio',
    shortcut: { fr: 'O > Balanço', pt: 'O > Balanço' },
    title: {
      fr: 'Sculpter ou capturer au pad le Balanço micro-temporel',
      pt: 'Esculpir ou capturar no pad o Balanço microtemporal',
    },
    goal: {
      fr: 'Insuffler l’élasticité rythmique vivante propre à chaque Nação et chaque style.',
      pt: 'Imprimir a elasticidade rítmica viva característica de cada Nação e estilo.',
    },
    context: {
      fr: 'Un Baque joué sur une grille mathématique stricte paraît rigide : la respiration traditionnelle vient d’un léger placement micro-temporel des subdivisions intermédiaires (malha de Caixa, va-et-vient d’Agbê et de Mineiro).',
      pt: 'Um Baque cravado numa grade matemática fria soa rígido: o suingue tradicional nasce do microdeslocamento orgânico das subdivisões intermediárias (malha da Caixa, Agbê e Mineiro).',
    },
    steps: {
      fr: [
        'Ouvrez A Oficina [O] > Son & Balanço > Balanço (ou utilisez le sélecteur Balanço directement depuis l’onglet Éditeur).',
        'Parcourez les courbes de Balanço de référence ou tapez quelques mesures à la main sur le pad de capture pour extraire votre propre ressenti.',
        'Dosez le pourcentage d’intensité globale pour asseoir le rebond sans déstabiliser le Temps 1.',
        'Affinez si besoin un décalage ou un profil de Balanço spécifique par piste (par exemple une malha de Caixa légèrement tirée face à des Alfaias bien posées au fond du temps).',
      ],
      pt: [
        'Abra A Oficina [O] > Som & Balanço > Balanço (ou use o seletor de Balanço diretamente na aba Editor).',
        'Explore as curvas de Balanço de referência ou toque alguns compassos no pad de captura para extrair sua própria pulsação.',
        'Ajuste a intensidade global em porcentagem para dar peso ao balanço sem deslocar o Tempo 1.',
        'Refine se desejar um perfil individual por faixa (como uma malha de Caixa característica sobre Alfaias firmes no fundo do tempo).',
      ],
    },
    tip: {
      fr: 'Écoutez la Caixa et le Mineiro ensemble en Solo pendant que vous dosez le Balanço : c’est là que la fusion du tapis de doubles-croches se révèle immédiatement.',
      pt: 'Escute a Caixa e o Mineiro juntos em Solo enquanto ajusta o Balanço: é ali que a fusão da malha de semicolcheias aparece na hora.',
    },
    media: buildSequenciadorGuideMedia(
      'p4-2',
      'image',
      'Éditeur de Balanço micro-temporel à 16 pas dans A Oficina',
      'Editor de Balanço microtemporal de 16 passos em A Oficina'
    ),
  }),
  buildGuideCard({
    id: 'p4-3',
    code: 'P4-3',
    level: 'studio',
    shortcut: { fr: 'MIXEUR · Ø · COMP · Mono', pt: 'MIXADOR · Ø · COMP · Mono' },
    title: {
      fr: 'Console de Mixage : Phase [ Ø ], Compresseur de Bus parallèle & Master',
      pt: 'Mesa de Mixagem : Fase [ Ø ], Compressor de Bus paralelo & Master',
    },
    goal: {
      fr: 'Équilibrer l’assise des graves, la cohésion de chaque pupitre et la compatibilité sur enceintes de rue.',
      pt: 'Equilibrar o peso dos graves, a coesão de cada naipe e a clareza em caixas de som de rua.',
    },
    context: {
      fr: 'Une répétition diffusée sur une sonorisation mono ou une enceinte portable exige un alignement de phase irréprochable entre tambours graves et une compression parallèle musicale par famille d’instruments.',
      pt: 'Um ensaio amplificado em sistema mono ou caixa portátil exige alinhamento de fase impecável entre tambores graves e compressão paralela musical por família de instrumentos.',
    },
    steps: {
      fr: [
        'Cliquez sur l’onglet [ MIXEUR ] pour afficher toutes les tranches (identifiées par le contour coloré propre de chaque instrument, même lié à un Maître).',
        'Ajustez fader, panoramique bipolaire, coupe-bas [ 80Hz ] et son bouton voisin d’inversion de phase [ Ø ], égaliseur 3 bandes (Graves, Médiums, Aigus) et envois Reverb / Saturation.',
        'Sur les Bus pliables (ex. Bus Alfaias, Bus Caixas, Bus Sementes), activez le Compresseur de Bus parallèle [ COMP ] avec jauge de réduction de gain [ GR ] en temps réel et ses 4 archétypes Maracatu dédiés.',
        'Sculptez la dynamique finale dans le Rack MASTER (EQ, Glue Compressor, Limiteur, VU-mètres RMS/Peak) et enclenchez [ Mono ] pour vérifier la tenue de phase sur une seule enceinte.',
      ],
      pt: [
        'Clique na aba [ MIXADOR ] para visualizar todos os canais (identificados pelo contorno colorido próprio de cada instrumento, mesmo vinculado a um Mestre).',
        'Ajuste fader, pan bipolar, corte de graves [ 80Hz ] e o botão vizinho de inversão de fase [ Ø ], equalizador de 3 bandas (Graves, Médios, Agudos) e envios de Reverb / Saturação.',
        'Nos Canais de Bus retráteis (ex. Bus Alfaias, Bus Caixas, Bus Sementes), ative o Compressor de Bus paralelo [ COMP ] com medidor de redução [ GR ] em tempo real e seus 4 arquétipos Maracatu.',
        'Finalize no Rack MASTER (EQ, Glue Compressor, Limiter, medidores RMS/Peak) e ative o botão [ Mono ] para conferir a soma de fase em caixa única.',
      ],
    },
    tip: {
      fr: 'Un double-clic sur n’importe quel fader ou potentiomètre rotatif de la console le ramène immédiatement à sa position nominale neutre (0 dB / centre).',
      pt: 'Um duplo clique em qualquer fader ou botão giratório da mesa restaura na hora sua posição nominal neutra (0 dB / centro).',
    },
    media: buildSequenciadorGuideMedia(
      'p4-3',
      'video',
      'Console Mixeur en lecture avec faders de Bus, VU-mètres animés, inversion de phase Ø et jauge ambrée GR',
      'Mesa Mixador em reprodução com faders de Bus, medidores VU animados, inversão de fase Ø e medidor âmbar GR'
    ),
  }),
]);
