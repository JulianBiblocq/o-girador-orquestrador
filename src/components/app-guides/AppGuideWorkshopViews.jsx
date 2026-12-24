import React from 'react';
import { BookOpen, ChevronDown, Compass, Film, Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { getGuideLocalizedText } from '../../data/ecosystem/guides/index.js';
import AppGuideActionDetail from './AppGuideActionDetail.jsx';

/**
 * Rendu adaptatif des fiches d'action d'un pôle :
 * - Desktop (`lg:grid-cols-12`, Piste A) : liste cliquable à gauche, démonstration à droite.
 * - Mobile (`< lg`) : accordéon fluide dépliant directement média + pas-à-pas sur place.
 */
export default function AppGuideWorkshopViews({
  filteredCards,
  selectedCard,
  mobileOpenId,
  onSelectCard,
  onToggleMobileCard,
  onResetFilter,
}) {
  const { t, language } = useLanguage();

  if (filteredCards.length === 0) {
    return (
      <div className="rounded-xl bg-[#fdf6e7] border border-[#8b4513]/25 p-8 text-center space-y-3">
        <p className="text-sm font-bold text-[#4a2e1b]">{t('appGuide.noSearchMatch')}</p>
        <button
          type="button"
          onClick={onResetFilter}
          className="px-4 py-2 rounded-xl bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] text-xs font-bold cursor-pointer"
        >
          {t('appGuide.resetFilter')}
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Vue Desktop côte à côte (Piste A) */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start">
        <div role="tablist" aria-orientation="vertical" className="lg:col-span-5 space-y-2.5">
          {filteredCards.map((card) => {
            const isSelected = selectedCard?.id === card.id;
            const isVideo = card.media?.kind === 'video';
            const hasMedia = Boolean(card.media);
            const hasDiagram = !hasMedia && Boolean(card.diagramId);
            const BadgeIcon = isVideo
              ? Film
              : hasMedia
                ? ImageIcon
                : hasDiagram
                  ? Compass
                  : BookOpen;
            const badgeText = isVideo
              ? t('appGuide.mediaVideoBadge')
              : hasMedia
                ? t('appGuide.mediaImageBadge')
                : hasDiagram
                  ? t('appGuide.mediaDiagramBadge')
                  : t('appGuide.mediaSheetBadge');
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCard(card.id)}
                className={`w-full text-left rounded-xl p-3.5 border-2 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-500 ${
                  isSelected
                    ? 'bg-[#1c1917] text-[#fef3c7] border-[#d97706] shadow-md'
                    : 'bg-[#fdf6e7] text-[#2c1d11] border-[#8b4513]/20 hover:border-[#8b4513]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`px-2 py-0.5 rounded font-mono text-[11px] font-extrabold ${
                      isSelected ? 'bg-amber-500 text-[#18181b]' : 'bg-[#4a2e1b] text-[#fdf6e7]'
                    }`}
                  >
                    {card.code}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isSelected
                        ? 'bg-white/10 text-amber-200'
                        : 'bg-white text-[#6e370f] border border-[#8b4513]/20'
                    }`}
                  >
                    <BadgeIcon className="w-3 h-3" />
                    <span>{badgeText}</span>
                  </span>
                </div>
                <p className="text-sm font-black font-cordel leading-snug">
                  {getGuideLocalizedText(card.title, language)}
                </p>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="lg:col-span-7 rounded-2xl bg-[#fffcf5] border-2 border-[#8b4513]/30 p-6 shadow-sm"
        >
          <AppGuideActionDetail card={selectedCard} />
        </div>
      </div>

      {/* Vue Mobile / Petit écran : accordéon fluide sur place */}
      <div className="lg:hidden space-y-3">
        {filteredCards.map((card) => {
          const isOpen = mobileOpenId === card.id;
          const isVideo = card.media?.kind === 'video';
          const hasMedia = Boolean(card.media);
          const hasDiagram = !hasMedia && Boolean(card.diagramId);
          const MobileBadgeIcon = isVideo
            ? Film
            : hasMedia
              ? ImageIcon
              : hasDiagram
                ? Compass
                : BookOpen;
          const mobileBadgeText = isVideo
            ? t('appGuide.mediaVideoBadge')
            : hasMedia
              ? t('appGuide.mediaImageBadge')
              : hasDiagram
                ? t('appGuide.mediaDiagramBadge')
                : t('appGuide.mediaSheetBadge');
          return (
            <div
              key={card.id}
              className="rounded-xl border-2 border-[#8b4513]/30 bg-[#fffcf5] overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => onToggleMobileCard(isOpen ? '' : card.id)}
                className={`w-full text-left p-4 flex items-start justify-between gap-3 cursor-pointer ${
                  isOpen ? 'bg-[#1c1917] text-[#fef3c7]' : 'bg-[#fdf6e7] text-[#2c1d11]'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded font-mono text-[11px] font-extrabold ${
                        isOpen ? 'bg-amber-500 text-[#18181b]' : 'bg-[#4a2e1b] text-[#fdf6e7]'
                      }`}
                    >
                      {card.code}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold opacity-85">
                      <MobileBadgeIcon className="w-3 h-3" />
                      <span>{mobileBadgeText}</span>
                    </span>
                  </div>
                  <p className="text-sm font-black font-cordel leading-snug">
                    {getGuideLocalizedText(card.title, language)}
                  </p>
                </div>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 mt-1 transition-transform ${
                    isOpen ? 'rotate-180 text-amber-300' : 'text-[#8b4513]'
                  }`}
                />
              </button>
              {isOpen && (
                <div className="p-4 border-t border-[#8b4513]/20">
                  <AppGuideActionDetail card={card} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
