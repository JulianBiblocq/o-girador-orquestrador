import React from 'react';
import { Compass } from 'lucide-react';
import universData from '../../data/univers.json';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * Sélecteur d'univers culturels pour le tiroir mobile.
 */
export default function HeaderMobileUniverses({ activeUniverse, onUniverseClick, onClose }) {
  const { t } = useLanguage();

  return (
    <div className="bg-[#f4e8cf] p-3.5 rounded-xl border-2 border-[#8b4513]/30 space-y-2.5">
      <div className="text-[11px] font-bold text-[#8b4513] uppercase tracking-wider flex items-center gap-1.5">
        <Compass className="w-4 h-4 text-[#8b4513]" />
        <span>{t('header.universeLabel')}</span>
      </div>
      <div className="space-y-1.5">
        {universData.universes.map((uni) => (
          <button
            key={uni.id}
            type="button"
            onClick={() => {
              onUniverseClick(uni);
              onClose();
            }}
            className={`w-full text-left px-3 py-2 text-xs rounded-lg flex items-center justify-between transition-colors cursor-pointer ${
              uni.id === activeUniverse
                ? 'bg-[#8b4513] text-[#fdf6e7] font-bold shadow'
                : 'bg-white/80 text-[#2c1d11] hover:bg-white'
            }`}
          >
            <div>
              <div className="font-semibold">{t(`universes.${uni.id}.name`)}</div>
              <div className={`text-[10px] ${uni.id === activeUniverse ? 'text-amber-200' : 'text-gray-500'}`}>
                {t(`universes.${uni.id}.subtitle`)}
              </div>
            </div>
            <span
              className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded shrink-0 ${
                uni.status === 'active'
                  ? 'bg-green-700 text-white'
                  : 'bg-[#f4e8cf] text-[#8b4513] border border-[#8b4513]/30'
              }`}
            >
              {t(`universes.${uni.id}.badge`)}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
