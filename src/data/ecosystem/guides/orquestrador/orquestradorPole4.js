/**
 * Pôle 4 d'Orquestrador : Cockpit Groupe, Accès par Univers & Cartographie Roda — 3 fiches (Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const ORQUESTRADOR_POLE_4 = Object.freeze({
  id: 'pole-4',
  num: '04',
  title: Object.freeze({
    fr: 'Cockpit Groupe, Accès par Univers & Cartographie Interactive',
    pt: 'Cockpit do Grupo, Acessos por Universo & Mapa Interativo',
  }),
  subtitle: Object.freeze({
    fr: 'Piloter l’association en marque blanche, cloisonner les univers culturels et explorer tous les ponts temps réel.',
    pt: 'Gerenciar a associação em marca branca, isolar universos culturais e explorar todas as pontes.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'or-10-cockpit-groupe-quotas',
      code: 'OR-10',
      level: 'studio',
      title: {
        fr: 'Cockpit Groupe, quotas de stockage et accès aux applications',
        pt: 'Cockpit do Grupo, cotas de armazenamento e acessos',
      },
      goal: {
        fr: 'Suivre l’état du collectif, les applications activées et l’usage Cloud sans exposer les données d’un autre groupe.',
        pt: 'Acompanhar o status do coletivo, aplicativos ativos e uso na Nuvem sem misturar dados de outros grupos.',
      },
      context: {
        fr: 'Chaque association dispose d’un `groupId` normalisé et d’une matrice `appAccess` pilotant chaque satellite.',
        pt: 'Cada associação possui um `groupId` normalizado e uma matriz `appAccess` controlando cada satélite.',
      },
      steps: {
        fr: [
          'Consultez l’onglet de pilotage dans l’Espace Client (ou le back-office Admin selon votre rôle).',
          'Vérifiez les applications actives, le stockage Cloud consommé et le statut de la vitrine Mostrador.',
          'Ajustez les interrupteurs d’affichage vitrine (`settings/hub_display`) en prévisualisant en mode Admin avant publication.',
        ],
        pt: [
          'Acesse a aba de controle no Espaço do Cliente (ou back-office Admin conforme seu papel).',
          'Confira aplicativos ativos, espaço em Nuvem utilizado e status da vitrine Mostrador.',
          'Ajuste os seletores de vitrine (`settings/hub_display`) pré-visualizando como Admin antes de publicar.',
        ],
      },
      tip: {
        fr: 'Orquestrador est l’unique dépôt maître autorisé à détenir et déployer les règles de sécurité `firestore.rules` et `storage.rules`.',
        pt: 'O Orquestrador é o único repositório autorizado a manter e publicar as regras `firestore.rules` e `storage.rules`.',
      },
    }),
    buildGuideCard({
      id: 'or-11-univers-culturels',
      code: 'OR-11',
      level: 'practice',
      title: {
        fr: 'Sélection par univers culturel (Maracatu, Batucada, Samba-Reggae, Samba, Capoeira)',
        pt: 'Seleção por universo cultural (Maracatu, Batucada, Samba-Reggae, Samba, Capoeira)',
      },
      goal: {
        fr: 'Adapter automatiquement le vocabulaire métier et les ressources proposées à la tradition de chaque groupe.',
        pt: 'Adaptar automaticamente o vocabulário e os recursos exibidos à tradição de cada grupo.',
      },
      context: {
        fr: 'Les clés canoniques d’univers résolvent dynamiquement le lexique musical (ex. *Batuque* / *Baque* en Maracatu).',
        pt: 'As chaves canônicas resolvem dinamicamente o léxico musical (ex.: *Batuque* / *Baque* no Maracatu).',
      },
      steps: {
        fr: [
          'Utilisez le sélecteur d’univers dans l’en-tête d’Orquestrador pour explorer les traditions disponibles.',
          'Observez l’adaptation des badges, libellés et sous-titres d’accordage par univers.',
          'Les univers en préparation affichent un aperçu clair sans lien inerte.',
        ],
        pt: [
          'Use o seletor de universo no topo do Orquestrador para explorar as tradições disponíveis.',
          'Observe a adaptação dos selos, rótulos e subtítulos de afinação por universo.',
          'Universos em preparação exibem prévia clara sem links inertes.',
        ],
      },
      tip: {
        fr: 'La configuration d’univers est portée par chaque fiche association pour respecter une marque blanche stricte.',
        pt: 'A configuração de universo pertence a cada ficha de associação, garantindo total independência.',
      },
    }),
    buildGuideCard({
      id: 'or-12-roda-8e-panneau',
      code: 'OR-12',
      level: 'practice',
      title: {
        fr: 'Cartographie interactive : la Roda d’accueil & le 8e panneau `/ecosysteme`',
        pt: 'Mapa interativo: a Roda inicial & o 8º painel `/ecosysteme`',
      },
      goal: {
        fr: 'Visualiser en un regard comment les 7 applications s’échangent diapason, partitions, audio et présences.',
        pt: 'Visualizar de relance como os 7 aplicativos trocam diapasão, partituras, áudio e presenças.',
      },
      context: {
        fr: 'La Roda (`/#roda-ecosysteme`) ouvre chacune des 7 fiches `/applications/:slug` et pointe vers le 8e panneau détaillé `/ecosysteme`.',
        pt: 'A Roda (`/#roda-ecosysteme`) abre cada uma das 7 fichas `/applications/:slug` e leva ao 8º painel `/ecosysteme`.',
      },
      steps: {
        fr: [
          'Depuis la Roda sur la page d’accueil, cliquez sur un médaillon pour ouvrir sa fiche complète.',
          'Cliquez sur le raccourci vers `/ecosysteme` pour inspecter chaque pont inter-applications (ancre `#pont-...`).',
          'Suivez le Fil Rouge pédagogique pour parcourir la chaîne complète de la répétition au concert.',
        ],
        pt: [
          'Na Roda da página inicial, clique em um medalhão para abrir sua ficha completa.',
          'Acesse `/ecosysteme` para inspecionar cada ponte entre aplicativos (âncora `#pont-...`).',
          'Siga o Fio Condutor pedagógico para percorrer o ciclo completo do ensaio ao show.',
        ],
      },
      tip: {
        fr: 'Les 7 fiches applicatives disposent toutes de données structurées `SoftwareApplication` pour un référencement propre.',
        pt: 'Todas as 7 fichas possuem dados estruturados `SoftwareApplication` para indexação limpa.',
      },
    }),
  ]),
});
