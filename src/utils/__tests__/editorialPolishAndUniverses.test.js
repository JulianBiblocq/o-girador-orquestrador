import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  PILOT_TOOLS,
  PILOT_UNIVERSES,
  normalizePilotUniverseForFirestore,
  buildPilotMessageWithUniverse,
} from '../../components/pilot/pilotFormConstants.js';
import { UNIVERSE_LABELS } from '../../data/ecosystem/universeVocabulary.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '../../..');

function collectLeafKeys(obj, prefix = '', acc = []) {
  for (const [key, value] of Object.entries(obj || {})) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      collectLeafKeys(value, fullKey, acc);
    } else {
      acc.push(fullKey);
    }
  }
  return acc.sort();
}

describe('Finitions Visuelles & Éditoriales Orquestrador — Contrats UI, Univers & Formulaire', () => {
  it('assure la parité stricte 1:1 FR | PT-BR et zéro formulation obsolète ou étoile ✨', () => {
    const frRaw = fs.readFileSync(path.join(repoRoot, 'src/locales/fr.json'), 'utf8');
    const ptRaw = fs.readFileSync(path.join(repoRoot, 'src/locales/pt-BR.json'), 'utf8');
    const universRaw = fs.readFileSync(path.join(repoRoot, 'src/data/univers.json'), 'utf8');
    const newsletterSrc = fs.readFileSync(path.join(repoRoot, 'src/components/NewsletterSection.jsx'), 'utf8');

    const fr = JSON.parse(frRaw);
    const pt = JSON.parse(ptRaw);
    assert.deepEqual(collectLeafKeys(fr), collectLeafKeys(pt));

    for (const [label, blob] of [
      ['fr.json', frRaw],
      ['pt-BR.json', ptRaw],
      ['univers.json', universRaw],
      ['NewsletterSection.jsx', newsletterSrc],
    ]) {
      assert.doesNotMatch(blob, /Batucada\s+festiv[ea]/i, `Formulation obsolète dans ${label}`);
      assert.doesNotMatch(blob, /les\s+nouveaux\s+toadas/i, `Faute lexicale dans ${label}`);
      assert.equal(blob.includes('\u2728'), false, `Symbole étoile interdit dans ${label}`);
    }

    assert.equal(fr.newsletter.title, "Lettre d'atelier O Girador");
    assert.equal(
      fr.newsletter.subtitle,
      'Nouvelles fiches de lutherie, rythmes partagés et évolutions des outils (envoi ponctuel, sans spam).',
    );
    assert.equal(pt.newsletter.title, 'Boletim da oficina O Girador');
    assert.equal(
      pt.newsletter.subtitle,
      'Novas fichas de luthieria, ritmos compartilhados e novidades das ferramentas (envio pontual, sem spam).',
    );
    assert.equal(newsletterSrc.includes('Sparkles'), false);
    assert.match(newsletterSrc, /py-6/);
    assert.match(newsletterSrc, /max-w-5xl/);
  });

  it('applique les intitulés officiels des 5 univers (FR | PT-BR) et maracatu seul actif', () => {
    const fr = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/locales/fr.json'), 'utf8'));
    const pt = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/locales/pt-BR.json'), 'utf8'));
    const univers = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/data/univers.json'), 'utf8'));

    const activeUniverses = univers.universes.filter((u) => u.status === 'active').map((u) => u.id);
    const comingSoonUniverses = univers.universes
      .filter((u) => u.status === 'coming_soon')
      .map((u) => u.id)
      .sort();

    assert.deepEqual(activeUniverses, ['maracatu']);
    assert.deepEqual(comingSoonUniverses, ['batucada', 'capoeira', 'samba', 'sambareggae']);

    assert.equal(fr.universes.maracatu.name, 'Maracatu de Baque Virado');
    assert.equal(pt.universes.maracatu.name, 'Maracatu de Baque Virado');
    assert.equal(fr.universes.batucada.name, 'Batucada');
    assert.equal(pt.universes.batucada.name, 'Bloco de Rua');
    assert.equal(fr.universes.samba.name, 'Bateria de Samba');
    assert.equal(pt.universes.samba.name, 'Bateria de Samba');
    assert.equal(fr.universes.sambareggae.name, 'Samba-Reggae & Blocos Afro');
    assert.equal(pt.universes.sambareggae.name, 'Samba-Reggae & Blocos Afro');
    assert.equal(fr.universes.capoeira.name, 'Capoeira');
    assert.equal(pt.universes.capoeira.name, 'Capoeira');

    assert.equal(fr.universes.maracatu.badge, 'Actif');
    assert.equal(pt.universes.maracatu.badge, 'Ativo');
    for (const id of ['batucada', 'samba', 'sambareggae', 'capoeira']) {
      assert.equal(fr.universes[id].badge, 'Bientôt');
      assert.equal(pt.universes[id].badge, 'Em breve');
    }

    assert.equal(UNIVERSE_LABELS.batucada.fr, 'Batucada');
    assert.equal(UNIVERSE_LABELS.batucada.pt, 'Bloco de Rua');
    assert.equal(UNIVERSE_LABELS.samba.fr, 'Bateria de Samba');
    assert.equal(UNIVERSE_LABELS.samba.pt, 'Bateria de Samba');
  });

  it('inclut Dançador dans le formulaire pilote, corrige Taille du groupe et respecte le contrat Firestore', () => {
    const fr = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/locales/fr.json'), 'utf8'));
    const pt = JSON.parse(fs.readFileSync(path.join(repoRoot, 'src/locales/pt-BR.json'), 'utf8'));
    const toolsGridSrc = fs.readFileSync(
      path.join(repoRoot, 'src/components/pilot/PilotAccessToolsRgpd.jsx'),
      'utf8',
    );

    assert.ok(PILOT_TOOLS.includes('dancador'));
    assert.deepEqual(PILOT_TOOLS, [
      'organizador_mostrador',
      'sequenciador',
      'cantador',
      'afinador',
      'dancador',
    ]);
    assert.equal(fr.pilotForm.tools.dancador, 'Dançador');
    assert.equal(pt.pilotForm.tools.dancador, 'Dançador');
    assert.equal(fr.pilotForm.groupSizeLabel, 'Taille du groupe *');
    assert.equal(pt.pilotForm.groupSizeLabel, 'Tamanho do grupo *');
    assert.match(toolsGridSrc, /lg:grid-cols-5/);

    const allowedFirestoreUniverses = new Set([
      'maracatu',
      'batucada_samba',
      'sambareggae',
      'capoeira',
      'fanfare_other',
    ]);
    for (const uni of PILOT_UNIVERSES) {
      assert.ok(allowedFirestoreUniverses.has(normalizePilotUniverseForFirestore(uni)));
    }
    assert.equal(buildPilotMessageWithUniverse('samba', 'Bonjour'), '[Univers : Bateria de Samba] Bonjour');
    assert.equal(buildPilotMessageWithUniverse('batucada', ''), '[Univers : Batucada]');
  });

  it('épure HeaderDesktopNav, masque PublicReviewsSection à vide et garde Catalogue partagé accessible', () => {
    const desktopNavSrc = fs.readFileSync(
      path.join(repoRoot, 'src/components/header/HeaderDesktopNav.jsx'),
      'utf8',
    );
    const heroSrc = fs.readFileSync(path.join(repoRoot, 'src/components/HeroSection.jsx'), 'utf8');
    const footerSrc = fs.readFileSync(path.join(repoRoot, 'src/components/Footer.jsx'), 'utf8');
    const mobileDrawerSrc = fs.readFileSync(
      path.join(repoRoot, 'src/components/header/HeaderMobileDrawer.jsx'),
      'utf8',
    );
    const reviewsSrc = fs.readFileSync(path.join(repoRoot, 'src/components/PublicReviewsSection.jsx'), 'utf8');

    assert.equal(desktopNavSrc.includes('AxePointsBadge'), false);
    assert.equal(desktopNavSrc.includes('header.applications'), false);
    assert.equal(desktopNavSrc.includes('header.carnet'), false);
    assert.equal(desktopNavSrc.includes('header.catalogue'), false);
    assert.equal(desktopNavSrc.includes('header.equipGroup'), false);
    assert.match(desktopNavSrc, /showAddons\s*=\s*hubSettings\?\.showAddons === true/);

    assert.ok(heroSrc.includes('/catalogue-public'));
    assert.ok(footerSrc.includes('/catalogue-public'));
    assert.ok(mobileDrawerSrc.includes('/catalogue-public'));
    assert.match(reviewsSrc, /if \(loading \|\| reviews\.length === 0\)\s*\{\s*return null;\s*\}/);
  });
});
