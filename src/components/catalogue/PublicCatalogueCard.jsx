import React from 'react';
import { Music, Activity, BookOpen, Hammer, Download } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

const UNIVERSE_GRADIENTS = {
  maracatu: 'from-amber-600 to-orange-900',
  samba: 'from-emerald-500 to-green-800',
  batucada: 'from-cyan-500 to-teal-800',
  sambareggae: 'from-amber-700 to-red-800',
  capoeira: 'from-red-500 to-orange-700',
};

const UNIVERSE_BADGES = {
  maracatu: 'bg-amber-100 text-amber-800',
  samba: 'bg-green-100 text-green-800',
  batucada: 'bg-cyan-100 text-cyan-800',
  sambareggae: 'bg-amber-100 text-amber-800',
  capoeira: 'bg-red-100 text-red-800',
};

function renderTypeIcon(itemType, large = false) {
  const cls = large ? 'w-20 h-20 text-white/40 group-hover:scale-110 transition-transform duration-500' : 'w-3.5 h-3.5';
  if (itemType === 'rhythm') return <Music className={cls} />;
  if (itemType === 'choreography') return <Activity className={cls} />;
  if (itemType === 'culture') return <BookOpen className={cls} />;
  return <Hammer className={cls} />;
}

/**
 * Carte d'une création publique du Catalogue Ouvert.
 */
export default function PublicCatalogueCard({ item, onReadLutherie }) {
  const { t } = useLanguage();
  const gradient = UNIVERSE_GRADIENTS[item.universeId] || 'from-gray-600 to-gray-900';
  const badgeCls = UNIVERSE_BADGES[item.universeId] || 'bg-gray-100 text-gray-800';

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#e6d5c3] overflow-hidden hover:shadow-xl transition-all group flex flex-col">
      <div className={`h-48 bg-gradient-to-br ${gradient} relative flex items-center justify-center overflow-hidden`}>
        <div className="absolute inset-0 opacity-20 bg-[url('/assets/texture.png')] mix-blend-overlay" />
        {renderTypeIcon(item.itemType, true)}
        <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 border border-white/20 shadow-sm">
          {renderTypeIcon(item.itemType, false)}
          <span>{t(`publicCatalogue.types.${item.itemType}`)}</span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold text-[#4a2e1b] line-clamp-1 mb-3">
          {item.title || item.nom || t('publicCatalogue.untitled')}
        </h3>

        <div className="flex items-center gap-2 mb-4">
          <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm ${badgeCls}`}>
            {item.universeId || t('publicCatalogue.universal')}
          </span>
          {item.style && (
            <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm bg-gray-100 text-gray-600">
              {item.style}
            </span>
          )}
        </div>

        <p className="text-sm text-gray-500 mb-6 flex-1 line-clamp-2">
          {item.description || t('publicCatalogue.noDescription')}
        </p>

        <div className="pt-4 border-t border-gray-100 space-y-2">
          {item.itemType === 'fabrication' && typeof onReadLutherie === 'function' && (
            <button
              type="button"
              onClick={() => onReadLutherie(item)}
              className="w-full flex items-center justify-center gap-2 bg-[#4a2e1b] hover:bg-[#362113] text-[#fdf6e7] py-2.5 px-4 rounded-xl font-black text-xs uppercase tracking-wide transition-all shadow-sm cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>{t('publicCatalogue.readSheetBtn')}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              window.location.href = `/?import_id=${item.id}&type=${item.itemType}#espace-client`;
            }}
            className="w-full flex items-center justify-center gap-2 bg-[#d2691e] hover:bg-[#b05819] text-white py-3 px-4 rounded-xl font-black text-sm uppercase tracking-wide transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{t('publicCatalogue.importBtn')}</span>
          </button>
          <p className="text-[10px] text-center text-gray-400 mt-2 font-medium">
            {t('publicCatalogue.importHint')}
          </p>
        </div>
      </div>
    </div>
  );
}
