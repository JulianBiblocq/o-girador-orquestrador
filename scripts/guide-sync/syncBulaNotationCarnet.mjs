/**
 * Extracteur du 17e article bilingue du Carnet d'Atelier :
 * « Lire une Bula & tablature percussions brésiliennes ».
 * Sources en lecture seule : `../o-girador-organizador/src/utils/percussion-score/`.
 */

import fs from 'node:fs';
import path from 'node:path';
import { buildBulaNotationArticle } from './bulaNotationArticleBuilder.mjs';

const CANONICAL_STROKES_TO_VERIFY = Object.freeze([
  ['marcante', 'D'],
  ['marcante', 'd'],
  ['marcante', 'E'],
  ['marcante', 'A'],
  ['marcante', 'I'],
  ['marcante', 'X'],
  ['marcante', 'C'],
  ['caixa', 'D'],
  ['caixa', 'd'],
  ['caixa', 'E'],
  ['caixa', 'A'],
  ['caixa', 'a'],
  ['caixa', 'F'],
  ['caixa', 'R'],
  ['gongue', 'G'],
  ['gongue', 'A'],
  ['gongue', 'M'],
  ['agbe', 'E'],
  ['agbe', 'D'],
  ['agbe', 'S'],
  ['agbe', 'V'],
  ['mineiro', 'P'],
  ['mineiro', 'L'],
  ['mineiro', 'T'],
  ['timbal', 'G'],
  ['timbal', 'D'],
  ['timbal', 'P'],
  ['timbal', 'O'],
  ['timbal', 'S'],
  ['timbal', 'T'],
  ['timbal', 'C'],
  ['apito', 'C'],
  ['apito', 'L'],
  ['apito', 'l'],
  ['apito', '/'],
  ['apito', '.'],
  ['caixa', 'B'],
  ['caixa', 'b'],
]);

/**
 * Lit les tables canoniques de notation d'`o-girador-organizador` et génère
 * `src/data/ecosystem/carnet/generated/notationCarnetArticles.json`.
 */
export async function syncBulaNotationCarnet({ orquestradorRoot, server }) {
  const scoreDir = path.resolve(
    orquestradorRoot,
    '../o-girador-organizador/src/utils/percussion-score'
  );
  const outputPath = path.resolve(
    orquestradorRoot,
    'src/data/ecosystem/carnet/generated/notationCarnetArticles.json'
  );

  if (!fs.existsSync(scoreDir)) {
    throw new Error(`Dossier source percussion-score introuvable : ${scoreDir}`);
  }

  const strokeMod = await server.ssrLoadModule(path.join(scoreDir, 'percussionStrokeTable.js'));
  const labelsMod = await server.ssrLoadModule(path.join(scoreDir, 'percussionBulaLabels.js'));

  const resolveStroke = strokeMod.resolvePercussionStroke;
  const techLabel = labelsMod.getTechniqueBulaLabel;
  const equipLabel = labelsMod.getAlfaiaEquipmentLabel;
  const timbalHandFr = labelsMod.getTimbalHandLegend('fr');
  const timbalHandPt = labelsMod.getTimbalHandLegend('pt');

  // Vérifie chaque symbole canonique via le vrai moteur de résolution
  const verifiedTechniques = new Set();
  for (const [instrumentId, symbol] of CANONICAL_STROKES_TO_VERIFY) {
    const descriptor = resolveStroke(instrumentId, symbol, { volume: 90 });
    if (!descriptor || !descriptor.techniqueId) {
      throw new Error(`Symbole percussif invalide : ${instrumentId}/${symbol}`);
    }
    verifiedTechniques.add(descriptor.techniqueId);
  }

  const article = buildBulaNotationArticle({
    techLabel,
    equipLabel,
    timbalHandFr,
    timbalHandPt,
    verifiedSymbolsCount: CANONICAL_STROKES_TO_VERIFY.length,
  });

  const payload = [article];
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');

  return {
    articleCount: payload.length,
    verifiedSymbols: CANONICAL_STROKES_TO_VERIFY.length,
    verifiedTechniques: verifiedTechniques.size,
    outputRel: path.relative(orquestradorRoot, outputPath),
  };
}
