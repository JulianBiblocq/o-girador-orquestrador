/**
 * Script reproductible de synchronisation du « Carnet d'Atelier & Culture »
 * depuis les sources en lecture seule d'O Girador Afinador (`../o-girador-afinador/src/atelier/`).
 *
 * Exécution : `npm run sync:guides`
 * Sortie : `src/data/ecosystem/carnet/generated/afinadorCarnetArticles.json`
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import {
  CHAULAGE_ILLUSTRATED_STEPS,
  CHAULAGE_SAFETY_WARNING,
} from './lib/chaulagePhotoSteps.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ORQUESTRADOR_ROOT = path.resolve(__dirname, '..');
const AFINADOR_ATELIER_DIR = path.resolve(ORQUESTRADOR_ROOT, '../o-girador-afinador/src/atelier');
const OUTPUT_PATH = path.resolve(
  ORQUESTRADOR_ROOT,
  'src/data/ecosystem/carnet/generated/afinadorCarnetArticles.json'
);

const SAFETY_WARNINGS_BY_ID = Object.freeze({
  'chauler-peau-naturelle-comparatif': CHAULAGE_SAFETY_WARNING,
  'cloche-gongue-agogo-limage': {
    fr: 'Action irréversible sur acier : ne limez jamais le pli ni le dôme d’une cloche, travaillez uniquement sur la lèvre libre en mors doux et laissez refroidir le fer au moins 30 secondes avant chaque mesure.',
    pt: 'Ação irreversível no aço: nunca lime a dobra ou o corpo da campânula, trabalhe somente na borda livre em morsa protegida e deixe o ferro esfriar por pelo menos 30 segundos antes de cada medição.',
  },
  'accordage-au-feu-afinacao-fogo': {
    fr: 'Sécurité thermique : chauffez toujours à distance en tournant constamment le fût (jamais de flamme directe sur la peau), travaillez en extérieur dégagé et attendez 30 s à 2 min hors foyer avant mesure.',
    pt: 'Segurança térmica: aqueça sempre à distância girando o casco sem parar (nunca com chama direta no couro), em área externa ventilada, e aguarde 30 s a 2 min longe do fogo antes de medir.',
  },
});

function inferUniverseId(article) {
  const id = String(article.id || '');
  const cats = new Set(article.relatedCatalogIds || []);
  if (id.includes('berimbau') || id.includes('atabaque') || cats.has('berimbau')) {
    return 'capoeira';
  }
  if (id.includes('alfaia') || id.includes('chauler-peau')) {
    return 'maracatu';
  }
  if (id.includes('cuica') || id.includes('repinique') || id.includes('pandeiro')) {
    return 'samba';
  }
  return 'all';
}

function normalizeStep(step) {
  const out = {
    id: step.id,
    title: { fr: step.title.fr, pt: step.title.pt },
    body: { fr: step.body.fr, pt: step.body.pt },
  };
  if (step.tip) {
    out.tip = { fr: step.tip.fr, pt: step.tip.pt };
  }
  if (step.diagramId) {
    out.diagramId = step.diagramId;
  }
  if (typeof step.diagramLugCount === 'number') {
    out.diagramLugCount = step.diagramLugCount;
  }
  if (Array.isArray(step.photos) && step.photos.length > 0) {
    out.photos = step.photos;
  }
  return out;
}

function normalizeExamplesTable(table) {
  if (!table) return null;
  return {
    title: { fr: table.title.fr, pt: table.title.pt },
    note: { fr: table.note.fr, pt: table.note.pt },
    rows: (table.rows || []).map((row) => ({
      instrument: { fr: row.instrument.fr, pt: row.instrument.pt },
      batterNote: { fr: row.batterNote.fr, pt: row.batterNote.pt },
      resonantNote: { fr: row.resonantNote.fr, pt: row.resonantNote.pt },
      interval: { fr: row.interval.fr, pt: row.interval.pt },
      character: { fr: row.character.fr, pt: row.character.pt },
    })),
  };
}

function mapAtelierArticle(article, resolveTuningPuzzle) {
  const category = article.category === 'tuning_guide' ? 'tuning' : 'lutherie';
  const isChaulage = article.id === 'chauler-peau-naturelle-comparatif';

  let steps;
  if (isChaulage) {
    steps = CHAULAGE_ILLUSTRATED_STEPS.map(normalizeStep);
  } else if (article.defaultPuzzleContext) {
    steps = resolveTuningPuzzle(article.defaultPuzzleContext, 'new_head').map(normalizeStep);
  } else {
    steps = (article.steps || []).map(normalizeStep);
  }

  return {
    id: article.id,
    category,
    relatedAppSlug: 'afinador',
    locales: ['fr', 'pt-BR'],
    seoVerified: true,
    universeId: inferUniverseId(article),
    sourceType: 'official',
    authorAttribution: null,
    slugs: {
      fr: article.slugFr,
      pt: article.slugPt,
    },
    title: {
      fr: article.title.fr,
      pt: article.title.pt,
    },
    subtitle: {
      fr: article.subtitle.fr,
      pt: article.subtitle.pt,
    },
    summary: {
      fr: article.summary.fr,
      pt: article.summary.pt,
    },
    seo: {
      fr: {
        title: article.seoTitle.fr,
        description: article.seoDescription.fr,
      },
      pt: {
        title: article.seoTitle.pt,
        description: article.seoDescription.pt,
      },
    },
    diagramId: article.diagramId || null,
    safetyWarning: SAFETY_WARNINGS_BY_ID[article.id] || null,
    examplesTable: normalizeExamplesTable(article.examplesTable),
    steps,
  };
}

async function runSync() {
  if (!fs.existsSync(AFINADOR_ATELIER_DIR)) {
    throw new Error(`Dossier source Afinador introuvable : ${AFINADOR_ATELIER_DIR}`);
  }

  const server = await createServer({
    configFile: false,
    root: ORQUESTRADOR_ROOT,
    server: { middlewareMode: true, fs: { allow: [path.resolve(ORQUESTRADOR_ROOT, '..')] } },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const registryMod = await server.ssrLoadModule(
      path.join(AFINADOR_ATELIER_DIR, 'atelierRegistry.ts')
    );
    const puzzleMod = await server.ssrLoadModule(
      path.join(AFINADOR_ATELIER_DIR, 'puzzle/resolveTuningPuzzle.ts')
    );

    const tuning = registryMod.TUNING_GUIDE_ARTICLES || [];
    const lutherie = registryMod.LUTHERIE_ARTICLES || [];
    const allRaw = [...tuning, ...lutherie];

    const articles = allRaw.map((item) =>
      mapAtelierArticle(item, puzzleMod.resolveTuningPuzzle)
    );

    fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(articles, null, 2) + '\n', 'utf8');

    const chaulage = articles.find((a) => a.id === 'chauler-peau-naturelle-comparatif');
    const photoCount = (chaulage?.steps || []).reduce(
      (sum, st) => sum + (Array.isArray(st.photos) ? st.photos.length : 0),
      0
    );

    console.log(
      `[sync:guides] ${articles.length} articles synchronisés (${tuning.length} accordage + ${lutherie.length} lutherie) | Chaulage : ${chaulage?.steps.length || 0} étapes, ${photoCount} photos -> ${path.relative(ORQUESTRADOR_ROOT, OUTPUT_PATH)}`
    );
  } finally {
    await server.close();
  }
}

runSync().catch((err) => {
  console.error('[sync:guides] Échec de la synchronisation :', err);
  process.exit(1);
});
