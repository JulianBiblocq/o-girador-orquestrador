import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  Cloud,
  Compass,
  Disc,
  Gauge,
  Hammer,
  Layers,
  LayoutGrid,
  Mic,
  Music,
  Users,
  Video,
  Waves,
} from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { getGuideLocalizedText } from '../../data/ecosystem/guides/index.js';
import AppGuideSvgShowcase from './AppGuideSvgShowcase.jsx';

const PILLAR_ICONS = Object.freeze({
  book: BookOpen,
  layers: Layers,
  disc: Disc,
  waves: Waves,
  gauge: Gauge,
  cloud: Cloud,
  mic: Mic,
  music: Music,
  grid: LayoutGrid,
  video: Video,
  users: Users,
});

/**
 * Section Panorama : piliers fonctionnels, parcours Pratique vs Studio
 * et gravure SVG vectorielle Cordel (ou encart socle propre pour les apps en attente du Lot E).
 */
export default function AppGuideHighlightsAndSvg({ guide }) {
  const { t, language } = useLanguage();
  const panorama = guide.panorama;

  if (!panorama) {
    return (
      <div className="space-y-6">
        <div className="bg-amber-50/90 border-2 border-amber-400/70 rounded-2xl p-5 flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-400 flex items-center justify-center shrink-0">
            <Hammer className="w-5 h-5 text-amber-900" />
          </div>
          <div className="space-y-1">
            <h2 className="text-sm sm:text-base font-black font-cordel text-[#4a2e1b]">
              {t('appGuide.baseGuideNoticeTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[#5c3a21] leading-relaxed">
              {t('appGuide.baseGuideNoticeBody')}
            </p>
          </div>
        </div>

        {Array.isArray(guide.baseHighlights) && guide.baseHighlights.length > 0 && (
          <div className="bg-white/95 xilo-border rounded-2xl p-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#8b4513]">
              <Compass className="w-4 h-4" />
              <span>{t('appGuide.baseHighlightsKicker')}</span>
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guide.baseHighlights.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#fdf6e7] border border-[#8b4513]/25 p-4 space-y-1.5"
                >
                  <h3 className="text-sm font-black font-cordel text-[#4a2e1b]">
                    {getGuideLocalizedText(item.title, language)}
                  </h3>
                  <p className="text-xs text-[#5c3a21] leading-relaxed">
                    {getGuideLocalizedText(item.description, language)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Piliers phares du Panorama */}
      <section className="bg-white/95 xilo-border rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#4a2e1b] text-[#fdf6e7] text-[11px] font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('appGuide.panoramaKicker')}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-cordel text-[#4a2e1b]">
            {getGuideLocalizedText(panorama.title, language)}
          </h2>
          <p className="text-sm text-[#5c3a21] leading-relaxed max-w-4xl">
            {getGuideLocalizedText(panorama.subtitle, language)}
          </p>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-4 ${
            (panorama.pillars || []).length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-5'
          }`}
        >
          {(panorama.pillars || []).map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon] || Layers;
            return (
              <article
                key={pillar.id}
                className="rounded-xl bg-[#fdf6e7] border-2 border-[#8b4513]/25 p-4 flex flex-col gap-2.5"
              >
                <div className="w-9 h-9 rounded-lg bg-[#4a2e1b] text-amber-300 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-black font-cordel text-[#4a2e1b] leading-snug">
                  {getGuideLocalizedText(pillar.title, language)}
                </h3>
                <p className="text-xs text-[#5c3a21] leading-relaxed">
                  {getGuideLocalizedText(pillar.description, language)}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Deux parcours recommandés (Pratique vs Studio) */}
      {Array.isArray(panorama.tracks) && panorama.tracks.length > 0 && (
        <section className="space-y-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-[#8b4513] px-1">
            {t('appGuide.tracksKicker')}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {panorama.tracks.map((track) => {
              const points = getGuideLocalizedText(track.points, language) || [];
              const isStudio = track.id === 'studio' || track.id === 'mestre';
              return (
                <article
                  key={track.id}
                  className={`rounded-2xl p-6 space-y-4 border-2 ${
                    isStudio
                      ? 'bg-[#1c1917] text-[#fef3c7] border-[#d97706]'
                      : 'bg-white/95 text-[#2c1d11] border-[#8b4513]/40'
                  }`}
                >
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[11px] font-extrabold ${
                      isStudio
                        ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
                        : 'bg-[#f4e8cf] text-[#6e370f] border border-[#8b4513]/30'
                    }`}
                  >
                    {getGuideLocalizedText(track.badge, language)}
                  </span>

                  <h3 className="text-lg sm:text-xl font-black font-cordel leading-snug">
                    {getGuideLocalizedText(track.title, language)}
                  </h3>

                  <ul className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
                    {points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            isStudio ? 'text-amber-400' : 'text-[#8b4513]'
                          }`}
                        />
                        <span className={isStudio ? 'text-amber-50/90' : 'text-[#4a2e1b]'}>
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Gravure SVG vectorielle Cordel dédiée à l'application */}
      {guide.hasSvgShowcase && (
        <section className="bg-white/95 xilo-border rounded-2xl p-6 space-y-4">
          <div className="space-y-1">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#8b4513]">
              {guide.svgShowcaseCopy
                ? getGuideLocalizedText(guide.svgShowcaseCopy.kicker, language)
                : t('appGuide.svgShowcaseKicker')}
            </span>
            <h2 className="text-xl sm:text-2xl font-black font-cordel text-[#4a2e1b]">
              {guide.svgShowcaseCopy
                ? getGuideLocalizedText(guide.svgShowcaseCopy.title, language)
                : t('appGuide.svgShowcaseTitle')}
            </h2>
            <p className="text-xs sm:text-sm text-[#5c3a21]">
              {guide.svgShowcaseCopy
                ? getGuideLocalizedText(guide.svgShowcaseCopy.subtitle, language)
                : t('appGuide.svgShowcaseSubtitle')}
            </p>
          </div>
          <AppGuideSvgShowcase slug={guide.slug} language={language} />
        </section>
      )}
    </div>
  );
}
