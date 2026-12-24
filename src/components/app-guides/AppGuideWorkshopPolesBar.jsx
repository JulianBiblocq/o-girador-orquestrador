import React from 'react';
import { Monitor, Search, Smartphone, Sparkles, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { getGuideLocalizedText } from '../../data/ecosystem/guides/index.js';

/**
 * Barre d'en-tête de l'Atelier Interactif :
 * - Option 1 : sélecteur Ordinateur / Mobile affiché uniquement si `readyPlatforms.length > 1`.
 * - Onglets horizontaux des pôles et champ de filtre rapide par mot-clé.
 */
export default function AppGuideWorkshopPolesBar({
  readyPlatforms,
  activePlatform,
  poles,
  activePole,
  searchQuery,
  onSelectPlatform,
  onSelectPole,
  onSearchChange,
}) {
  const { t, language } = useLanguage();

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#4a2e1b] text-[#fdf6e7] text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('appGuide.workshopKicker')}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-cordel text-[#4a2e1b]">
            {t('appGuide.workshopTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-[#5c3a21]">
            {t('appGuide.workshopSubtitle')}
          </p>
        </div>

        {readyPlatforms.length > 1 && (
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#f4e8cf] border-2 border-[#8b4513]/30 self-start">
            <span className="text-[11px] font-extrabold text-[#6e370f] px-2">
              {t('appGuide.platformLabel')}
            </span>
            {readyPlatforms.map((platform) => {
              const isSelected = platform.id === activePlatform.id;
              const PlatformIcon = platform.id === 'mobile' ? Smartphone : Monitor;
              return (
                <button
                  key={platform.id}
                  type="button"
                  onClick={() => onSelectPlatform(platform)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#4a2e1b] text-[#fdf6e7] shadow-xs'
                      : 'text-[#4a2e1b] hover:bg-white/70'
                  }`}
                >
                  <PlatformIcon className="w-3.5 h-3.5" />
                  <span>{getGuideLocalizedText(platform.label, language)}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Onglets horizontaux des Pôles */}
      <div
        role="tablist"
        aria-label={t('appGuide.workshopTitle')}
        className="flex flex-wrap gap-2 pb-2 border-b-2 border-[#8b4513]/20"
      >
        {poles.map((pole) => {
          const isActive = pole.id === activePole.id;
          return (
            <button
              key={pole.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectPole(pole)}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-extrabold border-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#8b4513] text-[#fdf6e7] border-[#4a2e1b] shadow-sm'
                  : 'bg-[#fdf6e7] text-[#4a2e1b] border-[#8b4513]/25 hover:border-[#8b4513]'
              }`}
            >
              <span
                className={`px-1.5 py-0.5 rounded font-mono text-[10px] ${
                  isActive ? 'bg-[#4a2e1b] text-amber-200' : 'bg-[#f4e8cf] text-[#8b4513]'
                }`}
              >
                {pole.num}
              </span>
              <span>{getGuideLocalizedText(pole.title, language)}</span>
              <span className="opacity-75 text-[11px]">({pole.cards.length})</span>
            </button>
          );
        })}
      </div>

      {/* Sous-titre du pôle actif & filtre rapide optionnel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 bg-[#fdf6e7] rounded-xl p-3.5 border border-[#8b4513]/20">
        <p className="text-xs sm:text-sm text-[#4a2e1b] font-medium">
          {getGuideLocalizedText(activePole.subtitle, language)}
        </p>
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#8b4513] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={t('appGuide.searchPlaceholder')}
            className="w-full pl-9 pr-8 py-2 rounded-lg bg-white border border-[#8b4513]/30 text-xs text-[#2c1d11] placeholder:text-[#8b4513]/60 focus:outline-none focus:ring-2 focus:ring-[#8b4513]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label={t('appGuide.clearSearch')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8b4513] hover:text-[#4a2e1b] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
