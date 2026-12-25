import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ECOSYSTEM_APP_SLUGS, matchAppRoute } from '../../../utils/routeMatcher.js';
import { getEcosystemUrl } from '../../../constants/ecosystemUrls.js';
import {
  CARNET_ARTICLES,
  findCarnetArticleBySlug,
  resolveTwinCarnetPath,
} from '../carnet/carnetRegistry.js';
import {
  CANTADOR_GUIDE,
  DANCADOR_GUIDE,
  getAppGuideBySlug,
  getReadyPlatforms,
  resolveMediaUrl,
} from '../guides/index.js';
import {
  getSitemapExcludedRoutes,
  getVerifiedSitemapDynamicRoutes,
} from '../../../../vite-plugins/staticRouteShellsPlugin.js';

const RULE0_STRICT_RE =
  /(?:(?:Organizad|S[eé]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[cç]ad|Afinad|Girad)['’`ʼ][Oo]r|\bSéquenciador\b|\bOrchestrador\b|\bIA\b)/u;

function assertCleanRule0(value, label, { allowDrumKitBateria = false } = {}) {
  const serialized = JSON.stringify(value);
  assert.doesNotMatch(serialized, RULE0_STRICT_RE, `Violation Règle 0 / IA : ${label}`);
  const toCheckBateria = allowDrumKitBateria
    ? serialized.replace(/Caixa de bateria/gi, '')
    : serialized;
  assert.doesNotMatch(toCheckBateria, /\b[Bb]ateria\b/, `Violation lexique Bateria : ${label}`);
}

describe('6 Fiches Complètes, Articles 18 & 19 Cantador, Mode Clair, Purge Tutos & Sitemap (51 routes)', () => {
  it('valide que les 6 slugs canoniques possèdent tous une fiche complète, FR/PT-BR et Règle 0', () => {
    assert.strictEqual(ECOSYSTEM_APP_SLUGS.length, 6);
    for (const slug of ECOSYSTEM_APP_SLUGS) {
      const guide = getAppGuideBySlug(slug);
      assert.ok(guide, `Fiche manquante : ${slug}`);
      assert.strictEqual(guide.isComplete, true, `Fiche non complète : ${slug}`);
      assert.strictEqual(guide.hasSvgShowcase, true, `SVG manquant : ${slug}`);
      assert.ok(guide.panorama, `Panorama manquant : ${slug}`);
      assert.strictEqual(getReadyPlatforms(guide).length, 1);

      const poles = guide.platforms[0].poles;
      assert.ok(poles.length >= 3, `${slug} doit avoir >= 3 pôles`);
      for (const pole of poles) {
        assert.ok(pole.title.fr && pole.title.pt);
        for (const card of pole.cards) {
          assert.ok(card.title.fr && card.title.pt);
          assert.ok(card.steps.fr.length >= 3 && card.steps.pt.length >= 3);
          assert.ok(card.media?.urlLight, `Média manquant sur ${slug}/${card.id}`);
          assert.equal(card.media.preferredTheme, 'light');
        }
      }

      if (slug !== 'sequenciador') {
        assert.ok(
          Array.isArray(guide.deepReferenceGroups) && guide.deepReferenceGroups.length >= 1,
          `Niveau 2 manquant sur ${slug}`
        );
      }
      assertCleanRule0(guide, `guide:${slug}`, { allowDrumKitBateria: slug === 'afinador' });
    }

    assert.strictEqual(getAppGuideBySlug('cantador'), CANTADOR_GUIDE);
    assert.strictEqual(getAppGuideBySlug('dancador'), DANCADOR_GUIDE);
    assert.strictEqual(getAppGuideBySlug('orquestrador'), null);
    assert.strictEqual(getEcosystemUrl(DANCADOR_GUIDE.ctaUrlKey), 'https://dancador.o-girador.com');
  });

  it('valide les 19 articles vérifiés du Carnet (38 routes FR/PT uniques) dont Articles 18 et 19', () => {
    assert.strictEqual(CARNET_ARTICLES.length, 19);
    const verifiedRoutes = [];
    for (const art of CARNET_ARTICLES) {
      assert.strictEqual(art.seoVerified, true);
      assert.deepStrictEqual(art.locales, ['fr', 'pt-BR']);
      verifiedRoutes.push(`/guides/${art.slugs.fr}`);
      verifiedRoutes.push(`/guides/pt/${art.slugs.pt}`);
    }
    assert.strictEqual(verifiedRoutes.length, 38);
    assert.strictEqual(new Set(verifiedRoutes).size, 38);

    const art18 = findCarnetArticleBySlug('prononcer-portugais-bresilien-chante-sons-cles', 'fr');
    assert.ok(art18);
    assert.strictEqual(art18.category, 'vocal-culture');
    assert.strictEqual(art18.diagramId, 'vocal-grammar-v2');
    assert.strictEqual(art18.relatedAppSlug, 'cantador');
    assert.strictEqual(art18.secondaryAppSlug, 'sequenciador');
    assert.strictEqual(art18.slugs.pt, 'pronuncia-portugues-brasileiro-cantado-sons-chave');
    assert.strictEqual(art18.steps.filter((s) => s.id.startsWith('phonetique-')).length, 6);
    assert.strictEqual(
      resolveTwinCarnetPath(matchAppRoute(`/guides/${art18.slugs.fr}`, '', ''), 'pt-BR'),
      `/guides/pt/${art18.slugs.pt}`
    );

    const art19 = findCarnetArticleBySlug('lexique-toadas-maracatu-yoruba-voix', 'fr');
    assert.ok(art19);
    assert.strictEqual(art19.category, 'vocal-culture');
    assert.strictEqual(art19.relatedAppSlug, 'cantador');
    assert.strictEqual(art19.secondaryAppSlug, 'organizador');
    assert.strictEqual(art19.slugs.pt, 'lexico-toadas-maracatu-yoruba-voz');
    assert.strictEqual(art19.examplesTable.rows.length, 31);
    assertCleanRule0(art18, 'article18');
    assertCleanRule0(art19, 'article19');
  });

  it('résout les médias en Mode Clair par défaut, redirige /tutos → /guides et purge tutos.json', () => {
    assert.strictEqual(
      resolveMediaUrl({ urlLight: '/a-light.webp', url: '/a.webp', urlDark: '/a-dark.webp' }),
      '/a-light.webp'
    );
    assert.strictEqual(
      resolveMediaUrl({ url: '/a.webp', urlDark: '/a-dark.webp' }, 'light'),
      '/a.webp'
    );
    assert.strictEqual(resolveMediaUrl({ urlDark: '/a-dark.webp' }, 'light'), '/a-dark.webp');

    const redirFr = matchAppRoute('/tutos', '', '?ref=mail', { locale: 'fr' });
    assert.strictEqual(redirFr.view, 'carnet-index');
    assert.strictEqual(redirFr.redirectToPath, '/guides?ref=mail');
    const redirPt = matchAppRoute('/', '#tutos', '', { locale: 'pt-BR' });
    assert.strictEqual(redirPt.view, 'carnet-index');
    assert.strictEqual(redirPt.redirectToPath, '/guides/pt');

    assert.strictEqual(fs.existsSync('src/data/tutos.json'), false);
    assert.strictEqual(fs.existsSync('src/components/TutorialsSection.jsx'), false);
    assert.strictEqual(fs.existsSync('src/components/TutorialsComingSoon.jsx'), false);
    const srcFiles = [];
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.name === '__tests__') continue;
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(full);
        else if (/\.(js|jsx|json)$/.test(entry.name)) srcFiles.push(full);
      }
    };
    walk('src');
    for (const file of srcFiles) {
      const text = fs.readFileSync(file, 'utf8');
      assert.doesNotMatch(text, /youtube\.com\/embed\/demo-/, `URL YouTube fictive dans ${file}`);
      assert.doesNotMatch(text, /tutos\.json/, `Import mort tutos.json dans ${file}`);
    }
  });

  it('garantit exactement 51 routes vérifiées dans le sitemap et l’exclusion de /applications/orquestrador', () => {
    const verifiedRoutes = getVerifiedSitemapDynamicRoutes(CARNET_ARTICLES);
    assert.strictEqual(verifiedRoutes.length, 51);
    assert.strictEqual(new Set(verifiedRoutes).size, 51);
    assert.ok(!verifiedRoutes.includes('/applications/orquestrador'));

    const fakeUnverified = {
      id: 'draft-test',
      seoVerified: false,
      locales: ['fr', 'pt-BR'],
      slugs: { fr: 'brouillon-test', pt: 'rascunho-teste' },
    };
    const dynRoutes = getVerifiedSitemapDynamicRoutes([...CARNET_ARTICLES, fakeUnverified]);
    assert.strictEqual(dynRoutes.length, new Set(dynRoutes).size, 'Doublons dans sitemap dynamicRoutes');
    assert.ok(dynRoutes.includes('/'));
    assert.ok(!dynRoutes.includes('/tutos'));
    assert.ok(!dynRoutes.includes('/guides/brouillon-test'));

    const excluded = getSitemapExcludedRoutes([...CARNET_ARTICLES, fakeUnverified]);
    for (const forbidden of ['/404', '/admin', '/tutos', '/applications/orquestrador', '/guides/brouillon-test', '/guides/pt/rascunho-teste']) {
      assert.ok(excluded.includes(forbidden), `Route non exclue : ${forbidden}`);
    }
  });
});
