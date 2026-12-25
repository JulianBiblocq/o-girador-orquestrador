/**
 * Helpers de libellés et styles d'univers pour AddonsStore (Mode Cliquet).
 */

export function getAddonUniverseBadgeStyle(universeId) {
  switch (universeId) {
    case 'maracatu': return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'batucada': return 'bg-cyan-100 text-cyan-800 border-cyan-200';
    case 'sambareggae': return 'bg-amber-100 text-amber-800 border-amber-200';
    case 'samba': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    case 'capoeira': return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'universal': return 'bg-purple-100 text-purple-800 border-purple-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
}

export function getAddonUniverseName(universeId) {
  switch (universeId) {
    case 'maracatu': return 'Maracatu';
    case 'batucada': return 'Batucada';
    case 'sambareggae': return 'Samba-Reggae';
    case 'samba': return 'Samba';
    case 'capoeira': return 'Capoeira';
    case 'universal': return 'Universel';
    default: return universeId;
  }
}

export function getAddonAppLabel(appId) {
  switch (appId) {
    case 'sequenceur': return 'Sequenciador';
    case 'dancador': return 'Dançador';
    case 'manager': return 'Organizador';
    default: return 'O Girador';
  }
}
