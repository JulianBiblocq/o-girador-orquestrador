/**
 * Extracteur des 12 pôles fonctionnels d'O Girador Organizador
 * et des 8 guides dédiés d'O Girador Mostrador.
 * Source en lecture seule : `../o-girador-organizador/src/config/pole-guides/*.js`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { normalizeRule0Deep } from './rule0Normalizer.mjs';
import { ORGANIZADOR_POLE_DEFINITIONS } from './organizadorPoleDefs.mjs';

function normalizeSingleGuide(id, raw) {
  const frSteps = raw.steps?.fr || raw.etapes || [];
  const ptSteps = raw.steps?.pt || frSteps;
  const steps = frSteps.map((frText, idx) => ({
    id: `${id}-step-${idx + 1}`,
    title: { fr: frText, pt: ptSteps[idx] || frText },
  }));
  return {
    id,
    title: { fr: raw.title?.fr || raw.titre || id, pt: raw.title?.pt || raw.title?.fr || id },
    summary: { fr: raw.description?.fr || '', pt: raw.description?.pt || raw.description?.fr || '' },
    steps,
  };
}

function normalizeDoubleGuide(raw) {
  const base = normalizeSingleGuide(raw.id, raw);
  const memberView = raw.memberGuide
    ? {
        title: { fr: raw.memberGuide.title?.fr || '', pt: raw.memberGuide.title?.pt || '' },
        summary: { fr: raw.memberGuide.summary?.fr || '', pt: raw.memberGuide.summary?.pt || '' },
        sections: (raw.memberGuide.sections || []).map((sec) => ({
          heading: { fr: sec.heading?.fr || '', pt: sec.heading?.pt || '' },
          text: { fr: sec.text?.fr || '', pt: sec.text?.pt || '' },
        })),
      }
    : null;
  const managerView = raw.managerGuide
    ? {
        title: { fr: raw.managerGuide.title?.fr || '', pt: raw.managerGuide.title?.pt || '' },
        roleBadge: { fr: raw.managerGuide.roleBadge?.fr || '', pt: raw.managerGuide.roleBadge?.pt || '' },
        summary: { fr: raw.managerGuide.summary?.fr || '', pt: raw.managerGuide.summary?.pt || '' },
        workflowSteps: (raw.managerGuide.workflowSteps || []).map((ws, idx) => ({
          step: ws.step || idx + 1,
          title: { fr: ws.title?.fr || '', pt: ws.title?.pt || '' },
          desc: { fr: ws.desc?.fr || '', pt: ws.desc?.pt || '' },
        })),
      }
    : null;
  return { ...base, memberView, managerView };
}

/**
 * Synchronise les pôles `Organizador` et les guides `Mostrador` vers `src/data/ecosystem/guides/generated/`.
 */
export async function syncOrganizadorPoles({ orquestradorRoot, server }) {
  const guidesDir = path.resolve(orquestradorRoot, '../o-girador-organizador/src/config/pole-guides');
  if (!fs.existsSync(guidesDir)) {
    throw new Error(`Dossier source Organizador introuvable : ${guidesDir}`);
  }

  const outDir = path.resolve(orquestradorRoot, 'src/data/ecosystem/guides/generated');
  fs.mkdirSync(outDir, { recursive: true });

  const organizadorPoles = [];
  for (const poleDef of ORGANIZADOR_POLE_DEFINITIONS) {
    const articles = [];
    for (const src of poleDef.sources) {
      const mod = await server.ssrLoadModule(path.join(guidesDir, src.file));
      const exported = mod[src.exportName];
      if (!exported) {
        throw new Error(`Export manquant "${src.exportName}" dans ${src.file}`);
      }
      if (src.kind === 'double') {
        articles.push(normalizeDoubleGuide(exported));
      } else {
        for (const [key, val] of Object.entries(exported)) {
          articles.push(normalizeSingleGuide(key, val));
        }
      }
    }
    organizadorPoles.push({ id: poleDef.id, title: poleDef.title, articles });
  }

  const cleanPoles = normalizeRule0Deep(organizadorPoles);
  const orgOutPath = path.join(outDir, 'organizadorDeepPoles.json');
  fs.writeFileSync(orgOutPath, JSON.stringify(cleanPoles, null, 2) + '\n', 'utf8');

  const vit1 = await server.ssrLoadModule(path.join(guidesDir, 'vitrineGuidesPart1.js'));
  const vit2 = await server.ssrLoadModule(path.join(guidesDir, 'vitrineGuidesPart2.js'));
  const rawMostrador = { ...(vit1.vitrineGuidesPart1 || {}), ...(vit2.vitrineGuidesPart2 || {}) };
  const mostradorArticles = normalizeRule0Deep(
    Object.entries(rawMostrador).map(([key, val]) => normalizeSingleGuide(key, val))
  );
  const mosOutPath = path.join(outDir, 'mostradorSourceGuides.json');
  fs.writeFileSync(mosOutPath, JSON.stringify(mostradorArticles, null, 2) + '\n', 'utf8');

  return {
    poleCount: cleanPoles.length,
    organizadorGuideCount: cleanPoles.reduce((sum, p) => sum + p.articles.length, 0),
    mostradorGuideCount: mostradorArticles.length,
    orgOutRel: path.relative(orquestradorRoot, orgOutPath),
    mosOutRel: path.relative(orquestradorRoot, mosOutPath),
  };
}
