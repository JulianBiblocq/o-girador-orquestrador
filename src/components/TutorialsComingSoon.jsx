import React from 'react';
import { useLanguage } from '../hooks/useLanguage';

/**
 * Écran d'attente affiché sur `/tutos` lorsque l'interrupteur `showTutorials` est désactivé.
 */
export default function TutorialsComingSoon({ onNavigateHome }) {
  const { t } = useLanguage();

  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
      <h2 className="text-2xl font-black font-cordel text-[#4a2e1b]">{t('app.tutosComingSoonTitle')}</h2>
      <p className="text-sm text-[#8b4513] max-w-lg mx-auto">{t('app.tutosComingSoonBody')}</p>
      <button
        type="button"
        onClick={onNavigateHome}
        className="mt-4 px-6 py-2.5 bg-[#8b4513] text-[#fdf6e7] font-bold text-xs rounded-xl shadow-md hover:bg-[#6e370f] transition-all cursor-pointer"
      >
        {t('app.backHome')}
      </button>
    </div>
  );
}
