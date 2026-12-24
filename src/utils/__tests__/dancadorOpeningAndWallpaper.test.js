import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SHOW_DANCADOR } from '../../constants/featureFlags.js';
import {
  DEFAULT_ECOSYSTEM_ACCESS,
  ECOSYSTEM_APPS_REGISTRY,
  getEcosystemUrl,
} from '../../constants/ecosystemUrls.js';
import {
  buildDancadorCatalogPath,
  buildDancadorChoreoEditPath,
} from '../dancadorDeepLinkUtils.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');

describe('Ouverture publique Dançador & Papier peint Cordel (Orquestrador)', () => {
  it('active SHOW_DANCADOR et aligne le registre, le défaut d’accès et l’URL de production', () => {
    assert.equal(SHOW_DANCADOR, true);
    assert.equal(DEFAULT_ECOSYSTEM_ACCESS.dancador, true);
    assert.deepEqual(ECOSYSTEM_APPS_REGISTRY.dancador, {
      key: 'dancador',
      label: 'Dançador',
      port: 5176,
      enabled: true,
      comingSoon: false,
    });
    assert.equal(getEcosystemUrl('dancador'), 'https://dancador.o-girador.com');
  });

  it('déclare Dançador dans les 5 univers de univers.json (incluant samba)', () => {
    const univers = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/data/univers.json'), 'utf8'));
    for (const uId of ['maracatu', 'batucada', 'sambareggae', 'samba', 'capoeira']) {
      const entry = univers.universes.find((u) => u.id === uId);
      assert.ok(entry, `Univers manquant : ${uId}`);
      const dancadorApp = entry.applications.find((a) => a.id === 'dancador');
      assert.ok(dancadorApp, `Application dancador manquante dans ${uId}`);
      assert.equal(dancadorApp.url, 'https://dancador.o-girador.com');
    }
  });

  it('met à jour TriptychCard (sans Three.js, avec ouverture directe) et les locales FR | PT-BR', () => {
    const cardSrc = fs.readFileSync(path.join(repoRoot, 'src/components/ui/TriptychCard.jsx'), 'utf8');
    assert.equal(cardSrc.includes('Three.js'), false);
    assert.ok(cardSrc.includes("t('triptyque.dancador.techStack')"));
    assert.ok(cardSrc.includes("t('triptyque.dancador.openBtn')"));
    assert.ok(cardSrc.includes("getEcosystemUrl('dancador')"));

    const fr = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/locales/fr.json'), 'utf8'));
    const pt = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/locales/pt-BR.json'), 'utf8'));
    assert.ok(fr.triptyque.dancador.techStack && pt.triptyque.dancador.techStack);
    assert.ok(fr.triptyque.dancador.openBtn && pt.triptyque.dancador.openBtn);
  });

  it('supprime tout cursor-not-allowed dans DancadorView et câble les deep-links SSO', () => {
    const viewSrc = fs.readFileSync(
      path.join(repoRoot, 'src/components/espace-client/views/DancadorView.jsx'),
      'utf8'
    );
    assert.equal(viewSrc.includes('cursor-not-allowed'), false);
    assert.ok(viewSrc.includes('buildDancadorCatalogPath'));
    assert.ok(viewSrc.includes('buildDancadorChoreoEditPath'));

    assert.equal(buildDancadorCatalogPath(), '/?from=orquestrador');
    assert.equal(buildDancadorChoreoEditPath(null), '/?from=orquestrador');
    assert.equal(
      buildDancadorChoreoEditPath({ id: 'ch-1', presetId: 'pre-9' }),
      '/?mode=edit&choreoId=ch-1&presetId=pre-9&from=orquestrador'
    );
    assert.equal(
      buildDancadorChoreoEditPath({ id: 'ch-2', audioMasterId: 'aud-4' }),
      '/?mode=edit&choreoId=ch-2&audioMasterId=aud-4&from=orquestrador'
    );
  });

  it('active dancador par défaut dans AssociationModal', () => {
    const modalSrc = fs.readFileSync(path.join(repoRoot, 'src/components/admin/AssociationModal.jsx'), 'utf8');
    assert.ok(modalSrc.includes('afinador: Boolean(DEFAULT_ECOSYSTEM_ACCESS.afinador), dancador: true'));
    assert.equal(modalSrc.includes('initialData.appAccess?.dancador ?? false'), false);
  });

  it('installe les 3 textures Cordel, le CSS et le montage dans App.jsx avec .paper-texture transparent', () => {
    for (const file of [
      'pattern-maracatu-damas.svg',
      'pattern-maracatu-gravure.svg',
      'pattern-maracatu-rosace.svg',
    ]) {
      assert.equal(fs.existsSync(path.join(repoRoot, 'public/textures', file)), true, `Texture manquante : ${file}`);
    }

    const css = fs.readFileSync(path.join(repoRoot, 'src/styles/orquestrador-wallpaper.css'), 'utf8');
    assert.ok(css.includes('.orquestrador-wallpaper-layer'));
    assert.ok(css.includes('opacity: 0.12;'));
    assert.ok(css.includes("mask-image: url('/textures/pattern-maracatu-damas.svg');"));
    assert.ok(css.includes('@media print'));

    const mainSrc = fs.readFileSync(path.join(repoRoot, 'src/main.jsx'), 'utf8');
    assert.ok(mainSrc.includes("./styles/orquestrador-wallpaper.css"));

    const appSrc = fs.readFileSync(path.join(repoRoot, 'src/App.jsx'), 'utf8');
    assert.ok(appSrc.includes('orquestrador-wallpaper-layer'));
    assert.ok(appSrc.includes('relative isolate min-h-screen'));
    assert.ok(appSrc.includes('relative z-10'));

    const indexCss = fs.readFileSync(path.join(repoRoot, 'src/index.css'), 'utf8');
    assert.match(indexCss, /\.paper-texture\s*\{\s*background-color:\s*transparent;\s*background-image:\s*none;\s*\}/);
  });
});
