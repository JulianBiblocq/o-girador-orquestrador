/**
 * Orchestrateur léger de synchronisation des guides et du Carnet d'Atelier O Girador.
 * Lit en lecture seule `o-girador-afinador`, `o-girador-organizador` et `o-girador-vocal-lab`
 * puis génère les JSON vérifiés dans `o-girador-orquestrador` (`npm run sync:guides`).
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { syncAfinadorCarnet } from './guide-sync/syncAfinadorCarnet.mjs';
import { syncAfinadorGuide } from './guide-sync/syncAfinadorGuide.mjs';
import { syncOrganizadorPoles } from './guide-sync/syncOrganizadorPoles.mjs';
import { syncOrganizadorGuide } from './guide-sync/syncOrganizadorGuide.mjs';
import { syncMostradorGuide } from './guide-sync/syncMostradorGuide.mjs';
import { syncBulaNotationCarnet } from './guide-sync/syncBulaNotationCarnet.mjs';
import { syncCantadorCarnet } from './guide-sync/syncCantadorCarnet.mjs';
import { syncCantadorGuide } from './guide-sync/syncCantadorGuide.mjs';
import { syncDancadorGuide } from './guide-sync/syncDancadorGuide.mjs';
import { syncSequenciadorGuide } from './guide-sync/syncSequenciadorGuide.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ORQUESTRADOR_ROOT = path.resolve(__dirname, '..');

async function runSync() {
  const server = await createServer({
    configFile: false,
    root: ORQUESTRADOR_ROOT,
    server: {
      middlewareMode: true,
      fs: { allow: [path.resolve(ORQUESTRADOR_ROOT, '..')] },
    },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const afinadorStats = await syncAfinadorCarnet({
      orquestradorRoot: ORQUESTRADOR_ROOT,
      server,
    });
    const afinadorGuideStats = await syncAfinadorGuide({
      orquestradorRoot: ORQUESTRADOR_ROOT,
      server,
    });
    const organizadorStats = await syncOrganizadorPoles({
      orquestradorRoot: ORQUESTRADOR_ROOT,
      server,
    });
    const organizadorGuideStats = await syncOrganizadorGuide({
      orquestradorRoot: ORQUESTRADOR_ROOT,
      server,
    });
    const mostradorGuideStats = await syncMostradorGuide({
      orquestradorRoot: ORQUESTRADOR_ROOT,
      server,
    });
    const bulaStats = await syncBulaNotationCarnet({
      orquestradorRoot: ORQUESTRADOR_ROOT,
      server,
    });
    const cantadorStats = await syncCantadorCarnet({
      orquestradorRoot: ORQUESTRADOR_ROOT,
      server,
    });
    const cantadorGuideStats = await syncCantadorGuide({
      orquestradorRoot: ORQUESTRADOR_ROOT,
      server,
    });
    const dancadorGuideStats = await syncDancadorGuide({
      orquestradorRoot: ORQUESTRADOR_ROOT,
      server,
    });
    const sequenciadorGuideStats = await syncSequenciadorGuide({
      orquestradorRoot: ORQUESTRADOR_ROOT,
      server,
    });

    console.log(
      `[sync:guides] Afinador : ${afinadorStats.articleCount} articles (${afinadorStats.tuningCount} accordage + ${afinadorStats.lutherieCount} lutherie | Chaulage ${afinadorStats.chaulageSteps} étapes, ${afinadorStats.chaulagePhotos} photos) -> ${afinadorStats.outputRel}`
    );
    console.log(
      `[sync:guides] Afinador Guide : ${afinadorGuideStats.poleCount} pôles, ${afinadorGuideStats.cardCount} fiches, ${afinadorGuideStats.verifiedMediaCount} médias HD vérifiés, ${afinadorGuideStats.bridgeCount} ponts -> ${afinadorGuideStats.outputRel}`
    );
    console.log(
      `[sync:guides] Organizador : ${organizadorStats.poleCount} pôles, ${organizadorStats.organizadorGuideCount} guides -> ${organizadorStats.orgOutRel} | Mostrador : ${organizadorStats.mostradorGuideCount} guides -> ${organizadorStats.mosOutRel}`
    );
    console.log(
      `[sync:guides] Organizador Guide : ${organizadorGuideStats.poleCount} pôles, ${organizadorGuideStats.cardCount} fiches, ${organizadorGuideStats.verifiedMediaCount} médias HD Mode Clair vérifiés, ${organizadorGuideStats.bridgeCount} ponts -> ${organizadorGuideStats.outputRel}`
    );
    console.log(
      `[sync:guides] Mostrador Guide : ${mostradorGuideStats.poleCount} pôles, ${mostradorGuideStats.cardCount} fiches, ${mostradorGuideStats.verifiedMediaCount} médias HD Mode Clair vérifiés, ${mostradorGuideStats.bridgeCount} ponts -> ${mostradorGuideStats.outputRel}`
    );
    console.log(
      `[sync:guides] Bula & Notation : ${bulaStats.articleCount} article (${bulaStats.verifiedSymbols} symboles / ${bulaStats.verifiedTechniques} techniques vérifiés) -> ${bulaStats.outputRel}`
    );
    console.log(
      `[sync:guides] Cantador Carnet : ${cantadorStats.articleCount} articles (${cantadorStats.soundCardCount} cartes phonétiques + ${cantadorStats.lexiconCount} entrées lexique) -> ${cantadorStats.outputRel}`
    );
    console.log(
      `[sync:guides] Cantador Guide : ${cantadorGuideStats.poleCount} pôles, ${cantadorGuideStats.cardCount} fiches, ${cantadorGuideStats.verifiedMediaCount} médias HD vérifiés, ${cantadorGuideStats.bridgeCount} ponts -> ${cantadorGuideStats.outputRel}`
    );
    console.log(
      `[sync:guides] Dançador Guide : ${dancadorGuideStats.poleCount} pôles, ${dancadorGuideStats.cardCount} fiches, ${dancadorGuideStats.verifiedMediaCount} médias HD vérifiés, ${dancadorGuideStats.bridgeCount} ponts -> ${dancadorGuideStats.outputRel}`
    );
    console.log(
      `[sync:guides] Sequenciador Guide : ${sequenciadorGuideStats.poleCount} pôles, ${sequenciadorGuideStats.cardCount} fiches, ${sequenciadorGuideStats.verifiedMediaCount} médias HD vérifiés -> ${sequenciadorGuideStats.outputRel}`
    );
  } finally {
    await server.close();
  }
}

runSync().catch((err) => {
  console.error('[sync:guides] Échec de la synchronisation :', err);
  process.exit(1);
});
