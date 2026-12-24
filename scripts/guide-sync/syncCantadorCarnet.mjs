/**
 * Extracteur des articles 18 et 19 du Carnet d'Atelier depuis `o-girador-vocal-lab` (lecture seule).
 * Génère `src/data/ecosystem/carnet/generated/vocalCarnetArticles.json`.
 */

import fs from 'node:fs';
import path from 'node:path';
import {
  buildPortuguesePronunciationArticle,
  buildToadaLexiconArticle,
} from './cantadorCarnetBuilders.mjs';

/**
 * Charge les 6 cartes phonétiques, les traductions FR/PT-BR, la version de grammaire
 * et les 31 entrées uniques des 5 lexiques de `Cantador`.
 */
export async function syncCantadorCarnet({ orquestradorRoot, server }) {
  const vocalSrc = path.resolve(orquestradorRoot, '../o-girador-vocal-lab/src');
  const outputPath = path.resolve(
    orquestradorRoot,
    'src/data/ecosystem/carnet/generated/vocalCarnetArticles.json'
  );

  if (!fs.existsSync(vocalSrc)) {
    throw new Error(`Dossier source Cantador introuvable : ${vocalSrc}`);
  }

  const [
    cardsMod,
    trFrMod,
    trBrMod,
    grammarMod,
    orixasMod,
    maracatuMod,
    nordesteMod,
    instrumentsMod,
    technicalMod,
  ] = await Promise.all([
    server.ssrLoadModule(path.join(vocalSrc, 'data/portugueseSoundCards.ts')),
    server.ssrLoadModule(path.join(vocalSrc, 'i18n/treinoSubTranslationsFr.ts')),
    server.ssrLoadModule(path.join(vocalSrc, 'i18n/treinoSubTranslationsBr.ts')),
    server.ssrLoadModule(path.join(vocalSrc, 'utils/vocalGrammarV2.ts')),
    server.ssrLoadModule(path.join(vocalSrc, 'i18n/lexicon/orixasYorubaLexicon.ts')),
    server.ssrLoadModule(path.join(vocalSrc, 'i18n/lexicon/maracatuYorubaLexicon.ts')),
    server.ssrLoadModule(path.join(vocalSrc, 'i18n/lexicon/nordesteRitmoLexicon.ts')),
    server.ssrLoadModule(path.join(vocalSrc, 'i18n/lexicon/instrumentsVozLexicon.ts')),
    server.ssrLoadModule(path.join(vocalSrc, 'i18n/lexicon/technicalVocalLexicon.ts')),
  ]);

  const soundCards = cardsMod.PORTUGUESE_SOUND_CARDS || [];
  if (soundCards.length !== 6) {
    throw new Error(`Attendu 6 cartes phonétiques, reçu ${soundCards.length}`);
  }

  const grammarVersion = grammarMod.VOCAL_GRAMMAR_VERSION;
  if (grammarVersion !== 2) {
    throw new Error(`Attendu VOCAL_GRAMMAR_VERSION === 2, reçu ${grammarVersion}`);
  }

  // Déduplication par `id` (`maracatuYorubaLexicon` ré-exporte déjà `orixasYorubaLexicon`)
  const rawEntries = [
    ...(orixasMod.ORIXAS_YORUBA_LEXICON || []),
    ...(maracatuMod.MARACATU_YORUBA_LEXICON || []),
    ...(nordesteMod.NORDESTE_RITMO_LEXICON || []),
    ...(instrumentsMod.INSTRUMENTS_VOZ_LEXICON || []),
    ...(technicalMod.TECHNICAL_VOCAL_LEXICON || []),
  ];
  const uniqueMap = new Map();
  for (const item of rawEntries) {
    if (item?.id && !uniqueMap.has(item.id)) {
      uniqueMap.set(item.id, item);
    }
  }
  const uniqueEntries = Array.from(uniqueMap.values());
  if (uniqueEntries.length !== 31) {
    throw new Error(`Attendu 31 entrées de lexique uniques, reçu ${uniqueEntries.length}`);
  }

  const article18 = buildPortuguesePronunciationArticle({
    soundCards,
    trFr: trFrMod.treinoSubTranslationsFr,
    trBr: trBrMod.treinoSubTranslationsBr,
    grammarVersion,
  });

  const article19 = buildToadaLexiconArticle({ entries: uniqueEntries });
  const payload = [article18, article19];

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  return {
    articleCount: payload.length,
    soundCardCount: soundCards.length,
    lexiconCount: uniqueEntries.length,
    outputRel: path.relative(orquestradorRoot, outputPath),
  };
}
