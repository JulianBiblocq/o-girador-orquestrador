/**
 * Filtrage des ressources éligibles à la file de modération communautaire :
 * exclut les comptes-rendus internes et les documents/modèles privés sans statut éditorial.
 */

export function isPrivateReportDocument(docData) {
  if (!docData || typeof docData !== 'object') return false;
  const typeVal = String(docData.type || '').trim().toLowerCase();
  const catVal = String(docData.categorie || docData.categoryId || '').trim().toLowerCase();
  return typeVal === 'report' || catVal === 'comptesrendus';
}

export function resolveModerationStatus(collectionName, docData) {
  if (collectionName === 'documents' && isPrivateReportDocument(docData)) {
    return 'private';
  }
  const rawStatus =
    typeof docData?.publicationStatus === 'string' ? docData.publicationStatus.trim() : '';
  if (rawStatus.length > 0) {
    return rawStatus;
  }
  if (docData?.isPublic === true) {
    return 'published';
  }
  return 'private';
}
