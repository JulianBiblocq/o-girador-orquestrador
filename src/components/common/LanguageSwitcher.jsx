import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * Sélecteur compact de langue FR | PT sans drapeau.
 */
export default function LanguageSwitcher({ className = '' }) {
  const { language, switchLanguage } = useLanguage();
  const isPt = language === 'pt-BR' || language === 'pt';

  return (
    <div
      className={`inline-flex items-center border-2 border-[#4a2e1b] bg-[#f4e8cf] rounded-lg overflow-hidden shadow-sm shrink-0 ${className}`}
      role="group"
      aria-label="Langue / Idioma"
    >
      <button
        type="button"
        data-testid="lang-fr"
        aria-pressed={!isPt}
        onClick={() => switchLanguage('fr')}
        className={`px-2.5 py-1 text-[11px] font-extrabold tracking-wider transition-colors cursor-pointer ${
          !isPt ? 'bg-[#8b4513] text-[#fdf6e7]' : 'text-[#4a2e1b] hover:bg-[#ebd8b3]'
        }`}
      >
        FR
      </button>
      <button
        type="button"
        data-testid="lang-pt"
        aria-pressed={isPt}
        onClick={() => switchLanguage('pt-BR')}
        className={`px-2.5 py-1 text-[11px] font-extrabold tracking-wider border-l-2 border-[#4a2e1b] transition-colors cursor-pointer ${
          isPt ? 'bg-[#8b4513] text-[#fdf6e7]' : 'text-[#4a2e1b] hover:bg-[#ebd8b3]'
        }`}
      >
        PT
      </button>
    </div>
  );
}
