import React from 'react';
import { Compass, Eye } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { ECOSYSTEM_NODES_BY_SLUG } from '../../data/ecosystem/index.js';
import { getGuideLocalizedText } from '../../data/ecosystem/guides/index.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';

const APP_HERO_STYLES = Object.freeze({
  organizador: {
    surface: 'bg-gradient-to-br from-[#fdf6e7] to-[#f2e4c4] text-[#2c1d11] border-[#8b4513]',
    subtle: 'text-[#5c3a21]',
    link: 'text-[#6e370f] hover:text-[#2c1d11] border-[#8b4513]/35 bg-white/80 hover:bg-white',
  },
  mostrador: {
    surface: 'bg-gradient-to-br from-[#ea580c] to-[#b45309] text-white border-[#7c2d12]',
    subtle: 'text-orange-100',
    link: 'text-white border-white/35 bg-[#7c2d12]/35 hover:bg-[#7c2d12]/55',
  },
  afinador: {
    surface: 'bg-gradient-to-br from-[#78350f] to-[#b45309] text-[#fef3c7] border-[#451a03]',
    subtle: 'text-amber-100',
    link: 'text-amber-100 border-amber-300/40 bg-amber-950/35 hover:bg-amber-950/55',
  },
  cantador: {
    surface: 'bg-gradient-to-br from-[#1e1b4b] to-[#4338ca] text-indigo-50 border-[#1e1b4b]',
    subtle: 'text-indigo-200',
    link: 'text-indigo-100 border-indigo-300/35 bg-indigo-950/35 hover:bg-indigo-950/55',
  },
  sequenciador: {
    surface: 'bg-gradient-to-br from-[#18181b] to-[#292524] text-[#fef3c7] border-[#d97706]',
    subtle: 'text-amber-100/85',
    link: 'text-amber-100 border-amber-400/40 bg-white/10 hover:bg-white/20',
  },
  dancador: {
    surface: 'bg-gradient-to-br from-[#7f1d1d] to-[#b91c1c] text-rose-50 border-[#450a0a]',
    subtle: 'text-rose-100',
    link: 'text-rose-100 border-rose-300/35 bg-rose-950/35 hover:bg-rose-950/55',
  },
});

/**
 * En-tête compact sous `AppGuideStickyBar` afin de laisser immédiatement
 * apparaître les fiches et vidéos de l'application dès le premier écran PC.
 */
export default function AppGuideHero({
  guide,
  isAdminPreviewMode = false,
  onNavigatePath,
}) {
  const { t, language } = useLanguage();
  const node = ECOSYSTEM_NODES_BY_SLUG[guide.slug];
  const style = APP_HERO_STYLES[guide.slug] || APP_HERO_STYLES.organizador;

  const handleSpaNav = (path) => (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(path);
  };

  return (
    <div className="space-y-3">
      {isAdminPreviewMode && (
        <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-100/95 border border-amber-400 text-amber-950 text-xs font-bold">
          <Eye className="w-4 h-4 text-amber-800 shrink-0" />
          <span>{t('ecosystemPlaceholder.adminPreviewBanner')}</span>
        </div>
      )}

      <header className={`rounded-2xl border-2 px-5 py-4 sm:px-6 sm:py-5 shadow-md ${style.surface}`}>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/95 border-2 border-[#8b4513]/35 p-1.5 shadow-sm shrink-0 flex items-center justify-center">
              <img
                src={node?.logoPath || `/logos/${guide.slug}.png`}
                alt={`O Girador ${guide.name}`}
                className="w-full h-full object-contain"
              />
            </div>

            <div className="min-w-0 space-y-1">
              <h1 className="text-2xl sm:text-3xl font-black font-cordel tracking-tight leading-tight">
                O Girador {guide.name}
              </h1>
              <p className={`text-xs sm:text-sm font-semibold leading-snug ${style.subtle}`}>
                {getGuideLocalizedText(guide.tagline, language)}
              </p>
            </div>
          </div>

          <a
            href="/ecosysteme"
            onClick={handleSpaNav('/ecosysteme')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-colors shrink-0 self-start sm:self-center ${style.link}`}
          >
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>{t('appGuide.openEcosystemBridges')}</span>
          </a>
        </div>
      </header>
    </div>
  );
}
