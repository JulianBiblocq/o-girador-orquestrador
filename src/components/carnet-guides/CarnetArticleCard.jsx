import React from 'react';
import { ArrowRight, BookOpen, Camera, Hammer, Mic, Music } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';
import {
  resolveCarnetArticlePath,
  resolveCarnetText,
} from '../../data/ecosystem/carnet/carnetRegistry.js';

/**
 * Carte d'aperçu d'un article dans le sommaire du Carnet d'Atelier (`/guides` & `/guides/pt`).
 */
export default function CarnetArticleCard({ article, effectiveLocale, onNavigatePath }) {
  const { t } = useLanguage();
  const href = resolveCarnetArticlePath(article, effectiveLocale);
  const photoCount = (article.steps || []).reduce(
    (acc, st) => acc + (Array.isArray(st.photos) ? st.photos.length : 0),
    0
  );
  const isTuning = article.category === 'tuning';
  const isNotation = article.category === 'notation';
  const isVocalCulture = article.category === 'vocal-culture';
  const badgeClasses = isTuning
    ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
    : isNotation
      ? 'bg-indigo-50 text-indigo-950 border-indigo-300'
      : isVocalCulture
        ? 'bg-violet-50 text-violet-950 border-violet-300'
        : 'bg-amber-50 text-amber-950 border-amber-400';

  const handleOpen = (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(href);
  };

  return (
    <article className="bg-white/95 xilo-border rounded-2xl p-5 flex flex-col justify-between gap-4 hover:shadow-lg transition-shadow">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold border ${badgeClasses}`}
          >
            {isTuning ? (
              <Music className="w-3 h-3" />
            ) : isNotation ? (
              <BookOpen className="w-3 h-3" />
            ) : isVocalCulture ? (
              <Mic className="w-3 h-3" />
            ) : (
              <Hammer className="w-3 h-3" />
            )}
            <span>{t(`carnet.categories.${article.category}`)}</span>
          </span>
          {photoCount > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#4a2e1b] text-amber-200 text-[10px] font-bold">
              <Camera className="w-3 h-3" />
              <span>{photoCount} photos</span>
            </span>
          )}
        </div>

        <h2 className="text-base sm:text-lg font-black font-cordel text-[#4a2e1b] leading-snug">
          {resolveCarnetText(article.title, article, effectiveLocale)}
        </h2>
        <p className="text-xs text-[#5c3a21] leading-relaxed">
          {resolveCarnetText(article.summary, article, effectiveLocale)}
        </p>
      </div>

      <div className="pt-3 border-t border-[#8b4513]/15 flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold text-[#8b4513]">
          {(article.steps || []).length} {t('carnet.stepsUnit')}
        </span>
        <a
          href={href}
          onClick={handleOpen}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] text-xs font-bold transition-colors"
        >
          <span>{t('carnet.readArticle')}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </article>
  );
}
