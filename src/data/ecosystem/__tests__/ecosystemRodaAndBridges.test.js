import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ECOSYSTEM_APP_SLUGS } from '../../../utils/routeMatcher.js';
import {
  ECOSYSTEM_NODES,
  ECOSYSTEM_NODES_BY_SLUG,
  ECOSYSTEM_BRIDGES,
  ECOSYSTEM_FIL_ROUGE_STEPS,
  getBridgesForApp,
} from '../index.js';
import {
  computeRodaGeometry,
  sampleQuadraticBezier,
} from '../../../components/ecosystem-roda/rodaGeometry.js';
import {
  computeRodaHighlightState,
  resolveRodaInteraction,
} from '../../../components/ecosystem-roda/rodaInteraction.js';

const RULE0_FORBIDDEN_RE =
  /(?:(?:Organizad|S[e\u00e9]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[c\u00e7]ad|Afinad|Girad)[\x27\u2019`][Oo]r|\bS\u00e9quenciador\b|\bOrchestrador\b|\bBateria\b|\bIA\b)/u;

function assertCleanBilingualText(obj, label) {
  assert.equal(typeof obj?.fr, 'string', `${label}.fr manquant`);
  assert.equal(typeof obj?.pt, 'string', `${label}.pt manquant`);
  assert.ok(obj.fr.trim().length > 0, `${label}.fr vide`);
  assert.ok(obj.pt.trim().length > 0, `${label}.pt vide`);
  assert.equal(RULE0_FORBIDDEN_RE.test(obj.fr), false, `Infraction Règle 0 dans ${label}.fr`);
  assert.equal(RULE0_FORBIDDEN_RE.test(obj.pt), false, `Infraction Règle 0 dans ${label}.pt`);
}

describe('SSOT Écosystème O Girador — Intégrité référentielle & parité FR | PT-BR', () => {
  it('couvre exactement les 6 slugs canoniques plus le moyeu central orquestrador', () => {
    const nodeSlugs = ECOSYSTEM_NODES.map((node) => node.slug).sort();
    const expectedSlugs = [...ECOSYSTEM_APP_SLUGS, 'orquestrador'].sort();
    assert.deepEqual(nodeSlugs, expectedSlugs);

    for (const node of ECOSYSTEM_NODES) {
      assert.equal(node.logoPath, `/logos/${node.slug}.png`);
      assertCleanBilingualText(node.roleTag, `node.${node.slug}.roleTag`);
    }
  });

  it('valide les 10 ponts, leurs ancres uniques pont-*, leurs couches et leur parité bilingue', () => {
    assert.equal(ECOSYSTEM_BRIDGES.length, 10);
    const anchors = new Set();
    const layers = { ring: 0, satellite: 0, chord: 0, hub: 0 };

    for (const bridge of ECOSYSTEM_BRIDGES) {
      assert.ok(ECOSYSTEM_NODES_BY_SLUG[bridge.from], `from invalide : ${bridge.from}`);
      assert.ok(ECOSYSTEM_NODES_BY_SLUG[bridge.to], `to invalide : ${bridge.to}`);
      assert.ok(bridge.anchorId.startsWith('pont-'), `ancre invalide : ${bridge.anchorId}`);
      assert.equal(anchors.has(bridge.anchorId), false, `ancre dupliquée : ${bridge.anchorId}`);
      anchors.add(bridge.anchorId);
      assert.ok(bridge.direction === 'one-way' || bridge.direction === 'two-way');
      assert.ok(bridge.layer in layers);
      layers[bridge.layer]++;

      assertCleanBilingualText(bridge.shortLabel, `${bridge.id}.shortLabel`);
      assertCleanBilingualText(bridge.summary, `${bridge.id}.summary`);
      assert.ok(Array.isArray(bridge.payloadItems.fr) && bridge.payloadItems.fr.length >= 2);
      assert.equal(bridge.payloadItems.fr.length, bridge.payloadItems.pt.length);
      bridge.payloadItems.fr.forEach((txt, idx) => {
        assertCleanBilingualText({ fr: txt, pt: bridge.payloadItems.pt[idx] }, `${bridge.id}.payload[${idx}]`);
      });
    }

    assert.deepEqual(layers, { ring: 5, satellite: 1, chord: 3, hub: 1 });
    assert.equal(ECOSYSTEM_FIL_ROUGE_STEPS.length, 6);
    for (const step of ECOSYSTEM_FIL_ROUGE_STEPS) {
      assert.ok(ECOSYSTEM_NODES_BY_SLUG[step.slug]);
      assertCleanBilingualText(step.title, `filRouge.${step.step}.title`);
      assertCleanBilingualText(step.description, `filRouge.${step.step}.description`);
    }
  });
});

describe('rodaGeometry — Coordonnées finies, dégagement médaillons & contournement du centre', () => {
  it('produit des coordonnées finies sans superposition entre les 7 médaillons', () => {
    const { viewBox, nodePositions, businessCurves, hubRays } = computeRodaGeometry();
    const list = Object.values(nodePositions);
    assert.equal(list.length, 7);
    assert.equal(businessCurves.length, 9);
    assert.equal(hubRays.length, 6);

    for (const pos of list) {
      assert.ok(Number.isFinite(pos.x) && Number.isFinite(pos.y) && Number.isFinite(pos.r));
      assert.ok(pos.x - pos.r > 0 && pos.x + pos.r < viewBox.width);
      assert.ok(pos.y - pos.r > 0 && pos.y + pos.r < viewBox.height);
    }

    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const dist = Math.hypot(list[i].x - list[j].x, list[i].y - list[j].y);
        assert.ok(
          dist > list[i].r + list[j].r + 20,
          `Chevauchement entre ${list[i].slug} et ${list[j].slug} (${dist.toFixed(1)}px)`
        );
      }
    }
  });

  it('fait contourner le moyeu central (cx, cy) par les 3 cordes internes sans le couper', () => {
    const { viewBox, radii, nodePositions, businessCurves } = computeRodaGeometry();
    const chords = businessCurves.filter((curve) => curve.layer === 'chord');
    assert.equal(chords.length, 3);

    for (const chord of chords) {
      const samples = sampleQuadraticBezier(chord.start, chord.ctrl, chord.end, 32);
      const minDistToHub = Math.min(
        ...samples.map((pt) => Math.hypot(pt.x - viewBox.cx, pt.y - viewBox.cy))
      );
      assert.ok(
        minDistToHub > radii.hubNode + 30,
        `Corde ${chord.id} trop proche du centre (${minDistToHub.toFixed(1)}px)`
      );
      const fromPos = nodePositions[chord.from];
      const startDist = Math.hypot(chord.start.x - fromPos.x, chord.start.y - fromPos.y);
      assert.ok(Math.abs(startDist - (fromPos.r + radii.arrowGap)) < 1);
    }
  });
});

describe('Piste 1 & Piste A — Sélection tactile 2-temps, navigation souris et surbrillance', () => {
  it('distingue clic souris immédiat et double appui tactile/clavier', () => {
    const bridgeParams = { kind: 'bridge', id: 'afinador-sequenciador', anchorId: 'pont-afinador-sequenciador' };
    const mouseBridge = resolveRodaInteraction({ ...bridgeParams, pointerType: 'mouse', selectedItem: null });
    assert.equal(mouseBridge.action, 'navigate');
    assert.equal(mouseBridge.targetPath, '/ecosysteme#pont-afinador-sequenciador');

    const tap1 = resolveRodaInteraction({ ...bridgeParams, pointerType: 'touch', selectedItem: null });
    assert.equal(tap1.action, 'select');
    assert.equal(tap1.targetPath, null);

    const tap2 = resolveRodaInteraction({ ...bridgeParams, pointerType: 'touch', selectedItem: tap1.nextSelected });
    assert.equal(tap2.action, 'navigate');
    assert.equal(tap2.targetPath, '/ecosysteme#pont-afinador-sequenciador');

    const kbNode1 = resolveRodaInteraction({ kind: 'node', id: 'cantador', pointerType: 'keyboard', selectedItem: tap1.nextSelected });
    assert.equal(kbNode1.action, 'select');
    const kbNode2 = resolveRodaInteraction({ kind: 'node', id: 'cantador', pointerType: 'keyboard', selectedItem: kbNode1.nextSelected });
    assert.equal(kbNode2.action, 'navigate');
    assert.equal(kbNode2.targetPath, '/applications/cantador');
  });

  it('allume les rayons centraux au focus sur Orquestrador et filtre correctement par app', () => {
    const hubState = computeRodaHighlightState({ kind: 'node', id: 'orquestrador' });
    assert.equal(hubState.hubRaysHighlighted, true);
    assert.equal(hubState.activeNodeSlugs.size, 7);

    const bridgeState = computeRodaHighlightState({ kind: 'bridge', id: 'afinador-cantador' });
    assert.equal(bridgeState.hubRaysHighlighted, false);
    assert.deepEqual([...bridgeState.activeNodeSlugs].sort(), ['afinador', 'cantador']);

    assert.ok(getBridgesForApp('afinador').length >= 4);
  });
});
