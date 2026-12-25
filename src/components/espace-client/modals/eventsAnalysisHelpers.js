/**
 * Helpers purs pour EventsAnalysisModal (catégorisation et date d'événement).
 */

export function getEventTypeBadgeColor(type) {
  const t = type?.toLowerCase() || '';
  if (t.includes('prestation') || t.includes('concert')) return 'bg-orange-100 text-orange-800 border-orange-200';
  if (t.includes('répétition') || t.includes('repetition') || t.includes('ensaio')) return 'bg-blue-100 text-blue-800 border-blue-200';
  if (t.includes('réunion') || t.includes('reunion') || t.includes('ag')) return 'bg-purple-100 text-purple-800 border-purple-200';
  if (t.includes('atelier') || t.includes('workshop')) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
  return 'bg-gray-100 text-gray-800 border-gray-200';
}

export function extractEventDateString(evt) {
  if (evt?.date && typeof evt.date.toDate === 'function') {
    return evt.date.toDate().toLocaleDateString('en-CA');
  }
  if (evt?.date && typeof evt.date === 'string') {
    return evt.date.split('T')[0];
  }
  if (evt?.dateString) {
    return evt.dateString.split('T')[0];
  }
  return '';
}
