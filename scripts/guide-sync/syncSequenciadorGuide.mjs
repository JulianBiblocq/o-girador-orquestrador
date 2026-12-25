/**
 * Extracteur du Guide Interactif de Sequenciador (Panorama + 5 pôles / 27 fiches)
 * depuis `o-girador-sequenciador` (lecture seule).
 * Vérifie physiquement sur disque les 54 médias HD (`27 -light` + `27 -dark`) et génère
 * `src/data/ecosystem/guides/generated/sequenciadorAppGuide.json` (diffusion Mode Clair).
 */

import fs from 'node:fs';
import path from 'node:path';
import { normalizeRule0Deep } from './rule0Normalizer.mjs';
import { SEQUENCIADOR_MEDIA_BASE_URL } from '../../src/data/ecosystem/guides/guideSchemaHelpers.js';

const MIN_MEDIA_BYTES = 1024;
const SKIP_RULE0_KEYS = new Set([
  'id',
  'code',
  'poleId',
  'level',
  'kind',
  'urlLight',
  'preferredTheme',
  'diagramId',
  'audioSampleUrl',
  'icon',
]);

const CANONICAL_PILLARS = [
  {
    id: 'sequencer-song',
    icon: 'layers',
    title: { fr: 'Séquenceur linéaire & Mode Song', pt: 'Sequenciador linear & Modo Song' },
    description: {
      fr: 'Grille Pistes protégée pour l’analyse verticale et Timeline DAW multipiste pour bâtir introductions, appels, breques et viradas.',
      pt: 'Grade Pistas protegida para análise vertical e Linha do Tempo DAW multifaixa para montar introduções, chamadas, breques e viradas.',
    },
  },
  {
    id: 'roda-360',
    icon: 'disc',
    title: { fr: 'Roda 360° temps réel', pt: 'Roda 360° em tempo real' },
    description: {
      fr: 'Cycle concentrique autour du Temps 1 à 12h, balai de paille anticipé M+1, pas-à-pas aux flèches et baguettes animées Ao Vivo à 60 FPS.',
      pt: 'Ciclo concêntrico em torno do Tempo 1 às 12h, vassoura antecipada M+1, passo a passo nas setas e baquetas animadas Ao Vivo a 60 FPS.',
    },
  },
  {
    id: 'balanco-microtiming',
    icon: 'waves',
    title: { fr: 'Balanço & micro-timing par pas', pt: 'Balanço & micro-timing por passo' },
    description: {
      fr: 'Courbes de Balanço à 16 pas capturables au pad, micro-décalage individuel, dynamique calibrée à 70 % et Banc de Lutherie 48 kHz.',
      pt: 'Curvas de Balanço de 16 passos capturáveis no pad, microdeslocamento individual, dinâmica calibrada a 70 % e Bancada de Lutheria 48 kHz.',
    },
  },
  {
    id: 'tempo-signatures',
    icon: 'gauge',
    title: { fr: 'Dynamiques de tempo & signatures multiples', pt: 'Dinâmicas de andamento & fórmulas múltiplas' },
    description: {
      fr: 'Changements de métrique par mesure (4/4, 2/4, 3/4, 6/8, 12/8), rampes de BPM progressives et automations de volume sur pistes et Bus.',
      pt: 'Mudanças de compasso livres (4/4, 2/4, 3/4, 6/8, 12/8), rampas progressivas de BPM e automações de volume em faixas e barramentos.',
    },
  },
  {
    id: 'cloud-bounce-sections',
    icon: 'cloud',
    title: { fr: 'Double bounce Cloud & boucles /sections', pt: 'Double bounce em Nuvem & loops /sections' },
    description: {
      fr: 'Rendu hors-ligne WAV -14 LUFS, Sections Globales bidirectionnelles (10 <-> 6 pupitres) et synchronisation directe vers Organizador, Cantador et Dançador.',
      pt: 'Renderização offline WAV -14 LUFS, Seções Globais bidirecionais (10 <-> 6 naipes) e sincronização direta com Organizador, Cantador e Dançador.',
    },
  },
];

function assertPhysicalMediaFile(publicDir, relUrl, label) {
  if (typeof relUrl !== 'string' || !relUrl.startsWith('/guide/')) {
    throw new Error(`Chemin média relatif Sequenciador invalide (${label}) : ${relUrl}`);
  }
  const diskPath = path.join(publicDir, relUrl.replace(/^\/+/, ''));
  if (!fs.existsSync(diskPath)) {
    throw new Error(`Média HD Sequenciador manquant sur disque (${label}) : ${diskPath}`);
  }
  const stat = fs.statSync(diskPath);
  if (stat.size <= MIN_MEDIA_BYTES) {
    throw new Error(`Média HD Sequenciador invalide (${label}, ${stat.size} o <= ${MIN_MEDIA_BYTES} o) : ${diskPath}`);
  }
}

