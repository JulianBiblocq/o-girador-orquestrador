import React from 'react';
import { ArrowRight, BookOpen, Camera, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { getGuideLocalizedText } from '../../data/ecosystem/guides/index.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';
import { resolveCarnetArticlePath, resolveCarnetText } from '../../data/ecosystem/carnet/carnetRegistry.js';

/**
 * Niveau 2 réutilisable d'une fiche applicative `/applications/:slug`.
 * Utilise exclusivement des accordéons HTML natifs `<details><summary>` (fermés par défaut
 * à l'écran mais présents dans le DOM pour l'accessibilité et l'indexation SEO).
 */
export default function AppGuideDeepAccordion({ guide, onNavigatePath }) {
  const { t, language } = useLanguage();
  const groups = Array.isArray(guide?.deepReferenceGroups) ? guide.deepReferenceGroups : [];

  if (groups.length === 0) return null;

  const isPt = String(language || 'fr').toLowerCase().startsWith('pt');
  const carnetIndexPath = isPt ? '/guides/pt' : '/guides';

  const handleSpaNav = (path) => (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(path);
  };

  return (
    <section
      id="guides-d-atelier-complets"
      className="bg-white/95 xilo-border rounded-2xl p-5 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#4a2e1b] text-[#fdf6e7] text-[11px] font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('appGuide.deepAccordionKicker')}</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-black font-cordel text-[#4a2e1b]">
            {t('appGuide.deepAccordionTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-[#5c3a21] max-w-3xl">
            {t('appGuide.deepAccordionSubtitle')}
          </p>
        </div>

        <a
          href={carnetIndexPath}
          onClick={handleSpaNav(carnetIndexPath)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f4e8cf] hover:bg-[#ebdab6] text-[#4a2e1b] font-extrabold text-xs border-2 border-[#8b4513]/40 transition-colors"
        >
          <BookOpen className="w-4 h-4 text-[#8b4513]" />
          <span>{t('appGuide.openCarnetIndexCta')}</span>
        </a>
      </div>

      <div className="space-y-6">
        {groups.map((group) => (
          <div key={group.id} className="space-y-3">
            <div className="flex items-center justify-between gap-2 border-b border-[#8b4513]/20 pb-2">
              <h3 className="text-base sm:text-lg font-black font-cordel text-[#4a2e1b]">
                {getGuideLocalizedText(group.title, language)}
              </h3>
              <span className="text-xs font-bold text-[#8b4513]">
                {(group.articles || []).length} {t('carnet.guidesUnit')}
              </span>
            </div>

            <div className="space-y-2.5">
              {(group.articles || []).map((article) => {
                const articlePath = resolveCarnetArticlePath(article, language);
                const photoCount = (article.steps || []).reduce(
                  (acc, st) => acc + (Array.isArray(st.photos) ? st.photos.length : 0),
                  0
                );
                return (
                  <details
                    key={article.id}
                    className="group rounded-xl border-2 border-[#8b4513]/25 bg-[#fdf6e7] open:bg-[#fffcf5] open:border-[#8b4513]/50 transition-colors"
                  >
                    <summary className="list-none cursor-pointer p-4 flex items-center justify-between gap-3 select-none">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm sm:text-base font-black font-cordel text-[#4a2e1b]">
                            {resolveCarnetText(article.title, article, language)}
                          </span>
                          {photoCount > 0 && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#4a2e1b] text-amber-200 text-[10px] font-bold">
                              <Camera className="w-3 h-3" />
                              <span>{photoCount} photos</span>
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#5c3a21]">
                          {resolveCarnetText(article.summary, article, language)}
                        </p>
                      </div>
                      <ChevronDown className="w-5 h-5 text-[#8b4513] shrink-0 transition-transform group-open:rotate-180" />
                    </summary>

                    <div className="px-4 pb-4 pt-2 border-t border-[#8b4513]/15 space-y-3">
                      <ol className="space-y-1.5 text-xs text-[#2c1d11]">
                        {(article.steps || []).slice(0, 5).map((step, idx) => (
                          <li key={step.id} className="flex items-start gap-2">
                            <span className="font-mono font-extrabold text-[#8b4513] shrink-0">
                              {idx + 1}.
                            </span>
                            <span>{resolveCarnetText(step.title, article, language)}</span>
                          </li>
                        ))}
                      </ol>

                      <a
                        href={articlePath}
                        onClick={handleSpaNav(articlePath)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] text-xs font-bold transition-colors"
                      >
                        <span>{t('appGuide.readFullIllustratedGuide')}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
