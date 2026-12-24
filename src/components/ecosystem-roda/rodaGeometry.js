/**
 * Moteur géométrique pur de la Roda interactive O Girador (coordonnées SVG finies,
 * ancrage précis sur la périphérie des médaillons et contournement du moyeu central).
 */

import { ECOSYSTEM_NODES, ECOSYSTEM_BRIDGES } from '../../data/ecosystem/index.js';

export const RODA_VIEWBOX = Object.freeze({
  width: 920,
  height: 820,
  cx: 480,
  cy: 425,
});

export const RODA_RADII = Object.freeze({
  ring: 265,
  satelliteDistance: 175,
  hubNode: 62,
  ringNode: 52,
  satelliteNode: 44,
  arrowGap: 9,
});

function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

function roundCoord(value) {
  return Math.round(value * 100) / 100;
}

function normalizeVector(dx, dy) {
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return { x: 0, y: -1 };
  return { x: dx / len, y: dy / len };
}

/** Calcule les coordonnées `(x, y, r)` de chacun des 7 médaillons de la Roda. */
export function computeRodaNodePositions(nodes = ECOSYSTEM_NODES) {
  const positions = {};

  for (const node of nodes) {
    const pos = node.rodaPosition;
    if (pos.kind === 'hub') {
      positions[node.slug] = {
        slug: node.slug,
        kind: 'hub',
        x: RODA_VIEWBOX.cx,
        y: RODA_VIEWBOX.cy,
        r: RODA_RADII.hubNode,
      };
    } else if (pos.kind === 'ring') {
      const rad = degToRad(pos.angleDeg);
      positions[node.slug] = {
        slug: node.slug,
        kind: 'ring',
        x: roundCoord(RODA_VIEWBOX.cx + RODA_RADII.ring * Math.cos(rad)),
        y: roundCoord(RODA_VIEWBOX.cy + RODA_RADII.ring * Math.sin(rad)),
        r: RODA_RADII.ringNode,
      };
    }
  }

  for (const node of nodes) {
    const pos = node.rodaPosition;
    if (pos.kind !== 'satellite') continue;
    const parent = positions[pos.parentSlug] || { x: RODA_VIEWBOX.cx, y: RODA_VIEWBOX.cy };
    const rad = degToRad(pos.angleDeg);
    positions[node.slug] = {
      slug: node.slug,
      kind: 'satellite',
      x: roundCoord(parent.x + RODA_RADII.satelliteDistance * Math.cos(rad)),
      y: roundCoord(parent.y + RODA_RADII.satelliteDistance * Math.sin(rad)),
      r: RODA_RADII.satelliteNode,
    };
  }

  return positions;
}

/** Échantillonne une courbe de Bézier quadratique pour mesures de dégagement. */
export function sampleQuadraticBezier(start, ctrl, end, steps = 24) {
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    points.push({
      x: inv * inv * start.x + 2 * inv * t * ctrl.x + t * t * end.x,
      y: inv * inv * start.y + 2 * inv * t * ctrl.y + t * t * end.y,
    });
  }
  return points;
}

function buildQuadraticCurve(fromPos, toPos, ctrl, gap = RODA_RADII.arrowGap) {
  const startDir = normalizeVector(ctrl.x - fromPos.x, ctrl.y - fromPos.y);
  const endDir = normalizeVector(ctrl.x - toPos.x, ctrl.y - toPos.y);

  const start = {
    x: roundCoord(fromPos.x + startDir.x * (fromPos.r + gap)),
    y: roundCoord(fromPos.y + startDir.y * (fromPos.r + gap)),
  };
  const end = {
    x: roundCoord(toPos.x + endDir.x * (toPos.r + gap)),
    y: roundCoord(toPos.y + endDir.y * (toPos.r + gap)),
  };
  const labelPoint = {
    x: roundCoord(0.25 * start.x + 0.5 * ctrl.x + 0.25 * end.x),
    y: roundCoord(0.25 * start.y + 0.5 * ctrl.y + 0.25 * end.y),
  };
  const pathD = `M ${start.x} ${start.y} Q ${roundCoord(ctrl.x)} ${roundCoord(ctrl.y)} ${end.x} ${end.y}`;

  return { start, ctrl: { x: roundCoord(ctrl.x), y: roundCoord(ctrl.y) }, end, labelPoint, pathD };
}

/** Calcule le tracé SVG (arcs extérieurs, lien satellite ou cordes contournant le centre). */
export function computeBridgeCurve(bridge, positions) {
  const fromPos = positions[bridge.from];
  const toPos = positions[bridge.to];
  if (!fromPos || !toPos) return null;

  const midX = (fromPos.x + toPos.x) / 2;
  const midY = (fromPos.y + toPos.y) / 2;
  let ctrl = { x: midX, y: midY };

  if (bridge.layer === 'ring') {
    const out = normalizeVector(midX - RODA_VIEWBOX.cx, midY - RODA_VIEWBOX.cy);
    ctrl = { x: midX + out.x * 58, y: midY + out.y * 58 };
  } else if (bridge.layer === 'chord') {
    const out = normalizeVector(midX - RODA_VIEWBOX.cx, midY - RODA_VIEWBOX.cy);
    ctrl = { x: midX + out.x * 136, y: midY + out.y * 136 };
  } else if (bridge.layer === 'satellite') {
    const dir = normalizeVector(toPos.x - fromPos.x, toPos.y - fromPos.y);
    ctrl = { x: midX - dir.y * 26, y: midY + dir.x * 26 };
  }

  return {
    id: bridge.id,
    anchorId: bridge.anchorId,
    layer: bridge.layer,
    direction: bridge.direction,
    from: bridge.from,
    to: bridge.to,
    ...buildQuadraticCurve(fromPos, toPos, ctrl),
  };
}

/** Calcule les 6 rayons centraux partant d'Orquestrador vers les applications satellites. */
export function computeHubRayGeometries(hubBridge, positions) {
  if (!hubBridge || !positions.orquestrador) return [];
  const hubPos = positions.orquestrador;
  const targets = hubBridge.connectedSlugs || [];

  return targets
    .filter((slug) => Boolean(positions[slug]))
    .map((targetSlug) => {
      const targetPos = positions[targetSlug];
      const mid = { x: (hubPos.x + targetPos.x) / 2, y: (hubPos.y + targetPos.y) / 2 };
      return {
        key: `${hubBridge.id}-${targetSlug}`,
        bridgeId: hubBridge.id,
        anchorId: hubBridge.anchorId,
        targetSlug,
        ...buildQuadraticCurve(hubPos, targetPos, mid, RODA_RADII.arrowGap + 1),
      };
    });
}

/** Construit la géométrie complète de la Roda en une passe déterministe. */
export function computeRodaGeometry(nodes = ECOSYSTEM_NODES, bridges = ECOSYSTEM_BRIDGES) {
  const nodePositions = computeRodaNodePositions(nodes);
  const businessCurves = bridges
    .filter((bridge) => bridge.layer !== 'hub')
    .map((bridge) => computeBridgeCurve(bridge, nodePositions))
    .filter(Boolean);
  const hubBridge = bridges.find((bridge) => bridge.layer === 'hub') || null;
  const hubRays = computeHubRayGeometries(hubBridge, nodePositions);

  return {
    viewBox: RODA_VIEWBOX,
    radii: RODA_RADII,
    nodePositions,
    businessCurves,
    hubBridge,
    hubRays,
  };
}
