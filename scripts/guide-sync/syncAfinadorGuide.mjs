/**
 * Extracteur du Guide Interactif d'Afinador (Panorama + 5 pôles / 16 fiches `af-01`..`af-16`)
 * depuis `o-girador-afinador` (lecture seule).
 * Vérifie physiquement sur disque les 32 médias HD (`16 -light` + `16 -dark`) et génère
 * `src/data/ecosystem/guides/generated/afinadorSourceGuide.json` (diffusion distante Mode Clair).
 */

import fs from 'node:fs';
import path from 'node:path';
import { normalizeRule0Deep } from './rule0Normalizer.mjs';
import { AFINADOR_MEDIA_BASE_URL } from '../../src/data/ecosystem/guides/guideSchemaHelpers.js';
import { ECOSYSTEM_BRIDGES_BY_ANCHOR } from '../../src/data/ecosystem/index.js';

const MIN_MEDIA_BYTES = 1024;

const AFINADOR_DIAGRAM_IDS = Object.freeze({
  'af-05': 'star_tension_pattern',
  'af-06': 'alfaia_rope_crossing',
  'af-11': 'zabumba_mallets_compare',
  'af-12': 'bell_filing_lip',
});

const SKIP_RULE0_KEYS = new Set([
  'id',
  'key',
  'slug',
  'url',
  'urlLight',
  'diagramId',
  'targets',
  'bridgeId',
  'bridgeAnchor',
  'sourceBridgeId',
  'orquestradorId',
  'poleId',
  'code',
  'icon',
  'kind',
  'level',
  'preferredTheme',
]);

function assertPhysicalMediaFile(afinadorPublicDir, relUrl, label) {
  if (typeof relUrl !== 'string' || !relUrl.startsWith('/guide/')) {
    throw new Error(`Chemin média relatif Afinador invalide (${label}) : ${relUrl}`);
  }
  const diskPath = path.join(afinadorPublicDir, relUrl.replace(/^\/+/, ''));
  if (!fs.existsSync(diskPath)) {
    throw new Error(`Média HD Afinador manquant sur disque (${label}) : ${diskPath}`);
  }
  const stat = fs.statSync(diskPath);
  if (stat.size <= MIN_MEDIA_BYTES) {
    throw new Error(`Média HD Afinador invalide (${label}, ${stat.size} o <= ${MIN_MEDIA_BYTES} o) : ${diskPath}`);
  }
}

