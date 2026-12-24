import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  parseLutherieQueryParam,
  resolveSeoMetadata,
  ORQUESTRADOR_ORIGIN,
} from '../seoHeadManager.js';
import { matchAppRoute } from '../routeMatcher.js';
import {
  stripHtmlToParagraphs,
  isLutherieDocument,
  normalizeLutherieRecipe,
} from '../lutherieRecipeNormalizer.js';
import { AXE_TIERS, calculateReward } from '../axeTiers.js';
import { resolveModerationStatus } from '../moderationFilterHelper.js';

describe('Étape 5 Orquestrador — SEO, firestore.rules & lecteur public Lutherie', () => {
  it('index.html est déverrouillé en index, follow avec canonical https://o-girador.com/', () => {
    const html = fs.readFileSync('index.html', 'utf8');
    assert.doesNotMatch(html, /noindex/i);
    assert.match(html, /<meta\s+name="robots"\s+content="index,\s*follow"\s*\/>/i);
    assert.match(html, /<link\s+rel="canonical"\s+href="https:\/\/o-girador\.com\/"\s*\/>/i);
  });

  it('bascule dynamiquement index, follow (public) vs noindex, nofollow (privé) et canonical ?lutherie=', () => {
    assert.equal(resolveSeoMetadata({ activeView: 'home' }).robots, 'index, follow');
    assert.equal(resolveSeoMetadata({ activeView: 'catalogue-public' }).robots, 'index, follow');
    assert.equal(resolveSeoMetadata({ activeView: 'tutos' }).robots, 'index, follow');
    assert.equal(resolveSeoMetadata({ activeView: 'a-propos' }).robots, 'index, follow');
    assert.equal(resolveSeoMetadata({ activeView: 'legal' }).robots, 'index, follow');

    assert.equal(resolveSeoMetadata({ activeView: 'admin' }).robots, 'noindex, nofollow');
    assert.equal(resolveSeoMetadata({ activeView: 'espace-client' }).robots, 'noindex, nofollow');
    assert.equal(resolveSeoMetadata({ activeView: 'checkout' }).robots, 'noindex, nofollow');

    const parsedDoc = parseLutherieQueryParam('?lutherie=doc_abc123');
    assert.deepEqual(parsedDoc, { kind: 'doc', id: 'abc123', param: 'doc_abc123' });
    const parsedModel = parseLutherieQueryParam('?lutherie=model_alfaia22');
    assert.deepEqual(parsedModel, { kind: 'model', id: 'alfaia22', param: 'model_alfaia22' });
    assert.equal(parseLutherieQueryParam('?lutherie=invalid_value'), null);

    const recipe = normalizeLutherieRecipe({
      id: 'abc123',
      titre: 'Monter une peau d’alfaia',
      instrumentConcerne: 'Alfaia',
      contenuFabrication: '<p>Premier paragraphe.</p>',
    }, 'doc');
    const recipeMeta = resolveSeoMetadata({ activeView: 'catalogue-public', lutherieRecipe: recipe, locale: 'fr' });
    assert.equal(recipeMeta.robots, 'index, follow');
    assert.equal(recipeMeta.canonical, `${ORQUESTRADOR_ORIGIN}/?lutherie=doc_abc123`);
    assert.match(recipeMeta.title, /Monter une peau/);
  });

  it('normalise les 2 formats (/documents HTML TipTap nettoyé et /instrument_models parts/chapitres) sans champ privé', () => {
    const clean = stripHtmlToParagraphs('<p>Bonjour <strong>luthier</strong>&nbsp;!</p><script>alert(1)</script><ul><li>Étape A</li><li>Étape B</li></ul>');
    assert.deepEqual(clean, ['Bonjour luthier !', 'Étape A', 'Étape B']);

    assert.equal(isLutherieDocument({ categoryId: 'TutosFabrication', titre: 'Guide' }), true);
    assert.equal(isLutherieDocument({ categoryId: 'TutosFabrication', type: 'report' }), false);
    assert.equal(isLutherieDocument({ categoryId: 'TutosFabrication', domaine: 'costumerie' }), false);

    const docRecipe = normalizeLutherieRecipe({
      id: 'd1',
      titre: 'Pirulito Zabumba',
      instrumentConcerne: 'Zabumba',
      authorName: 'Troupe Nordeste',
      materielRequis: 'Bois, mousse, cuir',
      outilsNecessaires: ['Râpe', 'Colle'],
      contenuFabrication: '<p>Recette <em>complète</em></p><script>hack()</script>',
      etapesFabrication: [{ sousTitre: 'Noyau', description: '<p>Former la tête ronde.</p>' }],
      quantiteStock: 99,
      prixAchat: 42,
    }, 'doc');
    assert.equal(docRecipe.queryKey, 'doc_d1');
    assert.equal(docRecipe.afinadorUrl, 'https://afinador.o-girador.com/?lutherie=doc_d1');
    assert.deepEqual(docRecipe.summaryParagraphs, ['Recette complète']);
    assert.deepEqual(docRecipe.materials, ['Bois', 'mousse', 'cuir']);
    assert.equal(docRecipe.steps.length, 1);
    assert.equal('quantiteStock' in docRecipe, false);
    assert.equal('prixAchat' in docRecipe, false);

    const modelRecipe = normalizeLutherieRecipe({
      id: 'm1',
      nom: 'Alfaia 22 pouces',
      type: 'Alfaia',
      authorName: 'Atelier Recife',
      parts: [{ nom: 'Fût', dimensions: '55x40cm', description: '<p>Contreplaqué courbé.</p>' }],
      chapitres: [{ titre: 'Tension', description: '<p>Cordage en V.</p>' }],
      fournisseur: 'Secret',
    }, 'model');
    assert.equal(modelRecipe.queryKey, 'model_m1');
    assert.equal(modelRecipe.parts.length, 1);
    assert.equal(modelRecipe.parts[0].name, 'Fût');
    assert.equal(modelRecipe.steps.length, 1);
    assert.equal('fournisseur' in modelRecipe, false);
  });

  it('firestore.rules autorise la lecture publique isPublic == true sur /instrument_models et /documents', () => {
    const rules = fs.readFileSync('firestore.rules', 'utf8');
    assert.match(rules, /match\s+\/instrument_models\/\{item\}\s*\{\s*allow\s+read:\s*if\s*\(resource\s*!=\s*null\s*&&\s*resource\.data\.get\('isPublic',\s*false\)\s*==\s*true\)\s*\|\|\s*canReadGroupData\(\);/);
    assert.match(rules, /match\s+\/documents\/\{document\}[\s\S]*?isPublicShowcaseListableDocument\(\)/);
  });

  it('exclut les documents privés/comptes-rendus de la modération et aligne la prime lutherie sur +25', () => {
    assert.equal(resolveModerationStatus('documents', { titre: 'Interne' }), 'private');
    assert.equal(resolveModerationStatus('documents', { titre: 'Interne', isPublic: false }), 'private');
    assert.equal(resolveModerationStatus('instrument_models', { nom: 'Modèle privé', isPublic: false }), 'private');
    assert.equal(resolveModerationStatus('documents', { type: 'report', isPublic: true }), 'private');
    assert.equal(resolveModerationStatus('documents', { categorie: 'ComptesRendus', publicationStatus: 'pending_review' }), 'private');
    assert.equal(resolveModerationStatus('documents', { titre: 'Tuto', publicationStatus: 'pending_review' }), 'pending_review');
    assert.equal(resolveModerationStatus('instrument_models', { nom: 'Alfaia', isPublic: true }), 'published');

    assert.equal(AXE_TIERS.lutherie.initialReward, 25);
    assert.equal(calculateReward('lutherie'), 25);
  });

  it('assure la résilience Promise.allSettled, recipeNotFound et le routage #tutos / #a-propos', () => {
    const dataHookSrc = fs.readFileSync('src/components/catalogue/usePublicCatalogueData.js', 'utf8');
    const catalogueSrc = fs.readFileSync('src/components/PublicCatalogue.jsx', 'utf8');
    const bannerSrc = fs.readFileSync('src/components/catalogue/PublicCatalogueNotFoundBanner.jsx', 'utf8');
    const routingSrc = fs.readFileSync('src/hooks/useAppRoutingAndSeo.js', 'utf8');
    assert.match(dataHookSrc, /Promise\.allSettled/);
    assert.match(dataHookSrc, /recipeNotFound/);
    assert.match(catalogueSrc, /PublicCatalogueNotFoundBanner/);
    assert.match(bannerSrc, /publicCatalogue\.recipeNotFound/);
    assert.match(routingSrc, /matchAppRoute/);
    assert.equal(matchAppRoute('/', '#tutos', '').view, 'tutos');
    assert.equal(matchAppRoute('/', '#a-propos', '').view, 'a-propos');
  });
});
