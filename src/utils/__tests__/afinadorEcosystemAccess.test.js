import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SHOW_AFINADOR } from '../../constants/featureFlags.js';
import {
  ECOSYSTEM_DOMAINS,
  LOCAL_DEV_PORTS,
  DEFAULT_ECOSYSTEM_ACCESS,
  ECOSYSTEM_APPS_REGISTRY,
  getEnabledEcosystemApps,
  getEcosystemUrl,
} from '../../constants/ecosystemUrls.js';
import { getAccessRights } from '../subscriptionRights.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');

describe('Sprint 12 — Activation officielle Afinador & Rétrocompatibilité Firestore', () => {
  it('active SHOW_AFINADOR et expose le registre, le domaine HTTPS et le port 5178', () => {
    assert.equal(SHOW_AFINADOR, true);
    assert.equal(ECOSYSTEM_DOMAINS.afinador, 'https://afinador.o-girador.com');
    assert.equal(LOCAL_DEV_PORTS.afinador, 5178);
    assert.equal(DEFAULT_ECOSYSTEM_ACCESS.afinador, true);
    assert.deepEqual(ECOSYSTEM_APPS_REGISTRY.afinador, {
      key: 'afinador',
      label: 'Afinador',
      port: 5178,
      enabled: true,
      comingSoon: false,
    });
    assert.ok(getEnabledEcosystemApps().some((app) => app.key === 'afinador'));
    assert.equal(getEcosystemUrl('afinador'), 'https://afinador.o-girador.com');
    assert.equal(getEcosystemUrl('afinador', '?ssoToken=abc'), 'https://afinador.o-girador.com?ssoToken=abc');
  });

  it('préserve l’accès Afinador par défaut pour les groupes Firestore historiques sans clé afinador', () => {
    const legacyGroup = {
      id: 'batuque-historique',
      planType: 'annual',
      endDate: '2099-12-31',
      appAccess: { sequenceur: true, manager: true, vitrine: true },
    };

    const rights = getAccessRights(legacyGroup);
    assert.equal(rights.hasAfinadorAccess, true);
    assert.equal(rights.ecosystemAccess.afinador, true);
    assert.equal(rights.hasCantadorAccess, true);
    assert.equal(rights.ecosystemAccess.cantador, true);
  });

  it('respecte la désactivation explicite admin (appAccess.afinador === false) et bloque hors groupe', () => {
    const restrictedGroup = {
      id: 'batuque-restreint',
      planType: 'annual',
      endDate: '2099-12-31',
      appAccess: { sequenceur: true, manager: true, vitrine: true, afinador: false },
    };
    const restrictedRights = getAccessRights(restrictedGroup);
    assert.equal(restrictedRights.hasAfinadorAccess, false);
    assert.equal(restrictedRights.ecosystemAccess.afinador, false);

    const noGroupRights = getAccessRights(null, null);
    assert.equal(noGroupRights.hasAfinadorAccess, false);
    assert.equal(noGroupRights.ecosystemAccess.afinador, false);
  });

  it('valide le médaillon public/logos/afinador.png, univers.json et les traductions FR/PT sans bateria ni apostrophe', () => {
    const logoPath = path.join(repoRoot, 'public/logos/afinador.png');
    assert.ok(fs.existsSync(logoPath), 'public/logos/afinador.png doit exister');
    const pngBuf = fs.readFileSync(logoPath);
    assert.equal(pngBuf.readUInt32BE(16), 192);
    assert.equal(pngBuf.readUInt32BE(20), 192);

    const univers = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/data/univers.json'), 'utf8'));
    const maracatu = univers.universes.find((u) => u.id === 'maracatu');
    const afinadorUni = maracatu.applications.find((a) => a.id === 'afinador');
    assert.ok(afinadorUni);
    assert.equal(afinadorUni.url, 'https://afinador.o-girador.com');
    assert.match(afinadorUni.description, /batuque/i);
    assert.doesNotMatch(afinadorUni.description, /bateria/i);

    const fr = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/locales/fr.json'), 'utf8'));
    const pt = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/locales/pt-BR.json'), 'utf8'));
    assert.equal(fr.hero.metrics.afinadorSub, 'Empreinte & Accordage du Batuque');
    assert.equal(pt.hero.metrics.afinadorSub, 'Afinação & Identidade do Batuque');
    assert.ok(fr.triptyque.afinador.title.includes('Afinador'));
    assert.ok(pt.triptyque.afinador.title.includes('Afinador'));
    assert.doesNotMatch(JSON.stringify(fr.triptyque.afinador), /bateria/i);
    assert.doesNotMatch(JSON.stringify(pt.triptyque.afinador), /bateria/i);
  });
});
