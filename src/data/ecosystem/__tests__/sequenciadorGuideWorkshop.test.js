import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ECOSYSTEM_APP_SLUGS } from '../../../utils/routeMatcher.js';
import {
  SEQUENCIADOR_GUIDE,
  SEQUENCIADOR_MEDIA_BASE_URL,
  filterPoleCards,
  getAppGuideBySlug,
  getReadyPlatforms,
  resolveMediaUrl,
} from '../guides/index.js';

const RULE0_FORBIDDEN_RE =
  /(?:(?:Organizad|S[e\u00e9]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[c\u00e7]ad|Afinad|Girad)[\x27\u2019`][Oo]r|\bS\u00e9quenciador\b|\bOrchestrador\b|\bBateria\b|\bIA\b)/u;

function assertValidBilingualField(field, label) {
  assert.equal(typeof field?.fr, 'string', `${label}.fr manquant`);
  assert.equal(typeof field?.pt, 'string', `${label}.pt manquant`);
  assert.ok(field.fr.trim().length > 0, `${label}.fr vide`);
  assert.ok(field.pt.trim().length > 0, `${label}.pt vide`);
  assert.equal(RULE0_FORBIDDEN_RE.test(field.fr), false, `Infraction Règle 0 dans ${label}.fr`);
  assert.equal(RULE0_FORBIDDEN_RE.test(field.pt), false, `Infraction Règle 0 dans ${label}.pt`);
}

describe('Guide Sequenciador — 5 pôles, 27 fiches bilingues, médias distants & Règle 0', () => {
  it('contient le Panorama (5 piliers, 2 parcours) et exactement 5 pôles / 27 fiches desktop', () => {
    const panorama = SEQUENCIADOR_GUIDE.panorama;
    assert.ok(panorama, 'Panorama manquant');
    assertValidBilingualField(panorama.title, 'panorama.title');
    assertValidBilingualField(panorama.subtitle, 'panorama.subtitle');
    assert.equal(panorama.pillars.length, 5);
    assert.equal(panorama.tracks.length, 2);

    for (const pillar of panorama.pillars) {
      assertValidBilingualField(pillar.title, `pillar.${pillar.id}.title`);
      assertValidBilingualField(pillar.description, `pillar.${pillar.id}.description`);
    }

    const desktopPlatform = SEQUENCIADOR_GUIDE.platforms.find((p) => p.id === 'desktop');
    assert.ok(desktopPlatform, 'Plateforme desktop manquante');
    assert.equal(desktopPlatform.poles.length, 5);

    const allCards = desktopPlatform.poles.flatMap((pole) => pole.cards);
    assert.equal(allCards.length, 27, 'Nombre attendu : 27 fiches');
    assert.deepEqual(
      desktopPlatform.poles.map((pole) => pole.cards.length),
      [4, 6, 4, 8, 5]
    );

    const seenIds = new Set();
    for (const pole of desktopPlatform.poles) {
      assertValidBilingualField(pole.title, `${pole.id}.title`);
      assertValidBilingualField(pole.subtitle, `${pole.id}.subtitle`);
      for (const card of pole.cards) {
        assert.equal(seenIds.has(card.id), false, `ID dupliqué : ${card.id}`);
        seenIds.add(card.id);
        assertValidBilingualField(card.title, `${card.id}.title`);
        assertValidBilingualField(card.goal, `${card.id}.goal`);
        assertValidBilingualField(card.context, `${card.id}.context`);
        assertValidBilingualField(card.tip, `${card.id}.tip`);
        assert.ok(Array.isArray(card.steps.fr) && card.steps.fr.length >= 3);
        assert.equal(card.steps.fr.length, card.steps.pt.length);
        card.steps.fr.forEach((stepFr, idx) => {
          assertValidBilingualField(
            { fr: stepFr, pt: card.steps.pt[idx] },
            `${card.id}.steps[${idx}]`
          );
        });

        const expectedExt = card.media.kind === 'video' ? '.webm' : '.webp';
        assert.ok(card.media.kind === 'video' || card.media.kind === 'image');
        assert.ok(card.media.urlDark.startsWith(`${SEQUENCIADOR_MEDIA_BASE_URL}/`));
        assert.ok(card.media.urlDark.endsWith(`-dark${expectedExt}`));
        assert.ok(card.media.urlLight.startsWith(`${SEQUENCIADOR_MEDIA_BASE_URL}/`));
        assert.ok(card.media.urlLight.endsWith(`-light${expectedExt}`));
        assertValidBilingualField(card.media.alt, `${card.id}.media.alt`);
        assert.equal(resolveMediaUrl(card.media, 'dark'), card.media.urlDark);
        assert.equal(resolveMediaUrl(card.media, 'light'), card.media.urlLight);
      }
    }
  });
});

describe('Option 1 (Zéro Bloc Vide plateformes) & Registre des 7 applications canoniques', () => {
  it('masque le sélecteur sur Sequenciador (1 plateforme prête) puis le révèle dès que mobile est prête', () => {
    const readyNow = getReadyPlatforms(SEQUENCIADOR_GUIDE);
    assert.deepEqual(
      readyNow.map((p) => p.id),
      ['desktop']
    );

    const simulatedDualPlatformGuide = {
      ...SEQUENCIADOR_GUIDE,
      platforms: SEQUENCIADOR_GUIDE.platforms.map((platform) =>
        platform.id === 'mobile'
          ? {
              ...platform,
              status: 'ready',
              poles: [SEQUENCIADOR_GUIDE.platforms[0].poles[0]],
            }
          : platform
      ),
    };

    const readyBoth = getReadyPlatforms(simulatedDualPlatformGuide);
    assert.deepEqual(
      readyBoth.map((p) => p.id),
      ['desktop', 'mobile']
    );
  });

  it('retourne un guide valide sans erreur pour chacun des 7 slugs canoniques et null pour un inconnu', () => {
    assert.equal(ECOSYSTEM_APP_SLUGS.length, 7);
    for (const slug of ECOSYSTEM_APP_SLUGS) {
      const guide = getAppGuideBySlug(slug);
      assert.ok(guide, `Guide manquant pour ${slug}`);
      assert.equal(guide.slug, slug);
      assertValidBilingualField(guide.tagline, `${slug}.tagline`);
      assertValidBilingualField(guide.intro, `${slug}.intro`);
      if (
        slug === 'sequenciador' ||
        slug === 'afinador' ||
        slug === 'organizador' ||
        slug === 'mostrador'
      ) {
        assert.equal(guide.isComplete, true);
        assert.equal(getReadyPlatforms(guide).length, 1);
      } else {
        assert.equal(guide.isComplete, false);
        assert.equal(getReadyPlatforms(guide).length, 0);
      }
    }

    assert.equal(getAppGuideBySlug('inconnu'), null);
  });

  it('filtre correctement les fiches d’un pôle par mot-clé sans sensibilité aux accents', () => {
    const pole4Cards = SEQUENCIADOR_GUIDE.platforms[0].poles[3].cards;
    const balancoMatches = filterPoleCards(pole4Cards, 'balanco', 'fr');
    assert.ok(balancoMatches.some((card) => card.id === 'p4-2'));
    const midiMatches = filterPoleCards(pole4Cards, 'fader', 'pt-BR');
    assert.ok(midiMatches.some((card) => card.id === 'p4-6'));
  });
});