function normalizeSequenciadorCard(card, publicDir) {
  assertPhysicalMediaFile(publicDir, card.mediaLightSrc, `${card.id}:light`);
  assertPhysicalMediaFile(publicDir, card.mediaDarkSrc, `${card.id}:dark`);
  const filename = String(card.mediaLightSrc).replace(/^\/guide\//, '');
  const kind = card.mediaKind === 'loop' ? 'video' : 'image';

  return {
    id: card.id,
    code: String(card.id || '').toUpperCase(),
    poleId: card.poleId,
    level: card.level || 'studio',
    shortcut: card.shortcut ? { fr: card.shortcut, pt: card.shortcutPt || card.shortcut } : null,
    title: { fr: card.titleFr, pt: card.titlePt },
    goal: { fr: card.goalFr, pt: card.goalPt },
    context: { fr: card.contextFr, pt: card.contextPt },
    steps: { fr: [...(card.stepsFr || [])], pt: [...(card.stepsPt || [])] },
    tip: { fr: card.tipFr, pt: card.tipPt },
    diagramId: null,
    audioSampleUrl: null,
    media: {
      kind,
      urlLight: `${SEQUENCIADOR_MEDIA_BASE_URL}/${filename}`,
      preferredTheme: 'light',
      alt: { fr: card.mediaAltFr, pt: card.mediaAltPt },
    },
  };
}

export async function syncSequenciadorGuide({ orquestradorRoot, server }) {
  const seqRoot = path.resolve(orquestradorRoot, '../o-girador-sequenciador');
  const guideIndexPath = path.join(seqRoot, 'src/data/guide/index.ts');
  const panoramaPath = path.join(seqRoot, 'src/data/guide/pole0Panorama.ts');
  const publicDir = path.join(seqRoot, 'public');
  const outputPath = path.resolve(
    orquestradorRoot,
    'src/data/ecosystem/guides/generated/sequenciadorAppGuide.json'
  );

  if (!fs.existsSync(guideIndexPath)) {
    throw new Error(`Référentiel guide Sequenciador introuvable : ${guideIndexPath}`);
  }

  const guideMod = await server.ssrLoadModule(guideIndexPath);
  const panoramaMod = await server.ssrLoadModule(panoramaPath);
  const allPoles = guideMod.GUIDE_POLES || [];
  const pole0 = allPoles.find((p) => p.id === 'panorama');
  const actionPoles = allPoles.filter((p) => p.id !== 'panorama');

  if (actionPoles.length !== 5) {
    throw new Error(`Attendu 5 pôles d'action Sequenciador, reçu ${actionPoles.length}`);
  }

  const poles = actionPoles.map((pole) => ({
    id: pole.id,
    num: pole.num,
    title: { fr: pole.titleFr, pt: pole.titlePt },
    subtitle: { fr: pole.subtitleFr, pt: pole.subtitlePt },
    cards: (pole.cards || []).map((card) => normalizeSequenciadorCard(card, publicDir)),
  }));

  const cardCount = poles.reduce((sum, pole) => sum + pole.cards.length, 0);
  if (cardCount !== 27) {
    throw new Error(`Attendu 27 fiches Sequenciador, reçu ${cardCount}`);
  }

  const tracks = (panoramaMod.PANORAMA_TRACKS || []).map((track, idx) => ({
    id: idx === 0 ? 'practice' : 'studio',
    badge: { fr: track.badgeFr, pt: track.badgePt },
    title: { fr: track.titleFr, pt: track.titlePt },
    points: { fr: [...(track.pointsFr || [])], pt: [...(track.pointsPt || [])] },
  }));

  const panorama = {
    id: 'panorama',
    num: pole0?.num || '00',
    title: { fr: pole0?.titleFr || 'Panorama Général', pt: pole0?.titlePt || 'Panorama Geral' },
    subtitle: { fr: pole0?.subtitleFr || '', pt: pole0?.subtitlePt || '' },
    pillars: CANONICAL_PILLARS,
    tracks,
  };

  const payload = normalizeRule0Deep({ panorama, poles }, SKIP_RULE0_KEYS);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  return {
    poleCount: poles.length,
    cardCount,
    verifiedMediaCount: cardCount * 2,
    outputRel: path.relative(orquestradorRoot, outputPath),
  };
}
