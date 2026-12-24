import React from 'react';
import { Compass, MousePointerClick } from 'lucide-react';

/**
 * Cartouche de légende affiché au repos lorsque aucun pont ni médaillon
 * n'est survolé ou sélectionné sur la Roda interactive.
 */
export default function RodaInfoCardIdle({ t }) {
  return (
    <div className="bg-white/90 xilo-border rounded-2xl p-5 sm:p-6 space-y-4">
      <div className="flex items-center gap-2.5 text-[#8b4513]">
        <div className="w-10 h-10 rounded-xl bg-[#f4e8cf] border border-[#8b4513]/40 flex items-center justify-center shrink-0">
          <Compass className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-black font-cordel text-[#4a2e1b]">
            {t('ecosystemRoda.idleCardTitle')}
          </h3>
          <p className="text-xs text-[#6e370f]">{t('ecosystemRoda.idleCardSubtitle')}</p>
        </div>
      </div>

      <div className="space-y-2.5 text-xs text-[#4a2e1b] bg-[#fdf6e7] rounded-xl p-3.5 border border-[#8b4513]/20">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-[#f4e8cf] font-black text-[#8b4513]">↔ / →</span>
          <span>{t('ecosystemRoda.legendBusiness')}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-amber-100 font-black text-amber-900">⋯⋯</span>
          <span>{t('ecosystemRoda.legendHub')}</span>
        </div>
        <div className="flex items-start gap-2 pt-1 border-t border-[#8b4513]/15 text-[#6e370f]">
          <MousePointerClick className="w-4 h-4 shrink-0 mt-0.5 text-[#8b4513]" />
          <span>{t('ecosystemRoda.legendInteraction')}</span>
        </div>
      </div>
    </div>
  );
}
