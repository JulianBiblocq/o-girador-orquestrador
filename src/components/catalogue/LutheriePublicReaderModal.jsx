import React from 'react';
import { X, ExternalLink, Hammer } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import LutherieReaderSections from './LutherieReaderSections';

/**
 * Lecteur public complet d'une fiche de lutherie normalisée (`documents` ou `instrument_models`).
 * Zéro `dangerouslySetInnerHTML`, zéro donnée privée de stock, liens vers Afinador et Organizador.
 */
export default function LutheriePublicReaderModal({ recipe, onClose }) {
  const { t } = useLanguage();
  if (!recipe) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lutherie-reader-title"
    >
      <div
        className="bg-[#fdf6e7] text-[#2c1d11] w-full max-w-3xl max-h-[92vh] rounded-2xl border-2 border-[#8b4513] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-[#e6d5c3] bg-amber-50/70 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#8b4513] text-white text-[11px] font-bold uppercase tracking-wider">
                <Hammer className="w-3 h-3" />
                {recipe.sourceKind === 'model' ? t('publicCatalogue.types.fabrication') : t('publicCatalogue.types.lutherieDoc')}
              </span>
              {recipe.instrument && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-200/80 text-[#4a2e1b] text-[11px] font-bold">
                  {recipe.instrument}
                </span>
              )}
              {recipe.difficulty && (
                <span className="px-2 py-0.5 rounded bg-white border border-[#d4b895] text-[11px] font-semibold">
                  {recipe.difficulty}
                </span>
              )}
            </div>
            <h2 id="lutherie-reader-title" className="text-2xl font-black font-cordel text-[#4a2e1b] leading-tight">
              {recipe.title}
            </h2>
            <p className="text-xs font-semibold text-[#8b4513] mt-1">
              {t('publicCatalogue.authorCreditPrefix')} {recipe.authorName}
              {recipe.estimatedTime ? ` · ${recipe.estimatedTime}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('publicCatalogue.closeReaderBtn')}
            className="p-2 rounded-lg text-[#8b4513] hover:bg-amber-100 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <LutherieReaderSections recipe={recipe} />

        <div className="p-4 border-t border-[#e6d5c3] bg-amber-50/60 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <a href={recipe.afinadorUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8b4513] text-white text-xs font-black hover:bg-[#6e370f]">
              {t('publicCatalogue.tuneInAfinadorBtn')} <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a href={recipe.organizadorUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#8b4513] text-[#8b4513] text-xs font-black hover:bg-amber-100">
              {t('publicCatalogue.manageInOrganizadorBtn')} <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl border border-[#d4b895] bg-white text-xs font-bold text-[#4a2e1b] hover:bg-amber-50 cursor-pointer">
            {t('publicCatalogue.closeReaderBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}
