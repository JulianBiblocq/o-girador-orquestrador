import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_APP_WRITE_QUOTAS,
  LEGACY_ORQ_QUOTA_KEY,
  buildInitialModalQuotas,
  normalizeQuotaInputValue,
  resolveEffectiveAppQuotas,
} from '../associationQuotasHelper.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');

function extractRuleBlock(source, marker) {
  const start = source.indexOf(marker);
  assert.ok(start !== -1, `Bloc introuvable dans firestore.rules : ${marker}`);
  const openBrace = source.indexOf('{', start + marker.length);
  assert.ok(openBrace !== -1, `Accolade ouvrante introuvable pour : ${marker}`);
  let depth = 0;
  for (let i = openBrace; i < source.length; i += 1) {
    if (source[i] === '{') depth += 1;
    if (source[i] === '}') {
      depth -= 1;
      if (depth === 0) return source.slice(start, i + 1);
    }
  }
  throw new Error(`Accolade fermante introuvable pour : ${marker}`);
}

describe('Étape 4 — Quotas Cantador/Afinador & Règles SSOT firestore.rules', () => {
  it('applique les défauts cantador: 10 et afinador: 5 si actifs sans valeur enregistrée', () => {
    const quotas = resolveEffectiveAppQuotas({
      appAccess: { sequenceur: true, dancador: true, cantador: true, afinador: true },
    });
    assert.equal(quotas.sequenciador, DEFAULT_APP_WRITE_QUOTAS.sequenciador);
    assert.equal(quotas.dansador, DEFAULT_APP_WRITE_QUOTAS.dansador);
    assert.equal(quotas[LEGACY_ORQ_QUOTA_KEY], DEFAULT_APP_WRITE_QUOTAS[LEGACY_ORQ_QUOTA_KEY]);
    assert.equal(quotas.cantador, 10);
    assert.equal(quotas.afinador, 5);
  });

  it('ramène le quota à 0 si explicitement réglé à 0 ou si appAccess est désactivé', () => {
    const zeroExplicit = resolveEffectiveAppQuotas({
      appAccess: { cantador: true, afinador: true },
      quotas: { cantador: 0, afinador: 0 },
    });
    assert.equal(zeroExplicit.cantador, 0);
    assert.equal(zeroExplicit.afinador, 0);

    const disabledApps = resolveEffectiveAppQuotas({
      appAccess: { cantador: false, afinador: false, sequenceur: false, dancador: false },
      quotas: { cantador: 8, afinador: 4 },
    });
    assert.equal(disabledApps.cantador, 0);
    assert.equal(disabledApps.afinador, 0);
    assert.equal(disabledApps.sequenciador, 0);
    assert.equal(disabledApps.dansador, 0);
  });

  it('normalise les saisies numériques et initialise les champs de la modale', () => {
    assert.equal(normalizeQuotaInputValue(''), null);
    assert.equal(normalizeQuotaInputValue(null), null);
    assert.equal(normalizeQuotaInputValue(-3), null);
    assert.equal(normalizeQuotaInputValue('0'), 0);
    assert.equal(normalizeQuotaInputValue('7'), 7);

    const initial = buildInitialModalQuotas({ cantador: 12, afinador: 3 });
    assert.equal(initial.cantador, 12);
    assert.equal(initial.afinador, 3);
    assert.equal(initial.sequenciador, null);
  });

  it('maintient la parité FR | PT-BR sur admin.quotas sans graphie interdite', () => {
    const fr = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/locales/fr.json'), 'utf8'));
    const pt = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/locales/pt-BR.json'), 'utf8'));
    const frKeys = Object.keys(fr.admin.quotas).sort();
    const ptKeys = Object.keys(pt.admin.quotas).sort();
    assert.deepEqual(frKeys, ptKeys);
    assert.match(fr.admin.quotas.afinador, /Afinador/);
    assert.match(pt.admin.quotas.afinador, /Afinador/);
    assert.match(fr.admin.quotas.cantador, /Cantador/);
    assert.match(pt.admin.quotas.cantador, /Cantador/);
  });

  it('verrouille canWriteAfinador/canWriteCantador et ouvre batuqueTuning + lutherieSpec + tuningRequests', () => {
    const rules = fs.readFileSync(path.join(repoRoot, 'firestore.rules'), 'utf8');

    const lockedBlock = extractRuleBlock(rules, 'function touchesLockedUserPrivilegeKeys()');
    assert.match(lockedBlock, /'canWriteCantador'/);
    assert.match(lockedBlock, /'canWriteAfinador'/);

    const cleanPayloadBlock = extractRuleBlock(rules, 'function isCleanSelfCreatedUserPayload(d)');
    assert.match(cleanPayloadBlock, /canWriteCantador/);
    assert.match(cleanPayloadBlock, /d\.get\('canWriteAfinador', false\) == false/);

    const otherMemberBlock = extractRuleBlock(rules, 'function canOtherMemberUpdateUserForProfile()');
    assert.match(otherMemberBlock, /'canWriteCantador'/);
    assert.match(otherMemberBlock, /'canWriteAfinador'/);

    const invHelper = extractRuleBlock(rules, 'function canUpdateInventoryLutherieAsAfinadorReferent()');
    assert.match(invHelper, /matchesUserGroupValue\(getUserData\(\), resource\.data\.get\('groupId', ''\)\)/);
    assert.match(invHelper, /getUserData\(\)\.get\('canWriteAfinador', false\) == true/);
    assert.match(invHelper, /request\.resource\.data\.get\('groupId', ''\) == resource\.data\.get\('groupId', ''\)/);
    assert.match(invHelper, /affectedKeys\(\)\.hasOnly\(\['lutherieSpec'\]\)/);

    const invMatch = extractRuleBlock(rules, 'match /inventory/{item}');
    assert.match(invMatch, /allow create, delete: if canManageInventory\(\);/);
    assert.match(invMatch, /allow update: if canManageInventory\(\) \|\| canUpdateInventoryLutherieAsAfinadorReferent\(\);/);

    const tuningBlock = extractRuleBlock(rules, 'match /groups/{groupId}/config/batuqueTuning');
    const createUpdateIdx = tuningBlock.indexOf('allow create, update:');
    const deleteIdx = tuningBlock.indexOf('allow delete:');
    assert.ok(createUpdateIdx !== -1 && deleteIdx !== -1 && createUpdateIdx < deleteIdx);
    const createUpdatePart = tuningBlock.slice(createUpdateIdx, deleteIdx);
    const deletePart = tuningBlock.slice(deleteIdx);
    assert.match(createUpdatePart, /canWriteAfinador/);
    assert.doesNotMatch(deletePart, /canWriteAfinador/);

    const reqBlock = extractRuleBlock(rules, 'match /groups/{groupId}/tuningRequests/{inventoryId}');
    const reqCreateUpdate = reqBlock.slice(reqBlock.indexOf('allow create, update:'), reqBlock.indexOf('allow delete:'));
    const reqDelete = reqBlock.slice(reqBlock.indexOf('allow delete:'));
    assert.match(reqCreateUpdate, /canWriteAfinador/);
    assert.match(reqDelete, /canWriteAfinador/);
  });
});
