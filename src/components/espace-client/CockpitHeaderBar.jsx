import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { formatPitchHz } from '../../utils/batuqueTuningSummary';

/**
 * En-tête compact de l'espace du groupe :
 * identité du groupe, diapason de référence et solde de Points d'Axé.
 */
export default function CockpitHeaderBar({ associationData }) {
  const { t } = useLanguage();
  const groupName = associationData?.name || associationData?.nom || t('cockpit.header.defaultGroupName');
  const pitchHz = Number(associationData?.referencePitchHz || 440);
  const axePoints = Number(associationData?.contributionPoints || 0);

  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3 bg-[#fdf6e7]/95 border border-[#d4b895] rounded-xl px-4 py-2.5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2.5 min-w-0">
        <span className="font-cordel font-black text-base sm:text-lg text-[#4a2e1b] truncate">
          {groupName}
        </span>
        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-900 border border-teal-200">
          {`La = ${formatPitchHz(pitchHz)} Hz`}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
          <Sparkles className="w-3 h-3 text-amber-600" />
          <span>{`${axePoints} ${t('cockpit.header.axePointsShort')}`}</span>
        </span>
      </div>
    </div>
  );
}
