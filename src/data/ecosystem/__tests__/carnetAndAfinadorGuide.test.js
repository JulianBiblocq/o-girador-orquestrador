import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  CARNET_ARTICLES,
  findCarnetArticleBySlug,
  getActiveCarnetCategories,
  isCarnetArticleMonolingual,
  resolveCarnetArticlePath,
  resolveCarnetText,
  resolveTwinCarnetPath,
} from '../carnet/carnetRegistry.js';
import { AFINADOR_GUIDE, getAppGuideBySlug } from '../guides/index.js';
import { matchAppRoute } from '../../../utils/routeMatcher.js';
import { resolveSeoMetadata } from '../../../utils/seoHeadManager.js';
import {
  buildStaticShellDefinitions,
  getVerifiedSitemapDynamicRoutes,
} from '../../../../vite-plugins/staticRouteShellsPlugin.js';

const RULE0_FORBIDDEN_RE = /\b(?:O[\x27\u2019\u02BC\s-]*)?(?:Organizad|S[e\u00e9]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[c\u00e7]ad|Afinad|Girad)[\x27\u2019\u02BC`][Oo]r\b|\bS\u00e9quenciador\b|\bOrchestrador\b/u;

describe('Lot E1 — Carnet d’Atelier bilingue, Chaulage 24 photos & /applications/afinador', () => {
  it('synchronise les 16 articles Afinador (9 accordage + 7 lutherie) avec parité FR | PT-BR et Règle 0', () => {
    const afinadorArticles = CARNET_ARTICLES.filter((a) => a.relatedAppSlug === 'afinador');
    assert.strictEqual(CARNET_ARTICLES.length, 19);
    assert.strictEqual(afinadorArticles.length, 16);
    const tuningCount = afinadorArticles.filter((a) => a.category === 'tuning').length;
    const lutherieCount = afinadorArticles.filter((a) => a.category === 'lutherie').length;
    assert.strictEqual(tuningCount, 9);
    assert.strictEqual(lutherieCount, 7);
    assert.deepStrictEqual(getActiveCarnetCategories(CARNET_ARTICLES), [
      'tuning',
      'lutherie',
      'vocal-culture',
      'notation',
    ]);

    const frSlugs = new Set();
    const ptSlugs = new Set();
    for (const art of afinadorArticles) {
      assert.strictEqual(art.relatedAppSlug, 'afinador');
      assert.deepStrictEqual(art.locales, ['fr', 'pt-BR']);
      assert.strictEqual(art.seoVerified, true);
      assert.ok(art.slugs.fr && !frSlugs.has(art.slugs.fr), `Slug FR dupliqué : ${art.slugs.fr}`);
      assert.ok(art.slugs.pt && !ptSlugs.has(art.slugs.pt), `Slug PT dupliqué : ${art.slugs.pt}`);
      frSlugs.add(art.slugs.fr);
      ptSlugs.add(art.slugs.pt);

      assert.ok(art.title.fr && art.title.pt);
      assert.ok(art.seo.fr.title && art.seo.pt.title);
      assert.ok(art.steps.length >= 2);

      const serialized = JSON.stringify(art);
      assert.doesNotMatch(serialized, RULE0_FORBIDDEN_RE);
      assert.doesNotMatch(serialized, /\bIA\b/);
    }
  });

  it('vérifie la fiche Chaulage : 11 étapes, 24 photos individuelles et 11 planches WebP existantes', () => {
    const chaulage = findCarnetArticleBySlug('chauler-peau-naturelle-comparatif', 'fr');
    assert.ok(chaulage);
    assert.strictEqual(chaulage.slugs.pt, 'tratar-pele-natural-na-cal-comparativo');
    assert.strictEqual(chaulage.steps.length, 11);
    assert.ok(chaulage.safetyWarning?.fr && chaulage.safetyWarning?.pt);

    let totalPhotos = 0;
    for (const step of chaulage.steps) {
      assert.ok(Array.isArray(step.photos) && step.photos.length >= 1);
      for (const ph of step.photos) {
        totalPhotos++;
        assert.ok(ph.alt.fr && ph.alt.pt);
        const diskPath = path.resolve('public', ph.url.replace(/^\/+/, ''));
        assert.ok(fs.existsSync(diskPath), `Photo manquante sur disque : ${diskPath}`);
      }
    }
    assert.strictEqual(totalPhotos, 24);

    for (let i = 1; i <= 11; i++) {
      const planchePath = path.resolve(
        `public/guides/chaulage-peau-alfaia/etape-${String(i).padStart(2, '0')}.webp`
      );
      assert.ok(fs.existsSync(planchePath), `Planche manquante : ${planchePath}`);
    }
  });

  it('résout le routage /guides, /guides/pt, les slugs jumeaux, le monolingue et noindex', () => {
    const idxFr = matchAppRoute('/guides', '', '');
    assert.strictEqual(idxFr.view, 'carnet-index');
    assert.strictEqual(idxFr.routeLocale, 'fr');

    const idxPt = matchAppRoute('/guides/pt', '', '');
    assert.strictEqual(idxPt.view, 'carnet-index');
    assert.strictEqual(idxPt.routeLocale, 'pt-BR');

    const artFr = matchAppRoute('/guides/chauler-peau-naturelle-comparatif', '', '');
    assert.strictEqual(artFr.view, 'carnet-article');
    assert.strictEqual(artFr.routeLocale, 'fr');
    assert.strictEqual(
      resolveTwinCarnetPath(artFr, 'pt-BR'),
      '/guides/pt/tratar-pele-natural-na-cal-comparativo'
    );

    const artPt = matchAppRoute('/guides/pt/tratar-pele-natural-na-cal-comparativo', '', '');
    assert.strictEqual(artPt.view, 'carnet-article');
    assert.strictEqual(artPt.routeLocale, 'pt-BR');
    assert.strictEqual(
      resolveTwinCarnetPath(artPt, 'fr'),
      '/guides/chauler-peau-naturelle-comparatif'
    );

    // Article monolingue simulé (`locales: ['pt-BR']`) + non vérifié (`seoVerified: false`)
    const monoArticle = {
      id: 'terreiro-mono-pt',
      category: 'terreiro-topic',
      locales: ['pt-BR'],
      seoVerified: false,
      slugs: { fr: null, pt: 'relato-oficina-recife' },
      title: { pt: 'Relato de oficina em Recife' },
      summary: { pt: 'Experiência comunitária de luthieria.' },
      seo: { pt: { title: 'Relato Recife', description: 'Desc PT' } },
      steps: [],
    };
    assert.strictEqual(isCarnetArticleMonolingual(monoArticle), true);
    assert.strictEqual(resolveCarnetArticlePath(monoArticle, 'fr'), '/guides/pt/relato-oficina-recife');
    assert.strictEqual(resolveCarnetText(monoArticle.title, monoArticle, 'fr'), 'Relato de oficina em Recife');

    const monoRoute = matchAppRoute('/guides/pt/relato-oficina-recife', '', '');
    assert.strictEqual(resolveTwinCarnetPath(monoRoute, 'fr', [monoArticle]), null);

    const unverifiedSeo = resolveSeoMetadata({
      activeView: 'carnet-article',
      articleSlug: 'relato-oficina-recife',
      routeLocale: 'pt-BR',
      carnetArticle: monoArticle,
      showEcosystemGuides: true,
    });
    assert.strictEqual(unverifiedSeo.robots, 'noindex, nofollow');

    const hiddenSeo = resolveSeoMetadata({
      activeView: 'carnet-article',
      articleSlug: 'chauler-peau-naturelle-comparatif',
      routeLocale: 'fr',
      showEcosystemGuides: false,
    });
    assert.strictEqual(hiddenSeo.robots, 'noindex, nofollow');

    const sitemapWithUnverified = getVerifiedSitemapDynamicRoutes([...CARNET_ARTICLES, monoArticle]);
    assert.ok(!sitemapWithUnverified.includes('/guides/pt/relato-oficina-recife'));

    const shellsWithUnverified = buildStaticShellDefinitions([monoArticle]);
    const monoShell = shellsWithUnverified.find((s) => s.routePath === '/guides/pt/relato-oficina-recife');
    assert.strictEqual(monoShell.robots, 'noindex, nofollow');
    assert.strictEqual(monoShell.alternates.some((a) => a.hreflang === 'fr'), false);
  });

  it('valide /applications/afinador : 5 pôles, 16 fiches synchronisées urlLight et 16 entrées Niveau 2', () => {
    const guide = getAppGuideBySlug('afinador');
    assert.strictEqual(guide, AFINADOR_GUIDE);
    assert.strictEqual(guide.isComplete, true);
    assert.strictEqual(guide.hasSvgShowcase, true);

    const poles = guide.platforms[0].poles;
    assert.strictEqual(poles.length, 5);
    const cards = poles.flatMap((p) => p.cards);
    assert.strictEqual(cards.length, 16);

    for (const card of cards) {
      assert.ok(card.media?.urlLight?.startsWith('https://afinador.o-girador.com/guide/'));
      assert.ok(card.title.fr && card.title.pt);
      assert.ok(card.steps.fr.length >= 3 && card.steps.pt.length >= 3);
    }

    assert.strictEqual(guide.deepReferenceGroups.length, 2);
    const deepCount = guide.deepReferenceGroups.reduce((acc, g) => acc + g.articles.length, 0);
    assert.strictEqual(deepCount, 16);
  });
});
