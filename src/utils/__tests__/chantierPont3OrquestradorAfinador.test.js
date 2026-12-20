import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SUPPORTED_UNIVERSES,
  normalizeUniverseKey,
  resolveAssociationUniverse,
  formatPitchHz,
  extractReferenceBellHz,
  countConfiguredSections,
  extractBatuqueTuningSummary,
  getBatuqueTuningCandidateGroupIds,
} from '../batuqueTuningSummary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');

const RULE0_FORBIDDEN_RE = /\b(?:O[\x27\u2019\u02BC\s-]*)?(?:Organizad|S[e\u00e9]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[c\u00e7]ad|Afinad|Girad)[\x27\u2019\u02BC`][Oo]r\b|\bS\u00e9quenciador\b|\bOrchestrador\b/u;

function collectKeyPaths(obj, prefix = '') {
  const keys = [];
  for (const [k, val] of Object.entries(obj || {})) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      keys.push(...collectKeyPaths(val, full));
    } else {
      keys.push(full);
    }
  }
  return keys.sort();
}

function readByPath(obj, dotPath) {
  return dotPath.split('.').reduce((acc, part) => (acc == null ? undefined : acc[part]), obj);
}

describe('Chantier Pont 3 — Ouverture multi-univers Afinador dans Orquestrador', () => {
  it('déclare afinador dans les 5 univers de univers.json en respectant le lexique et la Règle 0', () => {
    const universRaw = fs.readFileSync(path.join(repoRoot, 'src/data/univers.json'), 'utf8');
    const univers = JSON.parse(universRaw);

    assert.doesNotMatch(universRaw, RULE0_FORBIDDEN_RE);

    for (const uId of SUPPORTED_UNIVERSES) {
      const entry = univers.universes.find((u) => u.id === uId);
      assert.ok(entry, `Univers manquant : ${uId}`);
      const afinadorApp = entry.applications.find((a) => a.id === 'afinador');
      assert.ok(afinadorApp, `Application afinador manquante dans ${uId}`);
      assert.equal(afinadorApp.name, 'O Girador - Afinador');
      assert.equal(afinadorApp.badge, 'Disponible');
      assert.equal(afinadorApp.url, 'https://afinador.o-girador.com');
      assert.ok(afinadorApp.description.length > 30);
    }

    const byId = Object.fromEntries(univers.universes.map((u) => [u.id, u.applications.find((a) => a.id === 'afinador').description]));
    assert.match(byId.maracatu, /batuque/i);
    assert.doesNotMatch(byId.maracatu, /bateria/i);
    assert.match(byId.batucada, /Surdos 1\/2\/3.*Agogô/i);
    assert.match(byId.sambareggae, /Fundo, Meio, Virado.*Bacurinhas/i);
    assert.match(byId.samba, /Primeira, Segunda, Terceira.*Pandeiros.*Cuíca.*Tantã/i);
    assert.match(byId.capoeira, /Berimbaus.*Gunga, Médio, Viola.*Solto.*Preso.*Atabaque.*Reco-reco/i);
  });

  it('priorise batuqueTuning.referencePitchHz borné dans [415, 466] Hz avec repli propre à 440 Hz', () => {
    const summaryPriority = extractBatuqueTuningSummary(
      { referencePitchHz: 435.8, referenceBellHz: 415.3, sections: [{ id: 'a', mestreTargetHz: 73.4 }] },
      { referencePitchHz: 442 },
    );
    assert.equal(summaryPriority.diapasonHz, 435.8);
    assert.equal(formatPitchHz(summaryPriority.diapasonHz), '435,8');
    assert.equal(summaryPriority.referenceBellHz, 415.3);
    assert.equal(summaryPriority.configuredSectionsCount, 1);
    assert.equal(summaryPriority.hasBatuqueTuning, true);

    assert.equal(extractBatuqueTuningSummary({ referencePitchHz: 410 }, { referencePitchHz: 442 }).diapasonHz, 440);
    assert.equal(extractBatuqueTuningSummary({ referencePitchHz: 470 }, { referencePitchHz: 442 }).diapasonHz, 440);
    assert.equal(extractBatuqueTuningSummary({ referencePitchHz: Number.NaN }, {}).diapasonHz, 440);

    const offlineAssocOnly = extractBatuqueTuningSummary(null, { referencePitchHz: 442.5 });
    assert.equal(offlineAssocOnly.diapasonHz, 442.5);
    assert.equal(offlineAssocOnly.hasBatuqueTuning, false);
    assert.equal(offlineAssocOnly.referenceBellHz, null);
    assert.equal(offlineAssocOnly.configuredSectionsCount, 0);

    const offlineDefault = extractBatuqueTuningSummary(null, null);
    assert.equal(offlineDefault.diapasonHz, 440);
    assert.equal(formatPitchHz(offlineDefault.diapasonHz), '440');
  });

  it('extrait la cloche étalon, compte les pupitres configurés et normalise groupId et univers', () => {
    assert.equal(
      extractReferenceBellHz({
        bells: [
          { id: 'b1', targetHz: 587.33 },
          { id: 'b2', targetHz: 783.99, isReference: true },
        ],
        referenceBellHz: 415.3,
      }),
      784,
    );

    assert.equal(
      extractReferenceBellHz({
        sections: [
          { id: 'surdo', mestreTargetHz: 65.41 },
          {
            id: 'agogo',
            bells: [
              { id: 'b1', targetHz: 587.33, isReference: true },
              { id: 'b2', targetHz: 783.99 },
            ],
          },
        ],
        referenceBellHz: 440,
      }),
      587.3,
    );

    assert.equal(
      extractReferenceBellHz({
        sections: [
          {
            id: 'agogo-variant',
            variants: [
              {
                id: 'duplo',
                bells: [{ id: 'b1', hz: 659.25, isReference: true }],
              },
            ],
          },
        ],
      }),
      659.3,
    );

    assert.equal(extractReferenceBellHz({ referenceBellHz: 415.34 }), 415.3);
    assert.equal(extractReferenceBellHz({}), null);

    assert.equal(
      countConfiguredSections({
        sections: [
          { id: 'alfaia', mestreTargetHz: 73.42 },
          { id: 'mineiro', mestreTargetHz: null },
          { id: 'caixa', dualHeadTargets: { batterHz: 220 } },
          { id: 'agogo', bells: [{ id: 'b1', targetHz: 587.33 }] },
          { id: 'berimbau', variants: [{ id: 'gunga', mestreTargetHz: 110 }] },
          { id: 'caixa-var', variants: [{ id: 'tarol', dualHeadTargets: { batterHz: 246.94 } }] },
          { id: 'agogo-var', variants: [{ id: 'triplo', bells: [{ id: 'b2', hz: 783.99 }] }] },
        ],
      }),
      6,
    );

    assert.deepEqual(getBatuqueTuningCandidateGroupIds('  BaqueVila ', null), ['baquevila', 'BaqueVila']);
    assert.deepEqual(getBatuqueTuningCandidateGroupIds(null, { groupId: 'grupo-az' }), ['grupo-az']);
    assert.deepEqual(getBatuqueTuningCandidateGroupIds('', {}), []);

    assert.equal(normalizeUniverseKey('samba-reggae'), 'sambareggae');
    assert.equal(normalizeUniverseKey('samba_enredo'), 'samba');
    assert.equal(resolveAssociationUniverse({ univers: 'Capoeira' }), 'capoeira');
    assert.equal(resolveAssociationUniverse({ universe: 'batucada' }), 'batucada');
    assert.equal(resolveAssociationUniverse({ universeId: 'samba-reggae' }), 'sambareggae');
    assert.equal(resolveAssociationUniverse({ universeAccess: { samba: true } }), 'samba');
    assert.equal(resolveAssociationUniverse({}), 'maracatu');
  });

  it('assure la parité stricte FR | PT-BR des nouvelles clés sans bateria, IA ni apostrophe', () => {
    const frRaw = fs.readFileSync(path.join(repoRoot, 'src/locales/fr.json'), 'utf8');
    const ptRaw = fs.readFileSync(path.join(repoRoot, 'src/locales/pt-BR.json'), 'utf8');
    const fr = JSON.parse(frRaw);
    const pt = JSON.parse(ptRaw);

    assert.doesNotMatch(frRaw, RULE0_FORBIDDEN_RE);
    assert.doesNotMatch(ptRaw, RULE0_FORBIDDEN_RE);

    for (const section of ['hero', 'triptyque.afinador', 'afinadorView']) {
      const frKeys = collectKeyPaths(readByPath(fr, section));
      const ptKeys = collectKeyPaths(readByPath(pt, section));
      assert.deepEqual(ptKeys, frKeys, `Clés divergentes entre FR et PT-BR dans ${section}`);
      for (const k of frKeys) {
        assert.ok(String(readByPath(fr, `${section}.${k}`) || '').trim().length > 0, `FR vide : ${section}.${k}`);
        assert.ok(String(readByPath(pt, `${section}.${k}`) || '').trim().length > 0, `PT vide : ${section}.${k}`);
      }
    }

    const afinadorJson = JSON.stringify({
      frTri: fr.triptyque.afinador,
      ptTri: pt.triptyque.afinador,
      frView: fr.afinadorView,
      ptView: pt.afinadorView,
    });
    assert.doesNotMatch(afinadorJson, /bateria/i);
    assert.doesNotMatch(afinadorJson, /\bIA\b|Intelligence Artificielle|Inteligência Artificial/);

    assert.match(fr.triptyque.afinador.freeBadge, /Accès libre.*gratuit/i);
    assert.match(pt.triptyque.afinador.freeBadge, /Acesso livre.*gratuito/i);
    assert.match(fr.triptyque.afinador.tryFreeBtn, /Afinador.*gratuitement/i);
    assert.match(pt.triptyque.afinador.tryFreeBtn, /Afinador.*grátis/i);

    assert.match(JSON.stringify(fr.afinadorView.universes.maracatu), /batuque/i);
    assert.match(JSON.stringify(fr.afinadorView.universes.maracatu), /gonguê/i);
    for (const nonMaracatu of ['batucada', 'sambareggae', 'samba', 'capoeira']) {
      assert.doesNotMatch(JSON.stringify(fr.afinadorView.universes[nonMaracatu]), /gonguê|alfaia|batuque/i);
      assert.doesNotMatch(JSON.stringify(pt.afinadorView.universes[nonMaracatu]), /gonguê|alfaia|batuque/i);
    }
  });
});
