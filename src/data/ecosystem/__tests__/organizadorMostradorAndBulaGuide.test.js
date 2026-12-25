import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  CARNET_ARTICLES,
  findCarnetArticleBySlug,
  getActiveCarnetCategories,
  resolveTwinCarnetPath,
} from '../carnet/carnetRegistry.js';
import {
  MOSTRADOR_GUIDE,
  ORGANIZADOR_GUIDE,
  getAppGuideBySlug,
} from '../guides/index.js';
import { matchAppRoute } from '../../../utils/routeMatcher.js';

const RULE0_FORBIDDEN_RE =
  /(?:(?:Organizad|S[eé]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[cç]ad|Afinad|Girad)['’`ʼ][Oo]r|\bSéquenciador\b|\bOrchestrador\b|\b[Ss]équenceur\b|\bSite\s+Vitrine\b|\bla\s+Vitrine\b|\b[Bb]ateria\b|\bIA\b)/u;

function assertRule0Clean(payload, label) {
  const serialized = JSON.stringify(payload);
  assert.doesNotMatch(serialized, RULE0_FORBIDDEN_RE, `Violation Règle 0 / lexique dans ${label}`);
}

describe('Lot E2 — Organizador, Mostrador (2 niveaux) & 17e article Bula du Carnet', () => {
  it('valide /applications/organizador : 5 pôles / 16 fiches synchronisées Mode Clair + 12 groupes Niveau 2 + lien Bula', () => {
    const guide = getAppGuideBySlug('organizador');
    assert.strictEqual(guide, ORGANIZADOR_GUIDE);
    assert.strictEqual(guide.isComplete, true);
    assert.strictEqual(guide.hasSvgShowcase, true);

    const poles = guide.platforms[0].poles;
    assert.strictEqual(poles.length, 5);
    const cards = poles.flatMap((pole) => pole.cards);
    assert.strictEqual(cards.length, 16);

    for (const card of cards) {
      assert.ok(card.media, `Média manquant sur ${card.id}`);
      assert.ok(card.media.urlLight.startsWith('https://organizador.o-girador.com/guide/'));
      assert.strictEqual(card.media.urlDark, undefined, `urlDark interdit sur ${card.id}`);
      assert.ok(card.title.fr && card.title.pt);
      assert.ok(card.steps.fr.length >= 3 && card.steps.pt.length >= 3);
    }

    assert.ok(cards.some((card) => card.diagramId === 'bula-percussion-staff'));
    assert.ok(cards.some((card) => card.diagramId === 'alfaia_rope_crossing'));
    assert.strictEqual(guide.deepReferenceGroups.length, 12);

    const totalDeepEntries = guide.deepReferenceGroups.reduce(
      (sum, group) => sum + group.articles.length,
      0
    );
    assert.ok(totalDeepEntries >= 68, `Attendu >= 68 entrées Niveau 2, reçu ${totalDeepEntries}`);

    const mestreGroup = guide.deepReferenceGroups.find((g) => g.id === 'pole-mestre');
    assert.ok(mestreGroup);
    assert.ok(
      mestreGroup.articles.some((a) => a.slugs?.fr === 'lire-bula-tablature-percussions-bresiliennes')
    );

    const doubleViewsCount = guide.deepReferenceGroups
      .flatMap((g) => g.articles)
      .filter((a) => a.memberView && a.managerView).length;
    assert.ok(doubleViewsCount >= 6, 'Les doubles vues Membre / Bureau doivent être préservées');

    assertRule0Clean(guide, 'ORGANIZADOR_GUIDE');
  });

  it('valide /applications/mostrador : 4 pôles / 12 fiches synchronisées Mode Clair + références Niveau 2 non vides', () => {
    const guide = getAppGuideBySlug('mostrador');
    assert.strictEqual(guide, MOSTRADOR_GUIDE);
    assert.strictEqual(guide.isComplete, true);
    assert.strictEqual(guide.hasSvgShowcase, true);

    const poles = guide.platforms[0].poles;
    assert.strictEqual(poles.length, 4);
    const cards = poles.flatMap((pole) => pole.cards);
    assert.strictEqual(cards.length, 12);

    for (const card of cards) {
      assert.ok(card.media, `Média manquant sur ${card.id}`);
      assert.ok(card.media.urlLight.startsWith('https://mostrador.o-girador.com/guide/'));
      assert.strictEqual(card.media.urlDark, undefined, `urlDark interdit sur ${card.id}`);
      assert.ok(card.title.fr && card.title.pt);
      assert.ok(card.steps.fr.length >= 3 && card.steps.pt.length >= 3);
    }

    assert.ok(guide.deepReferenceGroups.length >= 2);
    const sourceGroup = guide.deepReferenceGroups.find((g) => g.id === 'mostrador-source-guides');
    assert.ok(sourceGroup && sourceGroup.articles.length === 8);

    assertRule0Clean(guide, 'MOSTRADOR_GUIDE');
  });

  it('valide le 17e article Bula FR/PT-BR, ses 7 familles, libellés vérifiés et passerelles', () => {
    assert.strictEqual(CARNET_ARTICLES.length, 19);
    assert.deepStrictEqual(getActiveCarnetCategories(CARNET_ARTICLES), [
      'tuning',
      'lutherie',
      'vocal-culture',
      'notation',
    ]);

    const frSlugs = new Set();
    const ptSlugs = new Set();
    for (const art of CARNET_ARTICLES) {
      assert.ok(art.slugs.fr && !frSlugs.has(art.slugs.fr), `Slug FR dupliqué : ${art.slugs.fr}`);
      assert.ok(art.slugs.pt && !ptSlugs.has(art.slugs.pt), `Slug PT dupliqué : ${art.slugs.pt}`);
      frSlugs.add(art.slugs.fr);
      ptSlugs.add(art.slugs.pt);
    }

    const bula = findCarnetArticleBySlug('lire-bula-tablature-percussions-bresiliennes', 'fr');
    assert.ok(bula, '17e article Bula introuvable');
    assert.strictEqual(bula.slugs.pt, 'como-ler-bula-tablatura-percussao-brasileira');
    assert.strictEqual(bula.category, 'notation');
    assert.strictEqual(bula.relatedAppSlug, 'organizador');
    assert.strictEqual(bula.secondaryAppSlug, 'sequenciador');
    assert.strictEqual(bula.diagramId, 'bula-percussion-staff');
    assert.strictEqual(bula.seoVerified, true);
    assert.deepStrictEqual(bula.locales, ['fr', 'pt-BR']);

    const bulaJson = JSON.stringify(bula);
    assert.ok(bulaJson.includes('Main faible (baguette de réponse)'));
    assert.ok(bulaJson.includes('Mão fraca (baqueta de resposta)'));
    assert.ok(bulaJson.includes('Zone aiguë — corps'));
    assert.ok(bulaJson.includes('Zona aguda — campânula'));

    for (const family of ['Alfaia', 'Caixa & Tarol', 'Gonguê', 'Agbê / Abê', 'Mineiro / Ganzá', 'Timbal', 'Palmas & Apito']) {
      assert.ok(bulaJson.includes(family), `Famille absente de la Bula : ${family}`);
    }

    const routeFr = matchAppRoute('/guides/lire-bula-tablature-percussions-bresiliennes', '', '');
    assert.strictEqual(
      resolveTwinCarnetPath(routeFr, 'pt-BR'),
      '/guides/pt/como-ler-bula-tablatura-percussao-brasileira'
    );

    assertRule0Clean(bula, '17e article Bula');
  });

  it('vérifie la propreté Règle 0 des JSON bruts synchronisés d’Organizador et Mostrador', () => {
    const orgRaw = JSON.parse(
      fs.readFileSync('src/data/ecosystem/guides/generated/organizadorDeepPoles.json', 'utf8')
    );
    const mosRaw = JSON.parse(
      fs.readFileSync('src/data/ecosystem/guides/generated/mostradorSourceGuides.json', 'utf8')
    );
    assert.strictEqual(orgRaw.length, 12);
    assert.strictEqual(mosRaw.length, 8);
    assertRule0Clean(orgRaw, 'organizadorDeepPoles.json');
    assertRule0Clean(mosRaw, 'mostradorSourceGuides.json');
  });
});
