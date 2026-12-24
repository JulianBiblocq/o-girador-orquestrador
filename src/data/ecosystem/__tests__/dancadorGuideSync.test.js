import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ECOSYSTEM_BRIDGES_BY_ANCHOR } from '../index.js';
import { getEcosystemUrl } from '../../../constants/ecosystemUrls.js';
import {
  DANCADOR_GUIDE,
  DANCADOR_MEDIA_BASE_URL,
  buildDancadorGuideMedia,
  getAppGuideBySlug,
  getReadyPlatforms,
  resolveMediaUrl,
} from '../guides/index.js';

const RULE0_FORBIDDEN_RE =
  /(?:(?:Organizad|S[e\u00e9]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[c\u00e7]ad|Afinad|Girad)[\x27\u2019`][Oo]r|\bS\u00e9quenciador\b|\bOrchestrador\b|\bBateria\b|\bIA\b)/u;
const OBSOLETE_SYMBOLS_RE = /\b(?:StudentPreview|BeatTrackerBar|SplitScreenView)\b/;

function assertBilingualClean(field, label) {
  assert.strictEqual(typeof field?.fr, 'string', `${label}.fr manquant`);
  assert.strictEqual(typeof field?.pt, 'string', `${label}.pt manquant`);
  assert.ok(field.fr.trim().length > 0, `${label}.fr vide`);
  assert.ok(field.pt.trim().length > 0, `${label}.pt vide`);
  assert.doesNotMatch(field.fr, RULE0_FORBIDDEN_RE, `Infraction Règle 0 dans ${label}.fr`);
  assert.doesNotMatch(field.pt, RULE0_FORBIDDEN_RE, `Infraction Règle 0 dans ${label}.pt`);
}

describe('Guide Dançador synchronisé — 5 pôles, 16 fiches, 16 médias HD Mode Clair & 3 ponts', () => {
  it('valide le Panorama (4 piliers, 2 parcours), les 5 pôles / 16 fiches da-01..da-16 et 0 symbole obsolète', () => {
    assert.strictEqual(getAppGuideBySlug('dancador'), DANCADOR_GUIDE);
    assert.strictEqual(DANCADOR_GUIDE.hasSvgShowcase, true);
    assert.strictEqual(getEcosystemUrl(DANCADOR_GUIDE.ctaUrlKey), 'https://dancador.o-girador.com');
    assert.strictEqual(getReadyPlatforms(DANCADOR_GUIDE).length, 1);

    const { panorama } = DANCADOR_GUIDE;
    assert.ok(panorama, 'Panorama Dançador manquant');
    assertBilingualClean(panorama.title, 'panorama.title');
    assertBilingualClean(panorama.subtitle, 'panorama.subtitle');
    assertBilingualClean(panorama.promise, 'panorama.promise');
    assert.strictEqual(panorama.pillars.length, 4);
    assert.deepStrictEqual(
      panorama.pillars.map((p) => p.icon),
      ['layers', 'grid', 'video', 'users']
    );
    assert.strictEqual(panorama.tracks.length, 2);

    const poles = DANCADOR_GUIDE.platforms[0].poles;
    assert.strictEqual(poles.length, 5);
    assert.deepStrictEqual(
      poles.map((pole) => pole.cards.length),
      [4, 3, 2, 4, 3]
    );

    const allCards = poles.flatMap((pole) => pole.cards);
    assert.strictEqual(allCards.length, 16);
    assert.deepStrictEqual(
      allCards.map((c) => c.id),
      Array.from({ length: 16 }, (_, idx) => `da-${String(idx + 1).padStart(2, '0')}`)
    );

    const serializedGuide = JSON.stringify(DANCADOR_GUIDE);
    assert.doesNotMatch(
      serializedGuide,
      OBSOLETE_SYMBOLS_RE,
      'Mention obsolète StudentPreview / BeatTrackerBar / SplitScreenView détectée dans DANCADOR_GUIDE'
    );

    const expectedVideoIds = new Set(['da-01', 'da-04', 'da-10', 'da-11']);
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
          assertBilingualClean({ fr: stepFr, pt: card.steps.pt[idx] }, `${card.id}.steps[${idx}]`);
        });

        const expectedKind = expectedVideoIds.has(card.id) ? 'video' : 'image';
        const expectedExt = expectedKind === 'video' ? '.webm' : '.webp';
        assert.ok(card.media, `Média manquant sur ${card.id}`);
        assert.strictEqual(card.media.kind, expectedKind);
        assert.strictEqual(card.media.preferredTheme, 'light');
        assert.strictEqual(
          card.media.urlLight,
          `${DANCADOR_MEDIA_BASE_URL}/${card.id}-light${expectedExt}`
        );
        assert.strictEqual(card.media.urlDark, undefined);
        assertBilingualClean(card.media.alt, `${card.id}.media.alt`);
        assert.strictEqual(resolveMediaUrl(card.media, 'light'), card.media.urlLight);
      }
    }
  });

  it('aligne les 3 ponts du Pôle 5 sur ECOSYSTEM_BRIDGES_BY_ANCHOR, préserve le SVG/Niveau 2 et purge les pôles manuels', () => {
    const pole5 = DANCADOR_GUIDE.platforms[0].poles[4];
    assert.strictEqual(pole5.id, 'pole-5');

    const bridgeAnchors = pole5.cards.map((card) => card.bridgeId);
    assert.deepStrictEqual(bridgeAnchors, [
      'pont-sequenciador-dancador',
      'pont-dancador-organizador',
      'pont-orquestrador-sso-axe',
    ]);
    for (const anchor of bridgeAnchors) {
      assert.ok(ECOSYSTEM_BRIDGES_BY_ANCHOR[anchor], `Ancre absente du registre : ${anchor}`);
    }

    const card06 = DANCADOR_GUIDE.platforms[0].poles[1].cards.find((c) => c.id === 'da-06');
    assert.strictEqual(card06?.diagramId, 'dancador-stage-orientation');
    assert.strictEqual(DANCADOR_GUIDE.deepReferenceGroups.length, 1);

    const legacyFiles = [
      'dancadorPole0Panorama.js',
      'dancadorPole1.js',
      'dancadorPole2.js',
      'dancadorPole3.js',
      'dancadorPole4.js',
    ];
    for (const filename of legacyFiles) {
      const full = path.resolve('src/data/ecosystem/guides/dancador', filename);
      assert.strictEqual(fs.existsSync(full), false, `Ancien fichier manuel non purgé : ${filename}`);
    }

    const sampleMedia = buildDancadorGuideMedia('da-01', 'video', 'Table FR', 'Mesa PT');
    assert.strictEqual(sampleMedia.urlLight, `${DANCADOR_MEDIA_BASE_URL}/da-01-light.webm`);
    assert.strictEqual(sampleMedia.preferredTheme, 'light');
  });
});
