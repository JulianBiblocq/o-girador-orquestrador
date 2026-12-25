import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ECOSYSTEM_BRIDGES_BY_ANCHOR } from '../index.js';
import { getEcosystemUrl } from '../../../constants/ecosystemUrls.js';
import {
  AFINADOR_GUIDE,
  AFINADOR_MEDIA_BASE_URL,
  buildAfinadorGuideMedia,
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

describe('Guide Afinador synchronisé — 5 pôles, 16 fiches, 16 médias HD Mode Clair & 4 ponts', () => {
  it('valide le Panorama (4 piliers, 2 parcours), les 5 pôles / 16 fiches af-01..af-16 et leurs médias distants', () => {
    assert.strictEqual(getAppGuideBySlug('afinador'), AFINADOR_GUIDE);
    assert.strictEqual(AFINADOR_GUIDE.hasSvgShowcase, true);
    assert.strictEqual(AFINADOR_GUIDE.theme, 'light');
    assert.strictEqual(getEcosystemUrl(AFINADOR_GUIDE.ctaUrlKey), 'https://afinador.o-girador.com');
    assert.strictEqual(getReadyPlatforms(AFINADOR_GUIDE).length, 1);

    const { panorama } = AFINADOR_GUIDE;
    assert.ok(panorama, 'Panorama Afinador manquant');
    assertBilingualClean(panorama.title, 'panorama.title');
    assertBilingualClean(panorama.subtitle, 'panorama.subtitle');
    assertBilingualClean(panorama.promise, 'panorama.promise');
    assert.strictEqual(panorama.pillars.length, 4);
    assert.deepStrictEqual(
      panorama.pillars.map((p) => p.icon),
      ['layers', 'disc', 'gauge', 'book']
    );
    assert.strictEqual(panorama.tracks.length, 2);

    const poles = AFINADOR_GUIDE.platforms[0].poles;
    assert.strictEqual(poles.length, 5);
    assert.deepStrictEqual(
      poles.map((pole) => pole.cards.length),
      [3, 3, 3, 3, 4]
    );

    const allCards = poles.flatMap((pole) => pole.cards);
    assert.strictEqual(allCards.length, 16);
    assert.deepStrictEqual(
      allCards.map((c) => c.id),
      Array.from({ length: 16 }, (_, idx) => `af-${String(idx + 1).padStart(2, '0')}`)
    );

    const expectedVideoIds = new Set(['af-01', 'af-04', 'af-07', 'af-10']);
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
          `${AFINADOR_MEDIA_BASE_URL}/${card.id}-light${expectedExt}`
        );
        assert.strictEqual(card.media.urlDark, undefined);
        assertBilingualClean(card.media.alt, `${card.id}.media.alt`);
        assert.strictEqual(resolveMediaUrl(card.media, 'light'), card.media.urlLight);
      }
    }
  });

  it('préserve les 4 diagramId SVG, les 4 ancres de ponts, le Niveau 2 SEO et purge les pôles manuels', () => {
    const allCards = AFINADOR_GUIDE.platforms[0].poles.flatMap((pole) => pole.cards);
    const byId = new Map(allCards.map((c) => [c.id, c]));

    assert.strictEqual(byId.get('af-05')?.diagramId, 'star_tension_pattern');
    assert.strictEqual(byId.get('af-06')?.diagramId, 'alfaia_rope_crossing');
    assert.strictEqual(byId.get('af-11')?.diagramId, 'zabumba_mallets_compare');
    assert.strictEqual(byId.get('af-12')?.diagramId, 'bell_filing_lip');

    const pole5 = AFINADOR_GUIDE.platforms[0].poles[4];
    const bridgeAnchors = pole5.cards.map((card) => card.bridgeId);
    assert.deepStrictEqual(bridgeAnchors, [
      'pont-organizador-afinador',
      'pont-afinador-sequenciador',
      'pont-afinador-cantador',
      'pont-orquestrador-sso-axe',
    ]);
    for (const anchor of bridgeAnchors) {
      assert.ok(ECOSYSTEM_BRIDGES_BY_ANCHOR[anchor], `Ancre absente du registre : ${anchor}`);
    }

    assert.strictEqual(AFINADOR_GUIDE.deepReferenceGroups.length, 2);
    const deepCount = AFINADOR_GUIDE.deepReferenceGroups.reduce((acc, g) => acc + g.articles.length, 0);
    assert.strictEqual(deepCount, 16);

    const legacyFiles = [
      'afinadorPole0Panorama.js',
      'afinadorPole1.js',
      'afinadorPole2.js',
      'afinadorPole3.js',
      'afinadorPole4.js',
    ];
    for (const filename of legacyFiles) {
      const full = path.resolve('src/data/ecosystem/guides/afinador', filename);
      assert.strictEqual(fs.existsSync(full), false, `Ancien fichier manuel non purgé : ${filename}`);
    }

    const sampleMedia = buildAfinadorGuideMedia('af-04', 'video', 'Jauge FR', 'Mostrador PT');
    assert.strictEqual(sampleMedia.urlLight, `${AFINADOR_MEDIA_BASE_URL}/af-04-light.webm`);
    assert.strictEqual(sampleMedia.preferredTheme, 'light');
  });
});
