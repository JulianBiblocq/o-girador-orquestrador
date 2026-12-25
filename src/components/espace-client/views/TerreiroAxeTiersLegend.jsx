import React from 'react';
import { Sparkles } from 'lucide-react';
import { AXE_TIERS, VALID_TIER_KEYS } from '../../../utils/axeTiers';
import { useLanguage } from '../../../hooks/useLanguage';

/**
 * Légende officielle des 5 paliers `AXE_TIERS` affichée dans le Mur des Mécènes (Terreiro).
 */
export default function TerreiroAxeTiersLegend() {
  const { t } = useLanguage();

  return (
    <div className="mt-6 pt-5 border-t border-white/15">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles className="w-4 h-4 text-amber-300" />
        <h4 className="text-xs font-black uppercase tracking-wider text-amber-200">
          {t('cockpit.terreiro.axeTiersTitle')}
        </h4>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
        {VALID_TIER_KEYS.map((tierKey) => {
          const tier = AXE_TIERS[tierKey];
          return (
            <div
              key={tier.id}
              className="rounded-lg bg-black/25 border border-white/10 px-3 py-2.5 text-left"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-bold text-white capitalize">
                  {t(`cockpit.terreiro.tiers.${tier.id}`)}
                </span>
                <span className="text-xs font-black text-amber-300 font-mono">
                  {`+${tier.initialReward}`}
                </span>
              </div>
              <p className="text-[10px] text-amber-100/80 font-mono">
                {t('cockpit.terreiro.tierMeta')
                  .replace('{cost}', String(tier.cost))
                  .replace('{dividend}', String(tier.dividend))}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
