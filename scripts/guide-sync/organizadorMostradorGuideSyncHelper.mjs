/**
 * Helper commun de synchronisation des guides Mode Clair mono-variante
 * d'Organizador (`or-01`..`or-16`) et de Mostrador (`mo-01`..`mo-12`).
 * Source en lecture seule : `../o-girador-organizador`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { normalizeRule0Deep } from './rule0Normalizer.mjs';
import { ECOSYSTEM_BRIDGES_BY_ANCHOR } from '../../src/data/ecosystem/index.js';

const MIN_MEDIA_BYTES = 1024;
const SKIP_RULE0_KEYS = new Set([
  'id', 'key', 'slug', 'url', 'urlLight', 'diagramId', 'targets',
  'bridgeId', 'bridgeAlias', 'sourceBridgeId', 'orquestradorId',
  'poleId', 'code', 'icon', 'kind', 'level', 'preferredTheme',
]);

/** Valide la présence physique d'un média Mode Clair unique (0 `-dark`, `> 1024` o). */
function assertLightOnlyPhysicalMedia(publicDir, media, cardId) {
  if (!media || typeof media.urlLight !== 'string') {
    throw new Error(`Objet media / urlLight manquant sur la fiche : ${cardId}`);
  }
  if (media.urlDark !== undefined) {
    throw new Error(`Variante urlDark interdite (Mode Clair uniquement) sur : ${cardId}`);
  }
  const relUrl = media.urlLight;
  if (!relUrl.startsWith('/guide/') || !/-light\.(?:webp|webm)$/i.test(relUrl)) {
    throw new Error(`Chemin média Mode Clair invalide (${cardId}) : ${relUrl}`);
  }
  const diskPath = path.join(publicDir, relUrl.replace(/^\/+/, ''));
  if (!fs.existsSync(diskPath)) {
    throw new Error(`Média HD manquant sur disque (${cardId}) : ${diskPath}`);
  }
  const stat = fs.statSync(diskPath);
  if (stat.size <= MIN_MEDIA_BYTES) {
    throw new Error(`Média HD invalide (${cardId}, ${stat.size} o <= ${MIN_MEDIA_BYTES} o) : ${diskPath}`);
  }
  const darkCandidate = diskPath.replace(/-light\.(webp|webm)$/i, '-dark.$1');
  if (fs.existsSync(darkCandidate)) {
    throw new Error(`Variante -dark interdite présente sur disque (${cardId}) : ${darkCandidate}`);
  }
}

/** Valide `bridgeId` et `bridgeAlias` (si définis) dans le registre canonique. */
function validateBridgeAnchors(card) {
  for (const key of ['bridgeId', 'bridgeAlias']) {
    const anchor = card?.[key];
    if (anchor && !ECOSYSTEM_BRIDGES_BY_ANCHOR[anchor]) {
      throw new Error(`Ancre de pont inconnue (${card.id}.${key}) : ${anchor}`);
    }
  }
}

function normalizeLightCard(card, { publicDir, baseUrl, levelMapper, diagramMap }) {
  assertLightOnlyPhysicalMedia(publicDir, card.media, card.id);
  validateBridgeAnchors(card);
  const filename = String(card.media.urlLight).replace(/^\/guide\//, '');
  const primaryBridge = card.bridgeId || null;
  const secondaryBridge = card.bridgeAlias || null;

  return {
    id: card.id,
    code: card.code || String(card.id || '').toUpperCase(),
    poleId: card.poleId,
    level: levelMapper(card.level),
    shortcut: card.shortcut ? { fr: card.shortcut.fr, pt: card.shortcut.pt } : null,
    title: { fr: card.title.fr, pt: card.title.pt },
    goal: { fr: card.goal.fr, pt: card.goal.pt },
    context: { fr: card.context.fr, pt: card.context.pt },
    steps: { fr: [...card.steps.fr], pt: [...card.steps.pt] },
    tip: { fr: card.tip.fr, pt: card.tip.pt },
    diagramId: diagramMap[card.id] || null,
    bridgeId: primaryBridge,
    bridgeAlias: secondaryBridge,
    audioSampleUrl: null,
    media: {
      kind: card.media.kind === 'video' ? 'video' : 'image',
      urlLight: `${baseUrl}/${filename}`,
      preferredTheme: 'light',
      alt: { fr: card.media.alt.fr, pt: card.media.alt.pt },
    },
  };
}

/** Charge, valide et écrit le JSON synchronisé d'un guide Mode Clair d'`o-girador-organizador`. */
export async function syncLightAppGuide({
  orquestradorRoot,
  server,
  label,
  guideEntryRel,
  outputRel,
  baseUrl,
  expectedPoles,
  expectedCards,
  levelMapper,
  diagramMap = {},
  exportsMap,
}) {
  const sourceRoot = path.resolve(orquestradorRoot, '../o-girador-organizador');
  const guideEntryPath = path.join(sourceRoot, guideEntryRel);
  const publicDir = path.join(sourceRoot, 'public');
  const outputPath = path.resolve(orquestradorRoot, outputRel);

  if (!fs.existsSync(guideEntryPath)) {
    throw new Error(`Référentiel source ${label} introuvable : ${guideEntryPath}`);
  }

  const mod = await server.ssrLoadModule(guideEntryPath);
  const pole0 = mod[exportsMap.pole0];
  const panoramaDef = mod[exportsMap.panorama];
  const actionPoles = (mod[exportsMap.poles] || []).filter((p) => p.id !== 'panorama');
  if (actionPoles.length !== expectedPoles) {
    throw new Error(`Attendu ${expectedPoles} pôles d'action ${label}, reçu ${actionPoles.length}`);
  }

  const poles = actionPoles.map((pole) => ({
    id: pole.id,
    num: pole.num,
    title: { fr: pole.title.fr, pt: pole.title.pt },
    subtitle: { fr: pole.subtitle.fr, pt: pole.subtitle.pt },
    cards: (pole.cards || []).map((card) =>
      normalizeLightCard(card, { publicDir, baseUrl, levelMapper, diagramMap })
    ),
  }));

  const cardCount = poles.reduce((sum, pole) => sum + pole.cards.length, 0);
  if (cardCount !== expectedCards) {
    throw new Error(`Attendu ${expectedCards} fiches ${label}, reçu ${cardCount}`);
  }

  const bridgeCount = poles
    .flatMap((pole) => pole.cards)
    .filter((card) => Boolean(card.bridgeId)).length;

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
    verifiedMediaCount: cardCount,
    bridgeCount,
    outputRel: path.relative(orquestradorRoot, outputPath),
  };
}
