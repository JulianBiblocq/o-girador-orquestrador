import React, { useState, useEffect } from 'react';
import { db } from '../services/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { ArrowLeft, Music, Activity, Star, Search, ChevronDown, ChevronUp, Users, BookOpen, Hammer } from 'lucide-react';
import LZString from 'lz-string';
import { useLanguage } from '../hooks/useLanguage';
import PublicCatalogueCard from './catalogue/PublicCatalogueCard';

export default function PublicCatalogue({ onNavigateHome }) {
  const { t } = useLanguage();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedAuthors, setExpandedAuthors] = useState({});

  const toggleAuthor = (authorName) => {
    setExpandedAuthors((prev) => ({ ...prev, [authorName]: !prev[authorName] }));
  };

  useEffect(() => {
    const fetchPublicItems = async () => {
      try {
        const [presetsSnap, choroSnap, docsSnap, modelsSnap] = await Promise.all([
          getDocs(query(collection(db, 'presets'), where('visibility', 'in', ['admin_global', 'public']))),
          getDocs(query(collection(db, 'choreographies'), where('isPublic', '==', true))),
          getDocs(query(collection(db, 'documents'), where('isPublic', '==', true))),
          getDocs(query(collection(db, 'instrument_models'), where('isPublic', '==', true))),
        ]);

        const allItems = [];
        presetsSnap.forEach((docSnap) => {
          const data = docSnap.data();
          let parsedData = data;
          if (data.data) {
            try {
              parsedData = JSON.parse(LZString.decompressFromBase64(data.data));
            } catch {}
          }
          allItems.push({ id: docSnap.id, itemType: 'rhythm', ...data, title: data.name || data.title, originalData: parsedData });
        });
        choroSnap.forEach((docSnap) => allItems.push({ id: docSnap.id, itemType: 'choreography', ...docSnap.data() }));
        docsSnap.forEach((docSnap) => {
          const data = docSnap.data();
          allItems.push({ id: docSnap.id, itemType: 'culture', ...data, title: data.titre || data.nom || 'Document', dateCreation: data.createdAt || data.dateAjout });
        });
        modelsSnap.forEach((docSnap) => {
          const data = docSnap.data();
          allItems.push({ id: docSnap.id, itemType: 'fabrication', ...data, title: data.nom || 'Model', dateCreation: data.createdAt });
        });

        allItems.sort((a, b) => (b.dateCreation?.toMillis?.() || b.dateCreation || 0) - (a.dateCreation?.toMillis?.() || a.dateCreation || 0));
        setItems(allItems);
      } catch (error) {
        console.error('Erreur fetch catalogue public:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPublicItems();
  }, []);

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
              <div key={group.authorName} className="bg-white rounded-2xl shadow-sm border border-[#e6d5c3] overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleAuthor(group.authorName)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-amber-50/50 hover:bg-amber-50 transition-colors text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#8b4513] to-[#b05819] text-white rounded-full flex items-center justify-center font-black text-xl shadow-inner">
                      {group.authorName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#4a2e1b]">{group.authorName}</h3>
                      <p className="text-sm text-[#8b4513] font-medium flex items-center gap-1.5 mt-0.5">
                        <Users className="w-4 h-4" />
                        {group.items.length} {group.items.length > 1 ? t('publicCatalogue.countPlural') : t('publicCatalogue.countSingular')}
                      </p>
                    </div>
                  </div>
                  <div className="text-[#8b4513] bg-amber-100/50 p-2 rounded-full">
                    {expandedAuthors[group.authorName] ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>
                {expandedAuthors[group.authorName] && (
                  <div className="p-6 border-t border-[#e6d5c3] bg-gray-50/50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {group.items.map((item) => (
                      <PublicCatalogueCard key={item.id} item={item} />
                    ))}
                  </div>
                )}
              </div>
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
    </div>
  );
}
