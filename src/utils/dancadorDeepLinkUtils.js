/**
 * Constructeurs purs de chemins profonds SSO vers Dançador depuis l'espace client Orquestrador.
 */

export function buildDancadorCatalogPath() {
  return '/?from=orquestrador';
}

export function buildDancadorChoreoEditPath(item) {
  const choreoId = typeof item?.id === 'string' ? item.id.trim() : '';
  if (!choreoId) return buildDancadorCatalogPath();

  const params = new URLSearchParams();
  params.set('mode', 'edit');
  params.set('choreoId', choreoId);

  const presetId = typeof item?.presetId === 'string' ? item.presetId.trim() : '';
  const audioMasterId = typeof item?.audioMasterId === 'string' ? item.audioMasterId.trim() : '';
  if (presetId) {
    params.set('presetId', presetId);
  } else if (audioMasterId) {
    params.set('audioMasterId', audioMasterId);
  }

  params.set('from', 'orquestrador');
  return `/?${params.toString()}`;
}
