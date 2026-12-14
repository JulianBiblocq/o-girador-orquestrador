import React from 'react';
import { Sparkles, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';

/**
 * Bandeau d'accueil contextuel affiché en haut de page pour les visiteurs venant de la Démo.
 */
export default function PilotDemoBanner({ visible, onAction, onDismiss }) {
  const { t } = useLanguage();
  if (!visible) return null;

  return (
    <div
      data-testid="pilot-demo-banner"
      className="bg-gradient-to-r from-[#4a2e1b] via-[#6e370f] to-[#8b4513] text-[#fdf6e7] border-b-2 border-amber-400/70 px-4 py-3 shadow-md"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-center sm:text-left">
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0 hidden sm:block" />
          <span>{t('pilotBanner.message')}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onAction}
            className="px-4 py-1.5 bg-amber-400 hover:bg-amber-300 text-[#2c1d11] font-extrabold text-xs rounded-lg shadow transition-all cursor-pointer whitespace-nowrap"
          >
            {t('pilotBanner.cta')}
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label={t('pilotBanner.closeLabel')}
            className="p-1.5 rounded-lg text-amber-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
