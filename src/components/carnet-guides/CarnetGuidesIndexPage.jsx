import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Eye, Filter, Search, X } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage.js';
import { isModifiedLinkClick } from '../../utils/routeMatcher.js';
import {
  CARNET_ARTICLES,
  filterCarnetArticles,
  getActiveCarnetCategories,
} from '../../data/ecosystem/carnet/carnetRegistry.js';
import CarnetArticleCard from './CarnetArticleCard.jsx';

/**
 * Page sommaire du « Carnet d'Atelier & Culture » (`/guides` & `/guides/pt`).
 * Filtres dynamiques (Zéro Bloc Vide) et recherche rapide multi-critères.
 */
export default function CarnetGuidesIndexPage({
  routeLocale = 'fr',
  isAdminPreviewMode = false,
  onNavigatePath,
}) {
  const { t, language } = useLanguage();
  const effectiveLocale = routeLocale || language;
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategories = useMemo(() => getActiveCarnetCategories(CARNET_ARTICLES), []);

  const visibleArticles = useMemo(
    () =>
      filterCarnetArticles({
        articles: CARNET_ARTICLES,
        category: selectedCategory,
        query: searchQuery,
        locale: effectiveLocale,
      }),
    [selectedCategory, searchQuery, effectiveLocale]
  );

  const handleSpaNav = (path) => (event) => {
    if (isModifiedLinkClick(event)) return;
    event.preventDefault();
    onNavigatePath(path);
  };

  return (
    <section className="paper-texture py-10 sm:py-14 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {isAdminPreviewMode && (
          <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100/95 border border-amber-400 text-amber-950 text-xs font-bold shadow-xs">
            <Eye className="w-4 h-4 text-amber-800 shrink-0" />
            <span>{t('ecosystemPlaceholder.adminPreviewBanner')}</span>
          </div>
        )}

        <header className="bg-white/95 xilo-border rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#4a2e1b] text-[#fdf6e7] text-xs font-bold uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5 text-amber-300" />
              <span>{t('carnet.badge')}</span>
            </span>
            <a
              href="/applications/afinador"
              onClick={handleSpaNav('/applications/afinador')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f4e8cf] hover:bg-[#ebdab6] text-[#4a2e1b] font-extrabold text-xs border-2 border-[#8b4513]/40 transition-colors"
            >
              <span>{t('carnet.openAfinadorGuide')}</span>
              <ArrowRight className="w-4 h-4 text-[#8b4513]" />
            </a>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black font-cordel text-[#4a2e1b]">
            {t('carnet.indexTitle')}
          </h1>
          <p className="text-sm sm:text-base text-[#5c3a21] leading-relaxed max-w-4xl">
            {t('carnet.indexSubtitle')}
          </p>
        </header>

        <div className="bg-white/95 xilo-border rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#8b4513] mr-1">
                <Filter className="w-4 h-4" />
                <span>{t('carnet.filterLabel')}</span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'bg-[#4a2e1b] text-[#fdf6e7] border-[#2c1d11]'
                    : 'bg-[#fdf6e7] text-[#4a2e1b] border-[#8b4513]/30 hover:border-[#8b4513]'
                }`}
              >
                {t('carnet.categories.all')} ({CARNET_ARTICLES.length})
              </button>
              {activeCategories.map((cat) => {
                const count = CARNET_ARTICLES.filter((a) => a.category === cat).length;
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border-2 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#8b4513] text-[#fdf6e7] border-[#4a2e1b]'
                        : 'bg-[#fdf6e7] text-[#4a2e1b] border-[#8b4513]/30 hover:border-[#8b4513]'
                    }`}
                  >
                    {t(`carnet.categories.${cat}`)} ({count})
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#8b4513] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('carnet.searchPlaceholder')}
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#fdf6e7] border-2 border-[#8b4513]/30 focus:border-[#8b4513] text-xs font-medium text-[#2c1d11] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t('appGuide.clearSearch')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8b4513] hover:text-[#4a2e1b] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {visibleArticles.length === 0 ? (
          <div className="bg-white/90 xilo-border rounded-2xl p-8 text-center space-y-3">
            <p className="text-sm font-bold text-[#4a2e1b]">{t('carnet.noMatch')}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-xl bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] text-xs font-bold cursor-pointer"
            >
              {t('appGuide.resetFilter')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleArticles.map((article) => (
              <CarnetArticleCard
                key={article.id}
                article={article}
                effectiveLocale={effectiveLocale}
                onNavigatePath={onNavigatePath}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
