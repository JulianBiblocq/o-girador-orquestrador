import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ECOSYSTEM_APP_SLUGS, matchAppRoute } from '../routeMatcher.js';
import { ORQUESTRADOR_ORIGIN, applySeoHead, resolveSeoMetadata } from '../seoHeadManager.js';

describe('Routage pathname History API & Hygiène SEO (Lots A + B)', () => {
  it('résout les 6 slugs applicatifs canoniques sous /applications/:slug et redirige /applications/orquestrador', () => {
    assert.deepStrictEqual(ECOSYSTEM_APP_SLUGS, [
      'organizador',
      'mostrador',
      'afinador',
      'sequenciador',
      'cantador',
      'dancador',
    ]);
    for (const slug of ECOSYSTEM_APP_SLUGS) {
      const res = matchAppRoute(`/applications/${slug}`, '', '');
      assert.strictEqual(res.view, 'app-guide');
      assert.strictEqual(res.appSlug, slug);
      assert.strictEqual(res.isKnownAppSlug, true);
      assert.strictEqual(res.canonicalPath, `/applications/${slug}`);
      assert.strictEqual(res.redirectToPath, null);
    }

    const oldOrq = matchAppRoute('/applications/orquestrador', '', '');
    assert.strictEqual(oldOrq.view, 'home');
    assert.strictEqual(oldOrq.redirectToPath, '/');
    assert.strictEqual(oldOrq.canonicalPath, '/');
  });

  it('marque un slug inconnu et résout /ecosysteme avec ancre #pont-...', () => {
    const unknown = matchAppRoute('/applications/inconnu', '', '');
    assert.strictEqual(unknown.view, 'app-guide');
    assert.strictEqual(unknown.appSlug, 'inconnu');
    assert.strictEqual(unknown.isKnownAppSlug, false);

    const eco = matchAppRoute('/ecosysteme', '#pont-afinador-sequenciador', '');
    assert.strictEqual(eco.view, 'ecosysteme');
    assert.strictEqual(eco.sectionHash, '#pont-afinador-sequenciador');
    assert.strictEqual(eco.redirectToPath, null);
  });

  it('redirige /applications/interconnexions -> /ecosysteme et #a-propos -> /a-propos', () => {
    const inter = matchAppRoute('/applications/interconnexions', '#pont-afinador-cantador', '?utm_source=demo');
    assert.strictEqual(inter.view, 'ecosysteme');
    assert.strictEqual(inter.redirectToPath, '/ecosysteme?utm_source=demo#pont-afinador-cantador');

    const about = matchAppRoute('/', '#a-propos', '?utm_source=newsletter');
    assert.strictEqual(about.view, 'a-propos');
    assert.strictEqual(about.redirectToPath, '/a-propos?utm_source=newsletter');

    const tutos = matchAppRoute('/', '#tutos', '');
    assert.strictEqual(tutos.view, 'carnet-index');
    assert.strictEqual(tutos.redirectToPath, '/guides');

    const tutosPt = matchAppRoute('/tutos', '', '', { locale: 'pt-BR' });
    assert.strictEqual(tutosPt.view, 'carnet-index');
    assert.strictEqual(tutosPt.redirectToPath, '/guides/pt');
  });

  it('préserve ?lutherie=doc_123 et normalise /#triptyque vers #roda-ecosysteme', () => {
    const lutherie = matchAppRoute('/', '', '?lutherie=doc_123');
    assert.strictEqual(lutherie.view, 'catalogue-public');
    assert.strictEqual(lutherie.redirectToPath, null);

    const triptyque = matchAppRoute('/', '#triptyque', '');
    assert.strictEqual(triptyque.view, 'home');
    assert.strictEqual(triptyque.sectionHash, '#roda-ecosysteme');

    const roda = matchAppRoute('/', '#roda-ecosysteme', '');
    assert.strictEqual(roda.view, 'home');
    assert.strictEqual(roda.sectionHash, '#roda-ecosysteme');
  });

  it('force noindex, nofollow si showEcosystemGuides === false ou slug inconnu et aligne https://o-girador.com', () => {
    assert.strictEqual(ORQUESTRADOR_ORIGIN, 'https://o-girador.com');

    const hiddenApp = resolveSeoMetadata({
      activeView: 'app-guide',
      appSlug: 'sequenciador',
      isKnownAppSlug: true,
      showEcosystemGuides: false,
      locale: 'fr',
    });
    assert.strictEqual(hiddenApp.robots, 'noindex, nofollow');
    assert.strictEqual(hiddenApp.canonical, 'https://o-girador.com/applications/sequenciador');

    const publishedApp = resolveSeoMetadata({
      activeView: 'app-guide',
      appSlug: 'sequenciador',
      isKnownAppSlug: true,
      showEcosystemGuides: true,
      locale: 'fr',
    });
    assert.strictEqual(publishedApp.robots, 'index, follow');

    const unknownApp = resolveSeoMetadata({
      activeView: 'app-guide',
      appSlug: 'inconnu',
      isKnownAppSlug: false,
      showEcosystemGuides: true,
      locale: 'fr',
    });
    assert.strictEqual(unknownApp.robots, 'noindex, nofollow');

    const hiddenEco = resolveSeoMetadata({
      activeView: 'ecosysteme',
      showEcosystemGuides: false,
      locale: 'pt-BR',
    });
    assert.strictEqual(hiddenEco.robots, 'noindex, nofollow');
    assert.strictEqual(hiddenEco.canonical, 'https://o-girador.com/ecosysteme');
  });

  it('applique les balises SEO/OG dans <head> et encode correctement public/404.html', () => {
    const tags = new Map();
    const fakeDoc = {
      title: '',
      head: { querySelector: (sel) => tags.get(sel) || null, appendChild: () => {} },
      createElement: () => {
        const attrs = {};
        return {
          attrs,
          setAttribute(k, v) {
            attrs[k] = v;
            const mapKey = k === 'name' ? `meta[name="${v}"]` : k === 'property' ? `meta[property="${v}"]` : k === 'rel' ? `link[rel="${v}"]` : null;
            if (mapKey) tags.set(mapKey, this);
          },
        };
      },
    };
    const meta = resolveSeoMetadata({
      activeView: 'app-guide',
      appSlug: 'afinador',
      isKnownAppSlug: true,
      showEcosystemGuides: true,
      locale: 'fr',
    });
    applySeoHead(meta, fakeDoc);
    assert.strictEqual(fakeDoc.title, meta.title);
    assert.strictEqual(tags.get('link[rel="canonical"]').attrs.href, 'https://o-girador.com/applications/afinador');
    assert.strictEqual(tags.get('meta[property="og:url"]').attrs.content, 'https://o-girador.com/applications/afinador');

    const html404 = fs.readFileSync('public/404.html', 'utf8');
    assert.match(html404, /l\.search\.slice\(1\)\.replace\(\/&\/g,\s*'~and~'\)/);
  });
});
