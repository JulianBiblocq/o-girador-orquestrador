/**
 * Pôle 3 d'Organizador : Lutherie en Pouces, Logistique & Costumerie (4 fiches phares, Option A).
 */

import { buildGuideCard } from '../guideSchemaHelpers.js';

export const ORGANIZADOR_POLE_3 = Object.freeze({
  id: 'pole-3',
  num: '03',
  title: Object.freeze({
    fr: 'Lutherie en Pouces, Logistique & Costumerie',
    pt: 'Luthieria em Polegadas, Logística & Figurino',
  }),
  subtitle: Object.freeze({
    fr: 'Parc instrumental synchronisé avec Afinador, carnets de fabrication, malles de convoi et tenues de scène.',
    pt: 'Acervo instrumental sincronizado com Afinador, cadernos de oficina, malas de comboio e trajes de palco.',
  }),
  cards: Object.freeze([
    buildGuideCard({
      id: 'org-09-parc-pouces-afinador',
      code: 'ORG-09',
      level: 'studio',
      diagramId: 'alfaia_rope_crossing',
      title: {
        fr: 'Parc instrumental chiffré en pouces & synchronisation Afinador',
        pt: 'Acervo instrumental em polegadas & sincronização Afinador',
      },
      goal: {
        fr: 'Associer chaque tambour à son diamètre physique réel pour calibrer automatiquement l’accordeur de la troupe.',
        pt: 'Associar cada tambor ao seu diâmetro físico real para calibrar automaticamente o afinador do grupo.',
      },
      context: {
        fr: 'Afinador lit en direct les fûts nommés, le nombre de tirants ou cordes et les diamètres enregistrés dans l’inventaire Organizador.',
        pt: 'O Afinador lê em tempo real os tambores nomeados, o número de tirantes/cordas e os diâmetros cadastrados no Organizador.',
      },
      steps: {
        fr: [
          'Enregistrez chaque instrument avec sa famille, son numéro, son diamètre en pouces et son nombre de tirants.',
          'Signalez l’état technique (prêt, peau à retendre, en réparation) pour orienter les priorités d’atelier.',
          'Ouvrez Afinador : vos fûts et séries physiques apparaissent prêts à être accordés au diapason de la troupe.',
        ],
        pt: [
          'Cadastre cada instrumento com família, número, diâmetro em polegadas e quantidade de tirantes.',
          'Informe o estado técnico (pronto, pele a esticar, em manutenção) para priorizar a oficina.',
          'Abra o Afinador: seus tambores e séries físicas já aparecem prontos para afinar no diapasão do grupo.',
        ],
      },
      tip: {
        fr: 'Distinguer clairement les séries (ex. Caixas 12" vs 14") évite de sur-tendre les peaux des fûts de grand diamètre.',
        pt: 'Separar séries distintas (ex.: Caixas 12" vs 14") evita esticar demais as peles de cascos maiores.',
      },
    }),
    buildGuideCard({
      id: 'org-10-carnets-fabrication-chaulage',
      code: 'ORG-10',
      level: 'studio',
      title: {
        fr: 'Établi lutherie, pièces détachées & carnets communautaires',
        pt: 'Bancada de luthieria, peças avulsas & cadernos comunitários',
      },
      goal: {
        fr: 'Suivre la fabrication d’un instrument de la matière première jusqu’au baptême dans le parc actif.',
        pt: 'Acompanhar a construção de um instrumento da matéria-prima até o batismo no acervo ativo.',
      },
      context: {
        fr: 'Modèles techniques, stocks de fûts/cerclages/peaux et fiches de chaulage ou d’entretien s’appuient sur une nomenclature claire.',
        pt: 'Modelos técnicos, estoques de corpos/aros/peles e receitas de cal ou manutenção seguem uma lista clara.',
      },
      steps: {
        fr: [
          'Définissez ou importez un modèle d’instrument avec sa liste de pièces et étapes de montage.',
          'Affectez les pièces usinées en atelier sur l’établi d’assemblage.',
          'Validez le chantier et baptisez l’instrument pour l’intégrer automatiquement à l’inventaire.',
        ],
        pt: [
          'Defina ou importe um modelo de instrumento com lista de peças e etapas de montagem.',
          'Vincule as peças preparadas na oficina dentro da bancada de montagem.',
          'Finalize o projeto e batize o instrumento para integrá-lo automaticamente ao inventário.',
        ],
      },
      tip: {
        fr: 'Les recettes publiques de lutherie peuvent être consultées et partagées dans le Carnet d’Atelier (/guides).',
        pt: 'As receitas públicas de luthieria podem ser consultadas e compartilhadas no Caderno de Oficina (/guides/pt).',
      },
    }),
    buildGuideCard({
      id: 'org-11-inventaire-logistique-prets',
      code: 'ORG-11',
      level: 'practice',
      title: {
        fr: 'Inventaire logistique, malles de convoi & suivi des prêts',
        pt: 'Inventário logístico, malas de comboio & controle de empréstimos',
      },
      goal: {
        fr: 'Savoir à tout moment quel instrument, accessoire ou malle est prêté, disponible ou embarqué.',
        pt: 'Saber a qualquer momento qual instrumento, acessório ou mala está emprestado, disponível ou embarcado.',
      },
      steps: {
        fr: [
          'Filtrez le parc par famille, état ou affectation pour préparer une sortie.',
          'Assignez un instrument en prêt individuel avec caution ou tracez sa présence dans une malle régie.',
          'Rattachez les malles collectives à l’événement Agenda pour la vérification au chargement.',
        ],
        pt: [
          'Filtre o acervo por família, estado ou uso para preparar uma apresentação.',
          'Registre empréstimo individual com caução ou controle o item dentro de uma mala coletiva.',
          'Vincule as malas ao evento na Programação para facilitar a conferência no carregamento.',
        ],
      },
      context: {
        fr: 'Les fiches de prêt et d’outillage évitent les oublis lors des défilés et facilitent le renouvellement des baguettes et sangles.',
        pt: 'O controle de empréstimos e ferramentas evita perdas em desfiles e agiliza a reposição de baquetas e talabartes.',
      },
      tip: {
        fr: 'Activez le suivi des commandes groupées pour centraliser achats de peaux, cordes et matériel.',
        pt: 'Ative o módulo de pedidos coletivos para reunir compras de peles, cordas e acessórios.',
      },
    }),
    buildGuideCard({
      id: 'org-12-gestion-costumerie',
      code: 'ORG-12',
      level: 'practice',
      title: {
        fr: 'Costumerie, patronages, mensurations & vestiaire de scène',
        pt: 'Figurino, modelagens, medidas & guarda-roupa de palco',
      },
      goal: {
        fr: 'Gérer les tenues de la création textile jusqu’à l’attribution par taille aux membres.',
        pt: 'Gerenciar os trajes desde a confecção até a distribuição por tamanho aos integrantes.',
      },
      context: {
        fr: 'Le pôle Costumerie recoupe les mensurations saisies par chaque membre dans son profil avec le stock de pièces prêtes et les chantiers couture.',
        pt: 'O polo Figurino cruza as medidas preenchidas por cada integrante no perfil com o estoque pronto e os projetos de costura.',
      },
      steps: {
        fr: [
          'Créez vos modèles de tenues, fournitures textiles et outils d’atelier.',
          'Suivez la confection sur l’établi Costumerie et inventoriez chaque pièce par taille.',
          'Consultez la matrice des tailles pour équiper rapidement les nouveaux arrivants avant le spectacle.',
        ],
        pt: [
          'Crie modelos de trajes, insumos têxteis e ferramentas de costura.',
          'Acompanhe a produção na bancada de Figurino e inventarie cada peça por tamanho.',
          'Consulte a tabela de medidas para equipar rapidamente os novos integrantes antes do show.',
        ],
      },
      tip: {
        fr: 'Un membre visualise uniquement son propre vestiaire attribué grâce au cloisonnement des droits.',
        pt: 'Cada integrante visualiza apenas seu próprio figurino graças ao controle de permissões.',
      },
    }),
  ]),
});
