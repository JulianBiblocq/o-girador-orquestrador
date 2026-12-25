import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ECOSYSTEM_BRIDGES_BY_ANCHOR } from '../index.js';
import {
  MOSTRADOR_GUIDE,
  MOSTRADOR_MEDIA_BASE_URL,
  ORGANIZADOR_GUIDE,
  ORGANIZADOR_MEDIA_BASE_URL,
  buildMostradorGuideMedia,
  buildOrganizadorGuideMedia,
  getAppGuideBySlug,
  resolveMediaUrl,
} from '../guides/index.js';

const RULE0_FORBIDDEN_RE =
  /(?:(?:Organizad|S[e\u00e9]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[c\u00e7]ad|Afinad|Girad)[\x27\u2019`][Oo]r|\bS\u00e9quenciador\b|\bOrchestrador\b|\bBateria\b|\bIA\b)/u;

function assertBilingualClean(field, label) {
  assert.strictEqual(typeof field?.fr, 'string', `${label}.fr manquant`);
  assert.strictEqual(typeof field?.pt, 'string', `${label}.pt manquant`);
  assert.ok(field.fr.trim().length > 0 && field.pt.trim().length > 0, `${label} vide`);
  assert.doesNotMatch(field.fr, RULE0_FORBIDDEN_RE, `Règle 0 ${label}.fr`);
  assert.doesNotMatch(field.pt, RULE0_FORBIDDEN_RE, `Règle 0 ${label}.pt`);
}

function validateSyncedBook({ guide, slug, expectedPoles, expectedIds, videoIds, baseUrl }) {
  assert.strictEqual(getAppGuideBySlug(slug), guide);
  assert.strictEqual(guide.isComplete, true);
  assert.strictEqual(guide.hasSvgShowcase, true);
  assertBilingualClean(guide.panorama.promise, `${slug}.panorama.promise`);
  assert.strictEqual(guide.panorama.pillars.length, 4);
  assert.strictEqual(guide.panorama.tracks.length, 2);

  const poles = guide.platforms[0].poles;
  assert.strictEqual(poles.length, expectedPoles);
  const cards = poles.flatMap((pole) => pole.cards);
  assert.deepStrictEqual(cards.map((c) => c.id), expectedIds);

  for (const card of cards) {
    assertBilingualClean(card.title, `${card.id}.title`);
    assertBilingualClean(card.goal, `${card.id}.goal`);
    assertBilingualClean(card.context, `${card.id}.context`);
    assertBilingualClean(card.tip, `${card.id}.tip`);
    assert.ok(card.steps.fr.length >= 3 && card.steps.fr.length === card.steps.pt.length);

    const isVideo = videoIds.has(card.id);
    const expectedExt = isVideo ? '.webm' : '.webp';
    assert.strictEqual(card.media.kind, isVideo ? 'video' : 'image');
    assert.strictEqual(card.media.preferredTheme, 'light');
    assert.strictEqual(card.media.urlDark, undefined);
    assert.strictEqual(card.media.urlLight, `${baseUrl}/${card.id}-light${expectedExt}`);
    assert.strictEqual(resolveMediaUrl(card.media, 'light'), card.media.urlLight);
    assertBilingualClean(card.media.alt, `${card.id}.media.alt`);

    if (card.bridgeId) {
      assert.ok(ECOSYSTEM_BRIDGES_BY_ANCHOR[card.bridgeId], `bridgeId inconnu: ${card.bridgeId}`);
    }
    if (card.bridgeAlias) {
      assert.ok(ECOSYSTEM_BRIDGES_BY_ANCHOR[card.bridgeAlias], `bridgeAlias inconnu: ${card.bridgeAlias}`);
    }
  }
  return cards;
}

describe('Phase D — Double synchronisation Organizador (16) & Mostrador (12) Mode Clair', () => {
  it('valide les 16 fiches Organizador, les 4 vidéos / 12 images, les schémas SVG et le Niveau 2 intact', () => {
    const cards = validateSyncedBook({
      guide: ORGANIZADOR_GUIDE,
      slug: 'organizador',
      expectedPoles: 5,
      expectedIds: Array.from({ length: 16 }, (_, i) => `or-${String(i + 1).padStart(2, '0')}`),
      videoIds: new Set(['or-01', 'or-04', 'or-10', 'or-13']),
      baseUrl: ORGANIZADOR_MEDIA_BASE_URL,
    });
    assert.strictEqual(cards.find((c) => c.id === 'or-05')?.diagramId, 'bula-percussion-staff');
    assert.strictEqual(cards.find((c) => c.id === 'or-07')?.diagramId, 'alfaia_rope_crossing');
    assert.strictEqual(ORGANIZADOR_GUIDE.deepReferenceGroups.length, 12);
    const totalDeep = ORGANIZADOR_GUIDE.deepReferenceGroups.reduce((s, g) => s + g.articles.length, 0);
    assert.strictEqual(totalDeep, 72);
    const mestreGroup = ORGANIZADOR_GUIDE.deepReferenceGroups.find((g) => g.id === 'pole-mestre');
    assert.ok(mestreGroup?.articles.some((a) => a.slugs?.fr === 'lire-bula-tablature-percussions-bresiliennes'));
    assert.strictEqual(
      buildOrganizadorGuideMedia('or-01', 'video', 'FR', 'PT').urlLight,
      `${ORGANIZADOR_MEDIA_BASE_URL}/or-01-light.webm`
    );
  });

  it('valide les 12 fiches Mostrador, les 3 vidéos / 9 images, les ancres /ecosysteme et le Niveau 2 intact', () => {
    validateSyncedBook({
      guide: MOSTRADOR_GUIDE,
      slug: 'mostrador',
      expectedPoles: 4,
      expectedIds: Array.from({ length: 12 }, (_, i) => `mo-${String(i + 1).padStart(2, '0')}`),
      videoIds: new Set(['mo-01', 'mo-04', 'mo-09']),
      baseUrl: MOSTRADOR_MEDIA_BASE_URL,
    });
    const sourceGroup = MOSTRADOR_GUIDE.deepReferenceGroups.find((g) => g.id === 'mostrador-source-guides');
    assert.strictEqual(sourceGroup?.articles.length, 8);
    assert.strictEqual(
      buildMostradorGuideMedia('mo-01', 'video', 'FR', 'PT').urlLight,
      `${MOSTRADOR_MEDIA_BASE_URL}/mo-01-light.webm`
    );
  });

  it('confirme la purge des 9 anciens fichiers manuels de Niveau 1', () => {
    const legacyOrg = [
      'organizadorPole0Panorama.js',
      'organizadorPole1.js',
      'organizadorPole2.js',
      'organizadorPole3.js',
      'organizadorPole4.js',
    ];
    const legacyMos = [
      'mostradorPole0Panorama.js',
      'mostradorPole1.js',
      'mostradorPole2.js',
      'mostradorPole3.js',
    ];
    for (const f of legacyOrg) {
      assert.strictEqual(fs.existsSync(path.resolve('src/data/ecosystem/guides/organizador', f)), false, f);
    }
    for (const f of legacyMos) {
      assert.strictEqual(fs.existsSync(path.resolve('src/data/ecosystem/guides/mostrador', f)), false, f);
    }
  });
});
