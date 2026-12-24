/**
 * Pôle 1 d'Afinador : Parc de Troupe & Séries (Organizador -> Afinador) — 3 fiches phares.
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const AFINADOR_POLE_1 = Object.freeze({
  id: 'pole-1',
  num: '01',
  title: Object.freeze({
    fr: 'Parc de Troupe & Séries (Organizador → Afinador)',
    pt: 'Acervo do Grupo & Séries (Organizador → Afinador)',
  }),
  subtitle: Object.freeze({
    fr: 'Connecter son association, lire les fûts réels avec leurs diamètres en pouces et piloter plusieurs séries par famille.',
    pt: 'Conectar sua associação, ler os tambores reais com diâmetros em polegadas e organizar várias séries por família.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'af-01-connexion-groupe',
      code: 'AF-01',
      level: 'practice',
      title: {
        fr: 'Connexion SSO au groupe et chargement du parc Organizador',
        pt: 'Conexão SSO ao grupo e carga do acervo do Organizador',
      },
      goal: {
        fr: 'Retrouver instantanément les instruments réels de votre troupe dans Afinador sans ressaisir l’inventaire.',
        pt: 'Acessar imediatamente os instrumentos reais do seu grupo no Afinador sem redigitar o inventário.',
      },
      context: {
        fr: 'Afinador lit en lecture directe le parc instrumental déclaré dans Organizador ainsi que le profil d’accordage Cloud du groupe.',
        pt: 'O Afinador lê diretamente o acervo cadastrado no Organizador junto ao perfil de afinação em Nuvem do grupo.',
      },
      steps: {
        fr: [
          'Ouvrez Afinador depuis Orquestrador ou Organizador : votre jeton SSO vous identifie automatiquement sur votre association.',
          'Vérifiez le nom du groupe affiché dans l’en-tête ainsi que le diapason officiel actif (`referencePitchHz`).',
          'Sélectionnez l’onglet « Parc du groupe » pour afficher tous les pupitres et fûts synchronisés.',
        ],
        pt: [
          'Abra o Afinador pelo Orquestrador ou Organizador: seu acesso SSO identifica automaticamente sua associação.',
          'Confira o nome do grupo exibido no topo e o diapasão oficial ativo (`referencePitchHz`).',
          'Selecione a aba "Acervo do grupo" para listar todos os naipes e tambores sincronizados.',
        ],
      },
      tip: {
        fr: 'Même hors ligne en salle de répétition, la dernière empreinte Cloud du parc reste en cache local pour accorder sans réseau.',
        pt: 'Mesmo offline na sala de ensaio, o último perfil em Nuvem do acervo fica em cache local para afinar sem internet.',
      },
    }),
    buildGuideCard({
      id: 'af-02-futs-diametres-pouces',
      code: 'AF-02',
      level: 'practice',
      title: {
        fr: 'Lecture des fûts nommés, diamètres en pouces et notes cibles',
        pt: 'Leitura dos tambores nomeados, diâmetros em polegadas e notas alvo',
      },
      goal: {
        fr: 'Adapter automatiquement la fenêtre de détection acoustique à la taille physique réelle de chaque tambour.',
        pt: 'Ajustar automaticamente a janela de detecção acústica ao tamanho físico real de cada tambor.',
      },
      context: {
        fr: 'Une Alfaia de 22" ne résonne pas dans la même tessiture qu’une Alfaia de 18" : le diamètre pilote les bornes fréquentielles et la note conseillée.',
        pt: 'Uma Alfaia de 22" não ressoa na mesma região de uma Alfaia de 18": o diâmetro orienta as faixas de frequência e a nota sugerida.',
      },
      steps: {
        fr: [
          'Touchez la carte d’un fût nommé (ex. « Alfaia Marcação #03 — 22" ») pour ouvrir son banc de mesure.',
          'Consultez la note cible recommandée en Hz et en solfège, ainsi que le nombre de tirants ou cordes déclaré.',
          'Activez l’option « Avec abafador (maté) » si la peau est sourdinée afin de verrouiller la lecture sur la fondamentale utile.',
        ],
        pt: [
          'Toque no cartão de um tambor nomeado (ex.: "Alfaia Marcação #03 — 22"") para abrir sua bancada de medição.',
          'Consulte a nota alvo recomendada em Hz e solfejo, além do número de tirantes ou cordas declarado.',
          'Ative a opção "Com abafador (seco)" se a pele estiver abafada para fixar a leitura na fundamental útil.',
        ],
      },
      tip: {
        fr: 'Renseignez systématiquement le diamètre en pouces dans l’inventaire Organizador pour profiter de la calibration automatique dans Afinador.',
        pt: 'Informe sempre o diâmetro em polegadas no inventário do Organizador para aproveitar a calibração automática no Afinador.',
      },
    }),
    buildGuideCard({
      id: 'af-03-series-physiques-famille',
      code: 'AF-03',
      level: 'studio',
      title: {
        fr: 'Gérer plusieurs séries physiques d’une même famille (ex. Caixas 12" et 14")',
        pt: 'Gerenciar várias séries físicas de uma mesma família (ex.: Caixas 12" e 14")',
      },
      goal: {
        fr: 'Attribuer des cibles d’accordage distinctes à chaque sous-série d’un pupitre sans mélanger leurs hauteurs.',
        pt: 'Definir alvos de afinação distintos para cada subsérie de um naipe sem misturar as alturas.',
      },
      context: {
        fr: 'Un même groupe peut posséder des Caixas de 12" plus aiguës et des Caixas de 14" plus profondes, ou trois tailles d’Alfaias (Marcação, Meião, Repique).',
        pt: 'Um mesmo grupo pode ter Caixas de 12" mais agudas e Caixas de 14" mais encorpadas, ou três tamanhos de Alfaias (Marcação, Meião, Repique).',
      },
      steps: {
        fr: [
          'Dans la vue Parc, ouvrez une famille regroupant plusieurs diamètres ou rôles (ex. Caixas 12" vs Caixas 14").',
          'Sélectionnez la série physique voulue pour ajuster sa note cible propre et son écart Frappe / Résonance.',
          'Enregistrez l’empreinte de la série : chaque musicien retrouve immédiatement la bonne cible selon le fût qu’il tient en main.',
        ],
        pt: [
          'Na visão Acervo, abra uma família com vários diâmetros ou papéis (ex.: Caixas 12" vs Caixas 14").',
          'Selecione a série física desejada para ajustar sua nota alvo própria e a distância Batedeira / Resposta.',
          'Salve a referência da série: cada músico encontra de imediato o alvo certo para o tambor que está tocando.',
        ],
      },
      tip: {
        fr: 'Séparer clairement les séries évite d’étirer excessivement les peaux d’un grand fût pour tenter d’atteindre la note d’un petit diamètre.',
        pt: 'Separar bem as séries evita esticar demais a pele de um casco grande tentando alcançar a nota de um diâmetro menor.',
      },
    }),
  ]),
});
