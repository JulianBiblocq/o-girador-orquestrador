import React, { useState, useEffect } from 'react';
import { ArrowLeft, Music, Activity, Star, Search, BookOpen, Hammer } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { normalizeLutherieRecipe } from '../utils/lutherieRecipeNormalizer';
import PublicCatalogueAuthorGroup from './catalogue/PublicCatalogueAuthorGroup';
import PublicCatalogueNotFoundBanner from './catalogue/PublicCatalogueNotFoundBanner';
import LutheriePublicReaderModal from './catalogue/LutheriePublicReaderModal';
import { usePublicCatalogueData } from './catalogue/usePublicCatalogueData';

export default function PublicCatalogue({ onNavigateHome, initialLutherieParam = null, onActiveLutherieChange }) {
  const { t } = useLanguage();
  const { items, loading, deepLinkRecipe, recipeNotFound } = usePublicCatalogueData(initialLutherieParam);
  const [activeFilter, setActiveFilter] = useState(initialLutherieParam ? 'fabrication' : 'all');
  const [expandedAuthors, setExpandedAuthors] = useState({});
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [notFoundDismissed, setNotFoundDismissed] = useState(false);

  useEffect(() => {
    setNotFoundDismissed(false);
  }, [initialLutherieParam]);

  useEffect(() => {
    if (deepLinkRecipe) {
      setSelectedRecipe(deepLinkRecipe);
      setActiveFilter('fabrication');
    }
  }, [deepLinkRecipe]);

  useEffect(() => {
    if (typeof onActiveLutherieChange === 'function') onActiveLutherieChange(selectedRecipe);
  }, [selectedRecipe, onActiveLutherieChange]);

  const toggleAuthor = (authorName) => {
    setExpandedAuthors((prev) => ({ ...prev, [authorName]: !prev[authorName] }));
  };

  const handleOpenLutherie = (item) => {
    const recipe = normalizeLutherieRecipe(item, item.sourceKind === 'model' ? 'model' : 'doc');
    setSelectedRecipe(recipe);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `/?lutherie=${encodeURIComponent(recipe.queryKey)}#catalogue-public`);
    }
  };

  const handleCloseLutherie = () => {
    setSelectedRecipe(null);
    if (typeof window !== 'undefined') window.history.replaceState(null, '', '/#catalogue-public');
  };

  const handleResetNotFound = () => {
    setNotFoundDismissed(true);
    setActiveFilter('all');
    if (typeof window !== 'undefined') window.history.replaceState(null, '', '/#catalogue-public');
  };

  const filteredItems = items.filter((item) => activeFilter === 'all' || item.itemType === activeFilter);
  const groupedItems = filteredItems.reduce((acc, item) => {
    const author = item.authorName || t('publicCatalogue.anonymousAuthor');
    if (!acc[author]) acc[author] = [];
    acc[author].push(item);
    return acc;
  }, {});
  const groupedArray = Object.entries(groupedItems)
    .map(([authorName, authorItems]) => ({ authorName, items: authorItems }))
    .sort((a, b) => b.items.length - a.items.length);

  const filterBtn = (key, label, icon = null) => (
    <button
      key={key}
      type="button"
      onClick={() => setActiveFilter(key)}
      className={`px-5 py-2.5 rounded-full font-bold text-sm transition-colors flex items-center gap-2 cursor-pointer ${
        activeFilter === key ? 'bg-[#8b4513] text-white shadow-md' : 'bg-white text-[#8b4513] border border-[#d4b895] hover:bg-amber-50'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#fdf6e7]">
      <div className="bg-[#4a2e1b] text-white pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          <button
            type="button"
            onClick={onNavigateHome}
            className="flex items-center gap-2 text-amber-200 hover:text-white font-bold text-sm transition-colors w-max mb-8 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t('publicCatalogue.backHome')}</span>
          </button>
          <div className="flex items-center gap-3 mb-4">
            <Star className="w-8 h-8 text-amber-400" />
            <h1 className="text-4xl md:text-5xl font-black font-cordel text-[#fdf6e7]">{t('publicCatalogue.title')}</h1>
          </div>
          <p className="text-amber-100 text-lg md:text-xl max-w-2xl leading-relaxed">{t('publicCatalogue.subtitle')}</p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {!loading && recipeNotFound && !notFoundDismissed && !selectedRecipe && (
          <PublicCatalogueNotFoundBanner onReset={handleResetNotFound} />
        )}

        <div className="flex flex-wrap gap-3 mb-10">
          {filterBtn('all', t('publicCatalogue.filters.all'))}
          {filterBtn('rhythm', t('publicCatalogue.filters.rhythm'), <Music className="w-4 h-4" />)}
          {filterBtn('choreography', t('publicCatalogue.filters.choreography'), <Activity className="w-4 h-4" />)}
          {filterBtn('culture', t('publicCatalogue.filters.culture'), <BookOpen className="w-4 h-4" />)}
          {filterBtn('fabrication', t('publicCatalogue.filters.fabrication'), <Hammer className="w-4 h-4" />)}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl shadow-sm border border-[#e6d5c3] h-72 animate-pulse" />
            ))}
          </div>
        ) : groupedArray.length > 0 ? (
          <div className="space-y-6">
            {groupedArray.map((group) => (
              <PublicCatalogueAuthorGroup
                key={group.authorName}
                group={group}
                isExpanded={Boolean(expandedAuthors[group.authorName])}
                onToggle={() => toggleAuthor(group.authorName)}
                onReadLutherie={handleOpenLutherie}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-dashed border-[#d4b895] p-16 text-center shadow-sm">
            <Search className="w-16 h-16 text-[#d4b895] mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-[#4a2e1b] mb-2">{t('publicCatalogue.emptyTitle')}</h3>
            <p className="text-[#8b4513] max-w-md mx-auto">{t('publicCatalogue.emptySubtitle')}</p>
          </div>
        )}
      </div>

      <LutheriePublicReaderModal recipe={selectedRecipe} onClose={handleCloseLutherie} />
    </div>
  );
}
