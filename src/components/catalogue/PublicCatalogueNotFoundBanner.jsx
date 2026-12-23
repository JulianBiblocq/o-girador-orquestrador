import React from 'react';
import { Hammer } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';

export default function PublicCatalogueNotFoundBanner({ onReset }) {
  const { t } = useLanguage();
  return (
    <div
      role="status"
      className="mb-8 bg-amber-50 border border-[#d4b895] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm"
    >
      <div className="flex items-start gap-3">
        <Hammer className="w-5 h-5 text-[#8b4513] shrink-0 mt-0.5" />
        <p className="text-sm font-semibold text-[#4a2e1b] leading-relaxed">
          {t('publicCatalogue.recipeNotFound')}
        </p>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="px-4 py-2 rounded-full bg-[#8b4513] text-white text-xs font-bold hover:bg-[#6e370f] transition-colors shrink-0 cursor-pointer"
      >
        {t('publicCatalogue.backToCatalogueBtn')}
      </button>
    </div>
  );
}
