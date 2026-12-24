/**
 * Fiches P3-3 et P3-4 du Pôle 3 de Sequenciador (Toada v2 & Multi-Écrans Studio).
 */

import { buildGuideCard, buildSequenciadorGuideMedia } from '../guideSchemaHelpers.js';

export const SEQ_POLE_3_PART_B = Object.freeze([
  buildGuideCard({
    id: 'p3-3',
    code: 'P3-3',
    level: 'studio',
    shortcut: { fr: 'P / C / _ / / / 0', pt: 'P / C / _ / / / 0' },
    title: {
      fr: 'Écrire la Toada (Grammaire v2), l’Anacrouse & relier Cantador',
      pt: 'Escrever a Toada (Gramática v2), a Anacruse & conectar o Cantador',
    },
    goal: {
      fr: 'Poser le dialogue Puxador / Coro, les mélismes liés, les levées vocales et le karaoké.',
      pt: 'Programar o diálogo Puxador / Coro, os melismas ligados, as levadas em anacruse e o karaokê.',
    },
    context: {
      fr: 'Dans le chant traditionnel, le Puxador lance souvent la Toada en levée (anacrouse) quelques temps avant l’entrée tonitruante du Batuque. Sequenciador partage la Grammaire Vocale Unifiée v2 avec Cantador et Organizador.',
      pt: 'No canto tradicional, o Puxador costuma puxar a Toada em anacruse antes da entrada forte do Batuque. O Sequenciador compartilha a Gramática Vocal Unificada v2 com o Cantador e o Organizador.',
    },
    steps: {
      fr: [
        'Ouvrez le Bus Toada dans l’onglet Éditeur et choisissez le rôle vocal : Puxador (P, voix soliste d’appel) ou Coro (C, réponse collective du groupe).',
        'Saisissez les syllabes et les hauteurs au clavier piano en appliquant la grammaire v2 : [ _ ] prolonge ou module la voyelle sans ré-attaque (mélisme legato), [ / ] soude une durée à cheval sur deux temps, et [ 0 ] pose un silence vocal explicite.',
        'Activez la zone Pre-Roll (anacrouse) à gauche de la mesure 1 lorsque le chant démarre à découvert avant le premier temps des tambours.',
        'Cliquez sur Importer depuis Cantador pour récupérer les paroles syllabées, l’ambitus et les prises vocales du groupe, puis suivez le karaoké synchronisé dans l’onglet Toada du panneau droit.',
      ],
      pt: [
        'Abra o Bus Toada na aba Editor e escolha o papel vocal: Puxador (P, chamada solista) ou Coro (C, resposta coletiva do grupo).',
        'Insira sílabas e notas pelo piano aplicando a gramática v2: [ _ ] prolonga ou move a nota na mesma vogal sem novo ataque (melisma), [ / ] solda durações entre tempos e [ 0 ] marca um silêncio vocal explícito.',
        'Ative a faixa de Pré-Roll (anacruse) à esquerda do compasso 1 quando a voz entra antes do primeiro tempo do Batuque.',
        'Use Importar do Cantador para trazer letras silabadas, tessitura e vozes gravadas do grupo, acompanhando o karaokê sincronizado na aba Toada do painel direito.',
      ],
    },
    tip: {
      fr: 'En Toada, la touche [0] n’efface pas l’ancre de syllabe : elle insère proprement une respiration (silence vocal explicite) qui coupe la tenue précédente.',
      pt: 'Na Toada, a tecla [0] não apaga a âncora da sílaba: ela insere uma respiração limpa (silêncio vocal explícito) encerrando a nota sustentada.',
    },
    media: buildSequenciadorGuideMedia(
      'p3-3',
      'image',
      'Bus Toada dans l’onglet Éditeur réunissant Puxador et Coro, pré-roll d’anacrouse et paroles v2',
      'Bus Toada na aba Editor reunindo Puxador e Coro, pré-roll de anacruse e letras v2'
    ),
  }),
  buildGuideCard({
    id: 'p3-4',
    code: 'P3-4',
    level: 'studio',
    shortcut: { fr: '2 ÉCRANS', pt: '2 TELAS' },
    title: {
      fr: 'Déployer le Poste Studio Multi-Écrans (Fenêtre Satellite)',
      pt: 'Expandir a Estação Multi-Telas (Janela Satélite Estúdio)',
    },
    goal: {
      fr: 'Afficher simultanément la Roda ou la Timeline sur l’Écran 1 et le Mixeur ou l’Éditeur sur l’Écran 2.',
      pt: 'Exibir simultaneamente a Roda ou a Linha do Tempo na Tela 1 e o Mixador ou Editor na Tela 2.',
    },
    context: {
      fr: 'En séance d’arrangement ou de projection en salle de répétition, séparer la vue d’ensemble du conducteur et l’outil de retouche fine supprime tout aller-retour d’onglets.',
      pt: 'Em sessões de arranjo ou projeção em sala de ensaio, separar a visão global do condutor e a ferramenta de edição fina elimina trocas constantes de abas.',
    },
    steps: {
      fr: [
        'Cliquez sur le bouton [ 2 ÉCRANS ] dans la barre supérieure et choisissez la surface à détacher : Mixage, Édition ou A Oficina.',
        'Glissez la Fenêtre Satellite ouverte vers votre second moniteur (y compris un écran disposé au-dessus à coordonnée verticale négative) : sa géométrie est mémorisée.',
        'Depuis l’en-tête de la Fenêtre Satellite, basculez librement entre Mixeur, Éditeur et A Oficina sans quitter votre Roda ou votre Timeline sur l’Écran 1.',
        'Cliquez sur Ré-ancrer (ou refermez la fenêtre Satellite) pour rassembler instantanément tout l’espace de travail sur un seul écran.',
      ],
      pt: [
        'Clique no botão [ 2 TELAS ] na barra superior e escolha a superfície a destacar: Mixagem, Edição ou A Oficina.',
        'Arraste a Janela Satélite para o segundo monitor (inclusive monitores posicionados acima com coordenada Y negativa): a posição fica memorizada.',
        'Pelo topo da Janela Satélite, alterne livremente entre Mixador, Editor e A Oficina mantendo a Roda ou a Linha do Tempo fixa na Tela 1.',
        'Clique em Reancorar (ou feche a janela Satélite) para reunir todo o estúdio novamente em uma única tela.',
      ],
    },
    tip: {
      fr: 'Dans A Oficina [O] > Système > Espaces Bureau, lancez en 1 clic les 3 Modes Studio clés en main (Mixage, Édition, A Oficina) ou réinitialisez les coordonnées mémorisées de l’Écran 2.',
      pt: 'Em A Oficina [O] > Sistema > Espaços Desktop, acione em 1 clique os 3 Modos Estúdio prontos (Mixagem, Edição, A Oficina) ou redefina as coordenadas memorizadas da Tela 2.',
    },
    media: buildSequenciadorGuideMedia(
      'p3-4',
      'image',
      'Menu Multi-Écrans Studio ouvert depuis le bouton 2 ÉCRANS de l’en-tête principal',
      'Menu Multi-Telas Estúdio aberto a partir do botão 2 TELAS no cabeçalho principal'
    ),
  }),
]);
