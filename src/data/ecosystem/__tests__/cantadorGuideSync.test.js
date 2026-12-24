import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ECOSYSTEM_BRIDGES_BY_ANCHOR } from '../index.js';
import {
  CANTADOR_GUIDE,
  CANTADOR_MEDIA_BASE_URL,
  buildCantadorGuideMedia,
  getAppGuideBySlug,
  getReadyPlatforms,
  resolveMediaUrl,
} from '../guides/index.js';

const RULE0_FORBIDDEN_RE =
  /(?:(?:Organizad|S[e\u00e9]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[c\u00e7]ad|Afinad|Girad)[\x27\u2019`][Oo]r|\bS\u00e9quenciador\b|\bOrchestrador\b|\bBateria\b|\bIA\b)/u;

function assertBilingualClean(field, label) {
  assert.strictEqual(typeof field?.fr, 'string', `${label}.fr manquant`);
  assert.strictEqual(typeof field?.pt, 'string', `${label}.pt manquant`);
  assert.ok(field.fr.trim().length > 0, `${label}.fr vide`);
  assert.ok(field.pt.trim().length > 0, `${label}.pt vide`);
  assert.doesNotMatch(field.fr, RULE0_FORBIDDEN_RE, `Infraction Règle 0 dans ${label}.fr`);
  assert.doesNotMatch(field.pt, RULE0_FORBIDDEN_RE, `Infraction Règle 0 dans ${label}.pt`);
}

describe('Guide Cantador synchronisé — 5 pôles, 16 fiches, 16 médias HD Option A & 4 ponts', () => {
  it('valide le Panorama (4 piliers, 2 parcours) et les 5 pôles / 16 fiches ca-01..ca-16', () => {
    assert.strictEqual(getAppGuideBySlug('cantador'), CANTADOR_GUIDE);
    assert.strictEqual(CANTADOR_GUIDE.hasSvgShowcase, true);
    assert.strictEqual(getReadyPlatforms(CANTADOR_GUIDE).length, 1);

    const { panorama } = CANTADOR_GUIDE;
    assert.ok(panorama, 'Panorama Cantador manquant');
    assertBilingualClean(panorama.title, 'panorama.title');
    assertBilingualClean(panorama.subtitle, 'panorama.subtitle');
    assertBilingualClean(panorama.promise, 'panorama.promise');
    assert.strictEqual(panorama.pillars.length, 4);
    assert.deepStrictEqual(
      panorama.pillars.map((p) => p.icon),
      ['layers', 'mic', 'music', 'cloud']
    );
    assert.strictEqual(panorama.tracks.length, 2);

    const poles = CANTADOR_GUIDE.platforms[0].poles;
    assert.strictEqual(poles.length, 5);
    assert.deepStrictEqual(
      poles.map((pole) => pole.cards.length),
      [3, 3, 3, 3, 4]
    );

    const allCards = poles.flatMap((pole) => pole.cards);
    assert.strictEqual(allCards.length, 16);
    assert.deepStrictEqual(
      allCards.map((c) => c.id),
      Array.from({ length: 16 }, (_, idx) => `ca-${String(idx + 1).padStart(2, '0')}`)
    );

    const expectedVideoIds = new Set(['ca-02', 'ca-03', 'ca-04', 'ca-08', 'ca-09']);
    for (const pole of poles) {
      assertBilingualClean(pole.title, `${pole.id}.title`);
      assertBilingualClean(pole.subtitle, `${pole.id}.subtitle`);
      for (const card of pole.cards) {
        assertBilingualClean(card.title, `${card.id}.title`);
        assertBilingualClean(card.goal, `${card.id}.goal`);
        assertBilingualClean(card.context, `${card.id}.context`);
        assertBilingualClean(card.tip, `${card.id}.tip`);
        assert.ok(Array.isArray(card.steps.fr) && card.steps.fr.length >= 3);
        assert.strictEqual(card.steps.fr.length, card.steps.pt.length);
        card.steps.fr.forEach((stepFr, idx) => {
          assertBilingualClean(
            { fr: stepFr, pt: card.steps.pt[idx] },
            `${card.id}.steps[${idx}]`
          );
        });

        const expectedKind = expectedVideoIds.has(card.id) ? 'video' : 'image';
        const expectedExt = expectedKind === 'video' ? '.webm' : '.webp';
        assert.ok(card.media, `Média manquant sur ${card.id}`);
        assert.strictEqual(card.media.kind, expectedKind);
        assert.strictEqual(
          card.media.urlLight,
          `${CANTADOR_MEDIA_BASE_URL}/${card.id}-light${expectedExt}`
        );
        assert.strictEqual(
          card.media.urlDark,
          `${CANTADOR_MEDIA_BASE_URL}/${card.id}-dark${expectedExt}`
        );
        assertBilingualClean(card.media.alt, `${card.id}.media.alt`);
        assert.strictEqual(resolveMediaUrl(card.media, 'light'), card.media.urlLight);
        assert.strictEqual(resolveMediaUrl(card.media, 'dark'), card.media.urlDark);
      }
    }
  });

  it('aligne les 4 ponts du Pôle 5 sur ECOSYSTEM_BRIDGES_BY_ANCHOR et préserve le Niveau 2', () => {
    const pole5 = CANTADOR_GUIDE.platforms[0].poles[4];
    assert.strictEqual(pole5.id, 'pole-5');

    const bridgeAnchors = pole5.cards.map((card) => card.bridgeId);
    assert.deepStrictEqual(bridgeAnchors, [
      'pont-organizador-cantador',
      'pont-afinador-cantador',
      'pont-cantador-sequenciador',
      'pont-orquestrador-sso-axe',
    ]);
    for (const anchor of bridgeAnchors) {
      assert.ok(ECOSYSTEM_BRIDGES_BY_ANCHOR[anchor], `Ancre absente du registre : ${anchor}`);
    }

    assert.strictEqual(CANTADOR_GUIDE.deepReferenceGroups.length, 2);
    const sampleMedia = buildCantadorGuideMedia('ca-02', 'video', 'Cabine FR', 'Cabine PT');
    assert.strictEqual(sampleMedia.urlLight, `${CANTADOR_MEDIA_BASE_URL}/ca-02-light.webm`);
    assert.strictEqual(sampleMedia.urlDark, `${CANTADOR_MEDIA_BASE_URL}/ca-02-dark.webm`);
  });
});
