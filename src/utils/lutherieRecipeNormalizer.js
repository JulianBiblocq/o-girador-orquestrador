/**
 * Normalisation pure des 2 formats publics de fiches de lutherie :
 * - `/documents` (`TutosFabrication` / `type: 'fabrication'`, HTML TipTap nettoyé sans script)
 * - `/instrument_models` (`parts[]` et `chapitres[]`, sans aucune donnée privée de stock)
 */

import { stripHtmlToParagraphs, toCleanList } from './lutherieHtmlUtils.js';

export { stripHtmlToParagraphs };

/** Indique si un document `/documents` relève de la lutherie (hors CR et costumerie). */
export function isLutherieDocument(docData) {
  if (!docData || typeof docData !== 'object') return false;
  const typeVal = String(docData.type || docData.typeDoc || '').toLowerCase();
  const catVal = String(docData.categorie || '').toLowerCase();
  const domVal = String(docData.domaine || docData.domain || '').toLowerCase();
  const themeVal = String(docData.theme || docData.themeCulture || '').toLowerCase();
  if (typeVal === 'report' || catVal === 'comptesrendus') return false;
  if (domVal === 'costumerie' || themeVal === 'couture' || typeVal === 'patron_costume') return false;
  return (
    docData.categoryId === 'TutosFabrication' ||
    docData.categorie === 'TutosFabrication' ||
    docData.categorie === 'Tutos Fabrication' ||
    typeVal === 'fabrication' ||
    domVal === 'lutherie'
  );
}

/** Normalise un document `/documents` ou `/instrument_models` en fiche pédagogique publique. */
export function normalizeLutherieRecipe(raw = {}, sourceKind = 'doc') {
  const kind = sourceKind === 'model' ? 'model' : 'doc';
  const id = String(raw.id || '').trim();
  const queryKey = `${kind}_${id}`;
  const title = String(raw.titre || raw.nom || raw.title || 'Fiche de lutherie').trim();
  const instrument = String(raw.instrumentConcerne || raw.type || raw.familleInstrument || '').trim();
  const authorName = String(raw.authorName || raw.auteur || raw.createur || 'Association O Girador').trim();
  const summaryParagraphs = [
    ...stripHtmlToParagraphs(raw.contenuFabrication || raw.description || ''),
    ...stripHtmlToParagraphs(raw.anecdote || ''),
  ];

  const steps = kind === 'doc'
    ? (Array.isArray(raw.etapesFabrication) ? raw.etapesFabrication : []).map((step, idx) => ({
        title: String(step?.sousTitre || step?.titre || `Étape ${idx + 1}`).trim(),
        paragraphs: stripHtmlToParagraphs(step?.description || ''),
      }))
    : (Array.isArray(raw.chapitres) ? raw.chapitres : []).map((ch, idx) => ({
        title: String(ch?.titre || ch?.nom || `Chapitre ${idx + 1}`).trim(),
        paragraphs: stripHtmlToParagraphs(ch?.description || ch?.contenu || ''),
      }));

  const parts = kind === 'model' && Array.isArray(raw.parts)
    ? raw.parts.map((part, idx) => ({
        name: String(part?.nom || part?.name || `Pièce ${idx + 1}`).trim(),
        category: String(part?.categorie || part?.type || '').trim(),
        dimensions: String(part?.dimensions || part?.taille || '').trim(),
        paragraphs: stripHtmlToParagraphs(part?.description || part?.notes || ''),
      }))
    : [];

  const lexique = Array.isArray(raw.notesLexique)
    ? raw.notesLexique.map((n) => ({
        term: String(n?.mot || '').trim(),
        definition: String(n?.explication || '').trim(),
      })).filter((n) => n.term || n.definition)
    : stripHtmlToParagraphs(raw.notesLexique || '').map((line) => ({ term: '', definition: line }));

  return {
    id,
    sourceKind: kind,
    queryKey,
    title,
    instrument,
    universeId: raw.universeId || '',
    authorName,
    authorGroupId: raw.authorGroupId || '',
    summaryParagraphs,
    materials: toCleanList(raw.materielRequis || raw.materiaux),
    tools: toCleanList(raw.outilsNecessaires || raw.outils),
    steps,
    parts,
    lexique,
    patronUrl: typeof raw.patronUrl === 'string' && raw.patronUrl.trim() ? raw.patronUrl.trim() : null,
    mediaUrl: typeof raw.visuelAnimeUrl === 'string' && raw.visuelAnimeUrl.trim() ? raw.visuelAnimeUrl.trim() : null,
    difficulty: String(raw.difficulte || raw.difficulty || '').trim(),
    estimatedTime: String(raw.temps || raw.estimatedTime || raw.duree || '').trim(),
    canonicalUrl: `https://www.o-girador.com/?lutherie=${encodeURIComponent(queryKey)}`,
    afinadorUrl: `https://afinador.o-girador.com/?lutherie=${encodeURIComponent(queryKey)}`,
    organizadorUrl: 'https://organizador.o-girador.com/',
  };
}