function rewriteToRemoteMediaUrl(relUrl) {
  const filename = String(relUrl || '').replace(/^\/guide\//, '');
  return `${AFINADOR_MEDIA_BASE_URL}/${filename}`;
}

function normalizeAfinadorCard(card, afinadorPublicDir) {
  if (!card?.media) {
    throw new Error(`Objet media manquant sur la fiche Afinador : ${card?.id}`);
  }
  assertPhysicalMediaFile(afinadorPublicDir, card.media.urlLight, `${card.id}:light`);
  assertPhysicalMediaFile(afinadorPublicDir, card.media.urlDark, `${card.id}:dark`);

  const canonicalBridgeAnchor = card.bridgeAlias || card.bridgeId || null;
  if (canonicalBridgeAnchor && !ECOSYSTEM_BRIDGES_BY_ANCHOR[canonicalBridgeAnchor]) {
    throw new Error(
      `Ancre de pont inconnue dans ECOSYSTEM_BRIDGES_BY_ANCHOR (${card.id}) : ${canonicalBridgeAnchor}`
    );
  }

  return {
    id: card.id,
    code: card.code || String(card.id || '').toUpperCase(),
    orquestradorId: card.orquestradorId || null,
    poleId: card.poleId,
    level: card.level === 'musician' ? 'practice' : 'studio',
    shortcut: card.shortcut ? { fr: card.shortcut.fr, pt: card.shortcut.pt } : null,
    title: { fr: card.title.fr, pt: card.title.pt },
    goal: { fr: card.goal.fr, pt: card.goal.pt },
    context: { fr: card.context.fr, pt: card.context.pt },
    steps: { fr: [...card.steps.fr], pt: [...card.steps.pt] },
    tip: { fr: card.tip.fr, pt: card.tip.pt },
    diagramId: AFINADOR_DIAGRAM_IDS[card.id] || null,
    bridgeId: canonicalBridgeAnchor,
    sourceBridgeId: card.bridgeId || null,
    audioSampleUrl: null,
    media: {
      kind: card.media.kind === 'video' ? 'video' : 'image',
      urlLight: rewriteToRemoteMediaUrl(card.media.urlLight),
      preferredTheme: 'light',
      alt: { fr: card.media.alt.fr, pt: card.media.alt.pt },
    },
  };
}

/**
 * Synchronise le Panorama et les 5 pôles / 16 fiches d'Afinador vers
 * `src/data/ecosystem/guides/generated/afinadorSourceGuide.json`.
 */
export async function syncAfinadorGuide({ orquestradorRoot, server }) {
  const afinadorRoot = path.resolve(orquestradorRoot, '../o-girador-afinador');
  const guideIndexPath = path.join(afinadorRoot, 'src/data/guide/index.ts');
  const afinadorPublicDir = path.join(afinadorRoot, 'public');
  const outputPath = path.resolve(
    orquestradorRoot,
    'src/data/ecosystem/guides/generated/afinadorSourceGuide.json'
  );

  if (!fs.existsSync(guideIndexPath)) {
    throw new Error(`Référentiel guide Afinador introuvable : ${guideIndexPath}`);
  }

  const guideMod = await server.ssrLoadModule(guideIndexPath);
  const pole0 = guideMod.POLE_0_PANORAMA;
  const panoramaDef = guideMod.AFINADOR_PANORAMA;
  const actionPoles = (guideMod.AFINADOR_GUIDE_POLES || []).filter((pole) => pole.id !== 'panorama');
  if (actionPoles.length !== 5) {
    throw new Error(`Attendu 5 pôles d'action Afinador, reçu ${actionPoles.length}`);
  }

  const poles = actionPoles.map((pole) => ({
    id: pole.id,
    num: pole.num,
    title: { fr: pole.title.fr, pt: pole.title.pt },
    subtitle: { fr: pole.subtitle.fr, pt: pole.subtitle.pt },
    cards: (pole.cards || []).map((card) => normalizeAfinadorCard(card, afinadorPublicDir)),
  }));

  const cardCount = poles.reduce((sum, pole) => sum + pole.cards.length, 0);
  if (cardCount !== 16) {
    throw new Error(`Attendu 16 fiches Afinador, reçu ${cardCount}`);
  }

  const bridgeCount = poles.flatMap((pole) => pole.cards).filter((card) => Boolean(card.bridgeId)).length;
  const panorama = {
    id: pole0.id,
    num: pole0.num,
    title: { fr: pole0.title.fr, pt: pole0.title.pt },
    subtitle: { fr: pole0.subtitle.fr, pt: pole0.subtitle.pt },
    promise: { fr: panoramaDef.promise.fr, pt: panoramaDef.promise.pt },
    pillars: (panoramaDef.pillars || []).map((pillar) => ({
      id: pillar.id,
      icon: pillar.icon,
      title: { fr: pillar.title.fr, pt: pillar.title.pt },
      description: { fr: pillar.description.fr, pt: pillar.description.pt },
    })),
    tracks: (panoramaDef.tracks || []).map((track) => ({
      id: track.id,
      badge: { fr: track.badge.fr, pt: track.badge.pt },
      title: { fr: track.title.fr, pt: track.title.pt },
      points: { fr: [...track.points.fr], pt: [...track.points.pt] },
    })),
  };

  const payload = normalizeRule0Deep({ panorama, poles }, SKIP_RULE0_KEYS);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  return {
    poleCount: poles.length,
    cardCount,
    verifiedMediaCount: cardCount * 2,
    bridgeCount,
    outputRel: path.relative(orquestradorRoot, outputPath),
  };
}
