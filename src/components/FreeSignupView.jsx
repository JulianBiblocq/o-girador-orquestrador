import React from 'react';
import { ArrowLeft } from 'lucide-react';
import PilotAccessSection from './PilotAccessSection';
import { useLanguage } from '../hooks/useLanguage';

/**
 * Ancienne vue d'auto-inscription (/associations) remplacée par le tunnel Accès Pilote Accompagné.
 */
export default function FreeSignupView({ onNavigateHome }) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#fdf6e7] pt-8 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onNavigateHome}
          className="inline-flex items-center gap-2 text-[#8b4513] hover:text-[#4a2e1b] font-bold text-sm transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('app.backHome')}</span>
        </button>
      </div>
      <PilotAccessSection />
    </div>
  );
}
