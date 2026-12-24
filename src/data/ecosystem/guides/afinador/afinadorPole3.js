/**
 * Pôle 3 d'Afinador : Cloche de Référence, Diapason La & Mode Catalogue — 3 fiches phares.
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const AFINADOR_POLE_3 = Object.freeze({
  id: 'pole-3',
  num: '03',
  title: Object.freeze({
    fr: 'Cloche de Référence, Diapason La & Mode Catalogue',
    pt: 'Campana de Referência, Diapasão Lá & Modo Catálogo',
  }),
  subtitle: Object.freeze({
    fr: 'Déduire le diapason officiel depuis le Gonguê/Agogô, le publier vers la suite et accorder en solo sans écraser le Cloud.',
    pt: 'Deduzir o diapasão oficial a partir do Gonguê/Agogô, publicar na suíte e afinar solo sem sobrescrever a Nuvem.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'af-07-cloche-diapason-la',
      code: 'AF-07',
      level: 'studio',
      title: {
        fr: 'Mesurer la campane du Gonguê / Agogô et calculer le diapason La',
        pt: 'Medir a campana do Gonguê / Agogô e calcular o diapasão Lá',
      },
      goal: {
        fr: 'Aligner toute la troupe sur l’acier immuable de votre cloche de référence plutôt que de forcer un 440 Hz théorique.',
        pt: 'Alinhar todo o grupo ao aço imutável da sua campana de referência em vez de forçar um 440 Hz teórico.',
      },
      context: {
        fr: 'Le calcul automatique sur cloche dans Afinador est borné à [427, 453] Hz (±50 cents autour de 440 Hz), tandis que la saisie manuelle inter-applications couvre [415, 466] Hz.',
        pt: 'O cálculo automático pela campana no Afinador atua na faixa [427, 453] Hz (±50 cents em torno de 440 Hz), enquanto o ajuste manual interaplicações cobre [415, 466] Hz.',
      },
      steps: {
        fr: [
          'Ouvrez le module « Diapason de la cloche » et frappez clairement la campane principale de votre Gonguê ou Agogô.',
          'Afinador identifie la note chromatique la plus proche et calcule automatiquement le `referencePitchHz` exact dans [427, 453] Hz.',
          'Si votre groupe utilise un diapason historique ou particulier (ex. 432 Hz), saisissez manuellement la valeur dans [415, 466] Hz.',
        ],
        pt: [
          'Abra o módulo "Diapasão da campana" e toque com clareza a campana principal do seu Gonguê ou Agogô.',
          'O Afinador identifica a nota cromática mais próxima e calcula automaticamente o `referencePitchHz` exato em [427, 453] Hz.',
          'Se o grupo adotar um diapasão específico (ex.: 432 Hz), informe manualmente o valor dentro de [415, 466] Hz.',
        ],
      },
      tip: {
        fr: 'Frappez la cloche tenue librement à la main sans étouffer la lèvre : la fondamentale métallique se stabilise en moins d’une seconde.',
        pt: 'Toque a campana segurando livremente sem abafar a borda: a fundamental metálica estabiliza em menos de um segundo.',
      },
    }),
    buildGuideCard({
      id: 'af-08-publication-cloud-sequenciador-cantador',
      code: 'AF-08',
      level: 'studio',
      title: {
        fr: 'Publier referencePitchHz et roleTargetsHz vers Sequenciador & Cantador',
        pt: 'Publicar referencePitchHz e roleTargetsHz para Sequenciador & Cantador',
      },
      goal: {
        fr: 'Propager en un clic le diapason officiel et l’accordage des pupitres dans toute la suite O Girador.',
        pt: 'Propagar em um clique o diapasão oficial e a afinação dos naipes por toda a suíte O Girador.',
      },
      context: {
        fr: 'L’empreinte acoustique enregistrée dans `/groups/{groupId}/config/batuqueTuning` devient la référence unique lue par Sequenciador (Banc de Lutherie 48 kHz) et Cantador (tonalité & ambitus des Toadas).',
        pt: 'A referência acústica salva em `/groups/{groupId}/config/batuqueTuning` torna-se a fonte única lida pelo Sequenciador (Bancada 48 kHz) e pelo Cantador (tonalidade e âmbito das Toadas).',
      },
      steps: {
        fr: [
          'Après avoir validé la cloche et les cibles de chaque pupitre (`roleTargetsHz`), cliquez sur « Publier l’accordage du groupe ».',
          'Vérifiez le résumé des fréquences enregistrées : `referencePitchHz` et cibles par rôle instrumental.',
          'Ouvrez Sequenciador ou Cantador : vos maquettes audio et repères vocaux s’alignent automatiquement sur ce diapason.',
        ],
        pt: [
          'Após validar a campana e os alvos de cada naipe (`roleTargetsHz`), clique em "Publicar afinação do grupo".',
          'Confira o resumo das frequências gravadas: `referencePitchHz` e alvos por papel instrumental.',
          'Abra o Sequenciador ou o Cantador: suas guias de áudio e referências vocais alinham-se automaticamente a esse diapasão.',
        ],
      },
      tip: {
        fr: 'Seuls les référents Afinador et Mestres autorisés peuvent publier dans le Cloud afin de protéger l’accordage officiel de la troupe.',
        pt: 'Somente referentes Afinador e Mestres autorizados podem publicar na Nuvem, protegendo a afinação oficial do grupo.',
      },
    }),
    buildGuideCard({
      id: 'af-09-mode-catalogue-solo',
      code: 'AF-09',
      level: 'practice',
      title: {
        fr: 'Utiliser le Mode Catalogue solo sans écraser le diapason Cloud',
        pt: 'Usar o Modo Catálogo solo sem sobrescrever o diapasão em Nuvem',
      },
      goal: {
        fr: 'Tester librement n’importe quel instrument (Berimbau, Pandeiro, Cuíca, Zabumba, Atabaque) en autonomie totale.',
        pt: 'Testar livremente qualquer instrumento (Berimbau, Pandeiro, Cuíca, Zabumba, Atabaque) com total autonomia.',
      },
      context: {
        fr: 'Le Mode Catalogue embarque tous les archétypes multi-univers d’O Girador avec leurs variantes de diamètres et reste 100 % isolé de la configuration Cloud de l’association.',
        pt: 'O Modo Catálogo reúne todos os arquétipos multi-universos do O Girador com suas variantes de diâmetro e permanece 100 % isolado da configuração em Nuvem do grupo.',
      },
      steps: {
        fr: [
          'Basculez sur l’onglet « Catalogue » pour parcourir les instruments par univers ou famille.',
          'Choisissez votre variante (ex. Pandeiro 10", Berimbau Gunga, Cuíca 8", Zabumba 20") et accordez librement.',
          'Revenez sur « Parc du groupe » dès que vous répétez avec votre troupe : le diapason officiel est intact.',
        ],
        pt: [
          'Alterne para a aba "Catálogo" para explorar os instrumentos por universo ou família.',
          'Escolha a variante (ex.: Pandeiro 10", Berimbau Gunga, Cuíca 8", Zabumba 20") e afine à vontade.',
          'Volte para "Acervo do grupo" ao ensaiar com sua turma: o diapasão oficial permanece intacto.',
        ],
      },
      tip: {
        fr: 'Idéal pour un luthier ou un percussionniste qui règle un instrument personnel en dehors des répétitions du groupe.',
        pt: 'Ideal para luthier ou percussionista que regula um instrumento pessoal fora dos ensaios do grupo.',
      },
    }),
  ]),
});
