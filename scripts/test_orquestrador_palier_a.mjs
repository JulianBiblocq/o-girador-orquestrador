import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { countUsefulLines } from '../../.agents/hooks/pre_write_guard.mjs';
import { SHOW_TERREIRO, SHOW_DANCADOR, SHOW_AFINADOR } from '../src/constants/featureFlags.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const srcRoot = path.join(repoRoot, 'src');

function walkFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out;
}

function flatten(obj, prefix = '') {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) Object.assign(out, flatten(v, key));
    else out[key] = v;
  }
  return out;
}

// 1. Drapeaux d'activation vitrine
assert.equal(SHOW_TERREIRO, false, 'SHOW_TERREIRO doit être false');
assert.equal(SHOW_DANCADOR, false, 'SHOW_DANCADOR doit être false');
assert.equal(SHOW_AFINADOR, true, 'SHOW_AFINADOR doit être true');

/**
 * Neutralise les commentaires et le contenu des littéraux de chaînes tout en préservant
 * les expressions `${...}` des template literals, afin d'éviter les faux positifs sur
 * des fixtures HTML/XSS sans masquer de vrais appels `alert()` ou `confirm()`.
 */
function stripCommentsAndStrings(code) {
  let out = '';
  let state = 'normal';
  const exprDepths = [];
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    const next = code[i + 1];
    if (state === 'normal') {
      if (ch === '/' && next === '/') { state = 'line'; i++; continue; }
      if (ch === '/' && next === '*') { state = 'block'; i++; continue; }
      if (ch === "'") { state = 'single'; out += ' '; continue; }
      if (ch === '"') { state = 'double'; out += ' '; continue; }
      if (ch === '`') { state = 'template'; out += ' '; continue; }
      if (exprDepths.length > 0) {
        if (ch === '{') exprDepths[exprDepths.length - 1]++;
        else if (ch === '}') {
          exprDepths[exprDepths.length - 1]--;
          if (exprDepths[exprDepths.length - 1] === 0) { exprDepths.pop(); state = 'template'; continue; }
        }
      }
      out += ch;
    } else if (state === 'line') {
      if (ch === '\n') { state = 'normal'; out += '\n'; }
    } else if (state === 'block') {
      if (ch === '*' && next === '/') { state = 'normal'; i++; }
      else if (ch === '\n') out += '\n';
    } else if (state === 'single') {
      if (ch === '\\') { i++; }
      else if (ch === "'") { state = 'normal'; out += ' '; }
    } else if (state === 'double') {
      if (ch === '\\') { i++; }
      else if (ch === '"') { state = 'normal'; out += ' '; }
    } else if (state === 'template') {
      if (ch === '\\') { i++; }
      else if (ch === '$' && next === '{') { exprDepths.push(1); state = 'normal'; i++; out += ' '; }
      else if (ch === '`') { state = 'normal'; out += ' '; }
      else if (ch === '\n') out += '\n';
    }
  }
  return out;
}

