/**
 * Pôle 2 d'Organizador : Direction Musicale, Mestre & Répertoire Bula (4 fiches phares, Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const ORGANIZADOR_POLE_2 = Object.freeze({
  id: 'pole-2',
  num: '02',
  title: Object.freeze({
    fr: 'Direction Musicale, Mestre & Répertoire Bula',
    pt: 'Direção Musical, Mestre & Repertório Bula',
  }),
  subtitle: Object.freeze({
    fr: 'Classeur unifié du Répertoire, partitions percussions Bula, défis pédagogiques et ponts temps réel.',
    pt: 'Fichário unificado do Repertório, partituras Bula de percussão, desafios pedagógicos e pontes em tempo real.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'org-05-fiches-repertoire-varal',
      code: 'ORG-05',
      level: 'practice',
      title: {
        fr: 'Fiches morceaux du Répertoire & livrets culturels du Varal',
        pt: 'Fichas musicais do Repertório & livretos culturais do Varal',
      },
      goal: {
        fr: 'Rassembler paroles, contexte culturel, structure et enregistrements d’une pièce sur une seule fiche.',
        pt: 'Reunir letra, contexto cultural, estrutura e áudios de cada música em uma única ficha.',
      },
      context: {
        fr: 'Chaque morceau peut être rattaché au programme des répétitions et prestations, et associé à son niveau de maturité dans la saison.',
        pt: 'Cada música pode ser vinculada ao roteiro de ensaios e shows, com indicação de maturidade na temporada.',
      },
      steps: {
        fr: [
          'Ouvrez le Classeur du Répertoire et créez ou sélectionnez un morceau de la saison.',
          'Associez les paroles, livrets du Varal et notes historiques ou culturelles.',
          'Permettez aux élèves de cocher leur niveau d’aisance ou « Révision souhaitée ».',
        ],
        pt: [
          'Abra o Fichário do Repertório e crie ou selecione uma música da temporada.',
          'Associe letras, livretos do Varal e notas históricas ou culturais.',
          'Permita aos alunos registrar seu nível de conforto ou marcar "Revisão desejada".',
        ],
      },
      tip: {
        fr: 'Les demandes de révision remontent instantanément dans le Tableau de bord Pédagogique du Mestre.',
        pt: 'Os pedidos de revisão aparecem automaticamente no Painel Pedagógico do Mestre.',
      },
    }),
    buildGuideCard({
      id: 'org-06-editeur-lecteur-bula',
      code: 'ORG-06',
      level: 'studio',
      diagramId: 'bula-percussion-staff',
      title: {
        fr: 'Éditeur & lecteur de partitions Bula percussions (MusicXML 4.0)',
        pt: 'Editor & leitor de partituras Bula de percussão (MusicXML 4.0)',
      },
      goal: {
        fr: 'Afficher et exporter des partitions lisibles par pupitre avec légende dynamique bilingue et permutation gaucher.',
        pt: 'Exibir e exportar partituras claras por naipe com legenda dinâmica bilíngue e modo canhoto.',
      },
      context: {
        fr: 'Le moteur percussif couvre Alfaia, Caixa, Tarol, Gonguê, Agbê, Mineiro, Timbal 5 lignes (auto-bascule Palmas), Apito du Mestre et cycle Barulho.',
        pt: 'O motor cobre Alfaia, Caixa, Tarol, Gonguê, Agbê, Mineiro, Timbal 5 linhas (auto Palmas), Apito do Mestre e ciclo Barulho.',
      },
      steps: {
        fr: [
          'Importez un rythme depuis Sequenciador ou ouvrez le lecteur de partition sur une fiche du Répertoire.',
          'Consultez la Bula dynamique adaptée aux équipements actifs (Maçaneta, Baguette fine, Bacalhau) et au mode gaucher.',
          'Exportez le relevé en PDF ou MusicXML 4.0 pour l’impression ou le travail hors ligne.',
        ],
        pt: [
          'Importe um ritmo do Sequenciador ou abra o leitor de partitura em uma ficha do Repertório.',
          'Confira a Bula dinâmica adaptada aos equipamentos ativos (Maçaneta, Baqueta fina, Bacalhau) e ao modo canhoto.',
          'Exporte a grade em PDF ou MusicXML 4.0 para impressão ou estudo offline.',
        ],
      },
      tip: {
        fr: 'Retrouvez le guide illustré complet des symboles et têtes de notes dans le Carnet d’Atelier (/guides/lire-bula-tablature-percussions-bresiliennes).',
        pt: 'Confira o guia ilustrado completo de símbolos e cabeças de nota no Caderno de Oficina (/guides/pt/como-ler-bula-tablatura-percussao-brasileira).',
      },
    }),
    buildGuideCard({
      id: 'org-07-quiz-progression-aisance',
      code: 'ORG-07',
      level: 'studio',
      title: {
        fr: 'Défi Réflexe, Conducteur à trous & suivi collectif d’aisance',
        pt: 'Desafio Reflexo, Condutor com lacunas & conforto coletivo',
      },
      goal: {
        fr: 'Ancrer la réactivité sur les appels du Mestre et la structure complète de chaque morceau.',
        pt: 'Treinar a reação às chamadas do Mestre e a estrutura completa de cada peça.',
      },
      context: {
        fr: 'Les arbitrages du Mestre (`signalOverrides`) pilotent les repères interactifs, les pauses et les leurres proposés aux musiciens.',
        pt: 'Os ajustes do Mestre (`signalOverrides`) controlam os marcos interativos, pausas e distratores dos exercícios.',
      },
      steps: {
        fr: [
          'Activez les défis pédagogiques souhaités et inspectez les questions générées pour chaque pièce.',
          'Personnalisez les appels et leurres via les surcharges Mestre sur les signaux clés.',
          'Suivez les scores Défi Réflexe, Conducteur à trous et paliers de tempo par pupitre avant la répétition.',
        ],
        pt: [
          'Ative os desafios pedagógicos desejados e revise as perguntas geradas para cada peça.',
          'Personalize chamadas e distratores com os ajustes do Mestre nos sinais principais.',
          'Acompanhe pontuações do Desafio Reflexo, Condutor e níveis de andamento por naipe.',
        ],
      },
      tip: {
        fr: 'Les entraînements Speed Trainer restent configurés dans Sequenciador et s’affichent automatiquement sur la fiche morceau.',
        pt: 'Os treinos progressivos são configurados no Sequenciador e aparecem automaticamente na ficha da música.',
      },
    }),
    buildGuideCard({
      id: 'org-08-ponts-seq-cant-danc',
      code: 'ORG-08',
      level: 'studio',
      title: {
        fr: 'Ponts temps réel vers Sequenciador, Cantador et Dançador',
        pt: 'Pontes em tempo real para Sequenciador, Cantador e Dançador',
      },
      goal: {
        fr: 'Lancer le bon exercice rythmique, vocal ou chorégraphique en un clic sans quitter le Répertoire.',
        pt: 'Abrir o treino rítmico, vocal ou coreográfico certo em um clique direto do Repertório.',
      },
      context: {
        fr: 'La passerelle SSO transversale ouvre directement le palier de tempo, la Toada ou la séquence dansée liés à la fiche du morceau.',
        pt: 'A ponte SSO abre diretamente o nível de andamento, a Toada ou a coreografia ligada à ficha da música.',
      },
      steps: {
        fr: [
          'Sur une fiche du Répertoire, associez l’identifiant du preset Sequenciador, du pack Cantador et de la chorégraphie Dançador.',
          'Cliquez sur un palier de progression pour lancer l’exercice pré-paramétré via SSO.',
          'Observez l’avancement des paliers validés directement dans Organizador.',
        ],
        pt: [
          'Na ficha do Repertório, vincule o preset do Sequenciador, o pacote do Cantador e a coreografia do Dançador.',
          'Clique em um nível de progresso para abrir o exercício já configurado via SSO.',
          'Acompanhe a validação dos níveis diretamente dentro do Organizador.',
        ],
      },
      tip: {
        fr: 'Si aucun entraînement n’est lié à un morceau, aucun bloc vide n’encombre la fiche.',
        pt: 'Se não houver treino vinculado à música, nenhum bloco vazio é exibido na ficha.',
      },
    }),
  ]),
});
