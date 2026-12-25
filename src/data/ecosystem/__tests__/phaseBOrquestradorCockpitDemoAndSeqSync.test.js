import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ECOSYSTEM_APP_SLUGS } from '../../../utils/routeMatcher.js';
import {
  SEQUENCIADOR_GUIDE,
  SEQUENCIADOR_MEDIA_BASE_URL,
  getAppGuideBySlug,
} from '../guides/index.js';
import {
  SUPPORTED_UNIVERSE_KEYS,
  getUniverseAppSummaries,
  getUniverseAppSummary,
  normalizeUniverseKey,
} from '../universeAppSummaries.js';

const RULE0_FORBIDDEN_RE =
  /(?:(?:Organizad|S[e\u00e9]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[c\u00e7]ad|Afinad|Girad)[\x27\u2019`][Oo]r|\bS\u00e9quenciador\b|\bOrchestrador\b|\bBateria\b|\bIA\b)/u;

const EDITORIAL_BANNED_RE =
  /fanfare|fanfarra|\bERP\b|8e panneau|8º painel|\bcockpit\b|centre de commandement|centro de comando|marque blanche|marca branca|Puissance de la Synergie|Força da Sinergia|Tour de Contrôle|Torre de Controle/i;

function walkFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, acc);
    else acc.push(full);
  }
  return acc;
}

function collectLeafEntries(obj, prefix = '', acc = []) {
  for (const [k, v] of Object.entries(obj || {})) {
    const keyPath = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      collectLeafEntries(v, keyPath, acc);
    } else {
      acc.push([keyPath, v]);
    }
  }
  return acc;
}

describe('Refonte Épurée Orquestrador — Acquis Lot B1, Zéro Démo/Triptych, 5 Univers & Sticky Bar', () => {
  it('conserve les assainissements du Lot B1 et confirme la suppression du mode démo et des Triptych*', () => {
    const srcFiles = walkFiles('src').filter(
      (f) => /\.(js|jsx|json)$/.test(f) && !f.includes('__tests__')
    );
    for (const file of srcFiles) {
      const txt = fs.readFileSync(file, 'utf8');
      assert.equal(txt.includes('www.o-girador.com'), false, `www résiduel dans ${file}`);
    }

    const indexHtml = fs.readFileSync('index.html', 'utf8');
    assert.doesNotMatch(indexHtml, /<link[^>]+fonts\.googleapis\.com/i);
    assert.doesNotMatch(indexHtml, /<link[^>]+fonts\.gstatic\.com/i);

    const deletedPaths = [
      'src/demo',
      'src/components/ui/WorldMapCordelOffline.jsx',
      'src/components/TriptychSection.jsx',
      'src/components/ui/TriptychCard.jsx',
      'src/components/ui/TriptychGuideLink.jsx',
      'src/components/ecosystem-roda/RodaInfoCardIdle.jsx',
      'src/data/ecosystem/guides/orquestrador',
      'src/components/app-guides/diagrams/OrquestradorSvgShowcase.jsx',
      'src/components/FreeSignupView.jsx',
      'src/components/legal/LegalNoticeModal.jsx',
      'src/components/ui/LanguageSwitcher.jsx',
      'src/components/espace-client/AppSwitcher.jsx',
    ];
    for (const rel of deletedPaths) {
      assert.equal(fs.existsSync(rel), false, `Fichier/dossier non supprimé : ${rel}`);
    }
  });

  it('garantit zéro cursor-not-allowed dans l’espace groupe et zéro samambaia/UID en dur dans src/', () => {
    const topBarSrc = fs.readFileSync('src/components/espace-client/MestreTopBar.jsx', 'utf8');
    assert.equal(topBarSrc.includes('cursor-not-allowed'), false);

    const viewFiles = walkFiles('src/components/espace-client/views').filter((f) => /\.(js|jsx)$/.test(f));
    for (const file of viewFiles) {
      const txt = fs.readFileSync(file, 'utf8');
      assert.equal(txt.includes('cursor-not-allowed'), false, `cursor-not-allowed dans ${file}`);
    }

    const prodCodeFiles = walkFiles('src').filter(
      (f) => /\.(js|jsx)$/.test(f) && !f.includes('__tests__')
    );
    for (const file of prodCodeFiles) {
      const txt = fs.readFileSync(file, 'utf8');
      assert.doesNotMatch(txt, /samambaia/i, `Adhérence samambaia dans ${file}`);
      assert.equal(txt.includes('iA0SweEHyOPzAPGIDVZdeKAV2mk1'), false, `UID en dur dans ${file}`);
    }
  });

  it('assure la parité stricte 1:1 FR | PT-BR et zéro jargon banni dans les traductions', () => {
    const fr = JSON.parse(fs.readFileSync('src/locales/fr.json', 'utf8'));
    const pt = JSON.parse(fs.readFileSync('src/locales/pt-BR.json', 'utf8'));
    const frEntries = collectLeafEntries(fr);
    const ptEntries = collectLeafEntries(pt);
    assert.deepEqual(
      frEntries.map(([k]) => k).sort(),
      ptEntries.map(([k]) => k).sort()
    );

    for (const [lang, entries] of [['fr', frEntries], ['pt-BR', ptEntries]]) {
      for (const [k, v] of entries) {
        if (typeof v !== 'string') continue;
        assert.doesNotMatch(v, EDITORIAL_BANNED_RE, `Terme banni (${lang}) dans ${k}: ${v}`);
      }
    }

    const frRaw = JSON.stringify(fr);
    const ptRaw = JSON.stringify(pt);
    assert.doesNotMatch(frRaw, /fanfare|fanfarra/i);
    assert.doesNotMatch(ptRaw, /fanfare|fanfarra/i);
    assert.doesNotMatch(JSON.stringify(fr.cockpit), RULE0_FORBIDDEN_RE);
    assert.doesNotMatch(JSON.stringify(pt.cockpit), RULE0_FORBIDDEN_RE);
  });

  it('adapte les résumés des 6 outils aux 5 univers en FR | PT-BR avec repli maracatu', () => {
    assert.deepEqual(SUPPORTED_UNIVERSE_KEYS, [
      'maracatu',
      'batucada',
      'sambareggae',
      'samba',
      'capoeira',
    ]);
    assert.equal(normalizeUniverseKey('inconnu'), 'maracatu');

    for (const uni of SUPPORTED_UNIVERSE_KEYS) {
      for (const lang of ['fr', 'pt-BR']) {
        const map = getUniverseAppSummaries(uni, lang);
        assert.deepEqual(Object.keys(map).sort(), [...ECOSYSTEM_APP_SLUGS].sort());
        for (const summary of Object.values(map)) {
          assert.equal(summary.sentences.length, 2);
          assert.equal(summary.highlights.length, 3);
          const blob = JSON.stringify(summary);
          assert.doesNotMatch(blob, RULE0_FORBIDDEN_RE, `Règle 0 violée (${uni}/${lang}/${summary.slug})`);
          assert.doesNotMatch(blob, /React|Firebase|PWA|Tone\.js|Code Source/i);
        }
      }
    }

    assert.match(getUniverseAppSummary('afinador', 'maracatu', 'fr').sentences[0], /gonguê/i);
    assert.match(getUniverseAppSummary('afinador', 'capoeira', 'fr').sentences[0], /berimbaus/i);
    assert.match(getUniverseAppSummary('cantador', 'samba', 'pt-BR').sentences[0], /sambas-enredo/i);
    assert.match(getUniverseAppSummary('sequenciador', 'batucada', 'fr').sentences[0], /breques/i);
    assert.match(getUniverseAppSummary('afinador', 'sambareggae', 'fr').sentences[0], /fundo, dobra, resposta/i);
  });

  it('synchronise les 27 fiches Sequenciador, retire le guide Orquestrador et câble AppGuideStickyBar', () => {
    const seqPoles = SEQUENCIADOR_GUIDE.platforms[0].poles;
    assert.deepEqual(seqPoles.map((p) => p.cards.length), [4, 6, 4, 8, 5]);
    for (const card of seqPoles.flatMap((p) => p.cards)) {
      assert.ok(card.media.urlLight.startsWith(`${SEQUENCIADOR_MEDIA_BASE_URL}/`));
      assert.equal(card.media.preferredTheme, 'light');
    }
    assert.equal(getAppGuideBySlug('orquestrador'), null);

    const stickySrc = fs.readFileSync('src/components/app-guides/AppGuideStickyBar.jsx', 'utf8');
    const pageSrc = fs.readFileSync('src/components/app-guides/AppGuidePage.jsx', 'utf8');
    assert.ok(stickySrc.includes('sticky top-20'));
    assert.ok(stickySrc.includes("handleSpaNav('/')"));
    assert.ok(stickySrc.includes('ECOSYSTEM_APP_SLUGS.filter'));
    assert.ok(pageSrc.includes('<AppGuideStickyBar'));
  });
});