// 2. Zéro alert() et zéro window.confirm()/confirm() sur 100 % de src/
const allCodeFiles = walkFiles(srcRoot).filter((f) => /\.(js|jsx|ts|tsx)$/.test(f));
for (const file of allCodeFiles) {
  const codeOnly = stripCommentsAndStrings(fs.readFileSync(file, 'utf8'));
  const rel = path.relative(repoRoot, file);
  assert.equal(/\balert\s*\(/.test(codeOnly), false, `alert() interdit détecté dans ${rel}`);
  assert.equal(/\b(?:window\.)?confirm\s*\(/.test(codeOnly), false, `confirm() interdit détecté dans ${rel}`);
}

// 3. Règle 0 & zéro Samambaia dans les composants publics / URLs / locales
const rule0Bad = /\b(?:O[\x27\u2019\u02BC\s-]*)?(?:Organizad|S[e\u00e9]quenciad|Cantad|Or(?:qu|ch)estrad|Mostrad|Dan[c\u00e7]ad|Afinad|Girad)[\x27\u2019\u02BC`][Oo]r\b|\bS\u00e9quenciador\b|\bOrchestrador\b|\bMaracat[úÚ]\b/u;
for (const file of walkFiles(srcRoot).filter((f) => /\.(js|jsx|json)$/.test(f))) {
  const txt = fs.readFileSync(file, 'utf8');
  const rel = path.relative(repoRoot, file);
  assert.equal(rule0Bad.test(txt), false, `Violation Règle 0 dans ${rel}`);
}

const publicFilesToCheckSamambaia = [
  'src/constants/ecosystemUrls.js',
  'src/components/Header.jsx',
  'src/components/HeroSection.jsx',
  'src/components/TriptychSection.jsx',
  'src/components/PilotAccessSection.jsx',
  'src/components/PilotDemoBanner.jsx',
  'src/components/NewsletterSection.jsx',
  'src/components/Footer.jsx',
  'src/components/PublicNetworkSection.jsx',
  'src/components/PublicReviewsSection.jsx',
  'src/components/PublicCatalogue.jsx',
  'src/components/ui/TriptychCard.jsx',
  'src/components/ui/TriptychCardVitrine.jsx',
  'src/components/ui/TriptychCardCantador.jsx',
  'src/components/ui/TriptychCardAfinador.jsx',
  'src/locales/fr.json',
  'src/locales/pt-BR.json',
];
for (const rel of publicFilesToCheckSamambaia) {
  const txt = fs.readFileSync(path.join(repoRoot, rel), 'utf8');
  assert.equal(/samambaia/i.test(txt), false, `Référence Samambaia interdite dans ${rel}`);
}

// 4. Parité stricte 1:1 FR === PT-BR
const fr = flatten(JSON.parse(fs.readFileSync(path.join(srcRoot, 'locales/fr.json'), 'utf8')));
const pt = flatten(JSON.parse(fs.readFileSync(path.join(srcRoot, 'locales/pt-BR.json'), 'utf8')));
const missingInPt = Object.keys(fr).filter((k) => !(k in pt));
const missingInFr = Object.keys(pt).filter((k) => !(k in fr));
assert.deepEqual(missingInPt, [], `Clés manquantes en pt-BR.json : ${missingInPt.join(', ')}`);
assert.deepEqual(missingInFr, [], `Clés manquantes en fr.json : ${missingInFr.join(', ')}`);

// 5. Zéro chaîne FR codée en dur dans les composants publics principaux
const hardFrChecks = [
  ['src/components/Header.jsx', />\s*(Applications|Avis|Boutique|Tarifs|Se connecter|Mon Espace|Déconnexion)\s*</],
  ['src/components/NewsletterSection.jsx', /(Abonnez-vous|Inscription Validée|Restez dans la ronde)/],
  ['src/components/Footer.jsx', /(Haut de page|Mentions Légales|Univers Culturels)/],
  ['src/components/PublicNetworkSection.jsx', /(La communauté O Girador|Ajoutez votre groupe)/],
  ['src/components/PublicReviewsSection.jsx', /(Aucun avis publié|Ils utilisent)/],
];
for (const [rel, re] of hardFrChecks) {
  const txt = fs.readFileSync(path.join(repoRoot, rel), 'utf8');
  assert.equal(re.test(txt), false, `Chaîne FR codée en dur détectée dans ${rel}`);
}

// 6. Tous les nouveaux fichiers créés <= 145 L utiles
const newSrcFiles = [
  'src/utils/feedbackBus.js',
  'src/utils/pilotNavigation.js',
  'src/services/pilotRequestService.js',
  'src/components/common/FeedbackHost.jsx',
  'src/components/common/LanguageSwitcher.jsx',
  'src/components/PilotDemoBanner.jsx',
  'src/components/PilotAccessSection.jsx',
  'src/components/pilot/pilotFormConstants.js',
  'src/components/pilot/PilotAccessConfirmation.jsx',
  'src/components/pilot/PilotAccessFormFields.jsx',
  'src/components/pilot/PilotAccessToolsRgpd.jsx',
  'src/components/header/HeaderUserMenu.jsx',
  'src/components/header/HeaderMobileAuth.jsx',
  'src/components/header/HeaderMobileUniverses.jsx',
  'src/components/header/HeaderMobileDrawer.jsx',
  'src/components/catalogue/PublicCatalogueCard.jsx',
  'src/components/admin/AdminTabsNav.jsx',
  'src/components/admin/PilotRequestCard.jsx',
  'src/components/admin/PilotRequestsTab.jsx',
];
for (const rel of newSrcFiles) {
  const useful = countUsefulLines(fs.readFileSync(path.join(repoRoot, rel), 'utf8'));
  assert.ok(useful <= 145, `Nouveau fichier > 145 L utiles : ${rel} (${useful} L)`);
}

console.log('✅ test_orquestrador_palier_a : 100 % des assertions Palier A validées !');
console.log(`   Clés i18n FR/PT-BR : ${Object.keys(fr).length} === ${Object.keys(pt).length}`);
console.log(`   Nouveaux fichiers <= 145 L utiles : ${newSrcFiles.length}/${newSrcFiles.length}`);
