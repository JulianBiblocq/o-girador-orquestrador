import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { ArrowLeft, Plus, Globe, Edit3, ExternalLink } from 'lucide-react';
import { db } from '../../../services/firebase';
import { useLanguage } from '../../../hooks/useLanguage';
import { launchCrossApp } from '../../../utils/crossAppAuth';
import { getEcosystemUrl } from '../../../constants/ecosystemUrls';
import { buildGroupQueryVariants } from '../../../utils/tenantGroupHelpers';
import { extractEventDateString } from '../modals/eventsAnalysisHelpers';

export default function VitrineView({ userData, onBack }) {
  const { t, language } = useLanguage();
  const localeCode = language === 'pt-BR' || language === 'pt' ? 'pt-BR' : 'fr-FR';
  const [items, setItems] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const mostradorBaseUrl = getEcosystemUrl(
    'mostrador',
    userData?.groupId ? `/?tenant=${encodeURIComponent(userData.groupId)}` : ''
  );

  const handleOpenOrganizadorVitrine = () => {
    launchCrossApp(getEcosystemUrl('organizador', '/vitrine'), { appKey: 'organizador', appLabel: 'Organizador' });
  };

  useEffect(() => {
    const groupVariants = buildGroupQueryVariants(userData?.groupId);
    if (groupVariants.length === 0) {
      setLoading(false);
      return;
    }

    const unsubs = [];
    const qAnnouncements = query(collection(db, 'announcements'), where('groupId', 'in', groupVariants));
    unsubs.push(
      onSnapshot(
        qAnnouncements,
        (snapshot) => {
          const docs = [];
          snapshot.forEach((docSnap) => docs.push({ id: docSnap.id, ...docSnap.data() }));
          docs.sort((a, b) => {
            const dateA = a.date?.toMillis?.() || a.createdAt?.toMillis?.() || a.date || a.createdAt || 0;
            const dateB = b.date?.toMillis?.() || b.createdAt?.toMillis?.() || b.date || b.createdAt || 0;
            return dateB - dateA;
          });
          setItems(docs.slice(0, 3));
          setLoading(false);
        },
        (error) => {
          console.warn('[Realtime VitrineView] Announcements error:', error.message);
          setLoading(false);
        }
      )
    );

    const qEvents = query(collection(db, 'events'), where('groupId', 'in', groupVariants));
    unsubs.push(
      onSnapshot(
        qEvents,
        (snapshot) => {
          const eventsDocs = [];
          const tzOffset = new Date().getTimezoneOffset() * 60000;
          const todayStr = new Date(Date.now() - tzOffset).toISOString().split('T')[0];
          snapshot.forEach((docSnap) => {
            const evt = docSnap.data();
            const dateStr = extractEventDateString(evt);
            if (dateStr && dateStr >= todayStr) {
              eventsDocs.push({ id: docSnap.id, ...evt, normalizedDateStr: dateStr });
            }
          });
          eventsDocs.sort((a, b) => a.normalizedDateStr.localeCompare(b.normalizedDateStr));
          setEvents(eventsDocs.slice(0, 3));
        },
        (error) => console.warn('[Realtime VitrineView] Events error:', error.message)
      )
    );

    return () => unsubs.forEach((u) => typeof u === 'function' && u());
  }, [userData?.groupId]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-amber-800 hover:text-amber-600 font-bold text-sm transition-colors w-max bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('cockpit.vitrine.back')}
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#fdf6e7] rounded-xl p-6 border border-amber-900/10 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-[#4a2e1b] font-cordel mb-1 flex items-center gap-2">
            <img src="/logos/mostrador.png" alt="Mostrador" className="w-8 h-8 rounded-full" onError={(e) => { e.target.style.display = 'none'; }} />
            {t('cockpit.vitrine.title')}
          </h2>
          <p className="text-[#8b4513] text-sm">{t('cockpit.vitrine.subtitle')}</p>
        </div>
        <button
          type="button"
          onClick={handleOpenOrganizadorVitrine}
          className="flex items-center gap-2 px-4 py-2 bg-[#d2691e] hover:bg-[#b05819] text-white font-bold text-sm rounded-lg transition-colors shadow-md cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {t('cockpit.vitrine.writeNews')}
          <ExternalLink className="w-3 h-3 opacity-70 ml-1" />
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-bold text-gray-700 mb-6 flex items-center gap-2 uppercase tracking-wider text-sm">
          <Globe className="w-4 h-4 text-indigo-600" />
          {t('cockpit.vitrine.newsTitle')}
        </h3>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <div key={i} className="h-28 bg-gray-100 rounded-xl animate-pulse" />)}
          </div>
        ) : items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {items.map((item) => (
              <div key={item.id} className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow group">
                <div>
                  <h4 className="font-bold text-gray-800 line-clamp-1">
                    {item.titre || item.title || item.nom || t('cockpit.vitrine.untitledNews')}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {item.description || item.content || item.contenu || t('cockpit.vitrine.emptyContent')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenOrganizadorVitrine}
                  className="mt-4 flex items-center justify-center gap-1.5 w-full py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:border-indigo-300 hover:text-indigo-700 hover:bg-indigo-50 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  {t('cockpit.vitrine.edit')}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <Globe className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium mb-4">{t('cockpit.vitrine.emptyNews')}</p>
            <button
              type="button"
              onClick={handleOpenOrganizadorVitrine}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 font-bold text-sm rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {t('cockpit.vitrine.publishFirst')}
            </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mt-6">
        <h3 className="font-bold text-gray-700 mb-6 flex items-center gap-2 uppercase tracking-wider text-sm">
          <Globe className="w-4 h-4 text-emerald-600" />
          {t('cockpit.vitrine.publicEventsTitle')}
        </h3>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <div key={i} className="h-28 bg-gray-100 rounded-xl animate-pulse" />)}
          </div>
        ) : events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((item) => (
              <div key={item.id} className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow group">
                <div>
                  <h4 className="font-bold text-emerald-900 line-clamp-1">
                    {item.titre || item.title || item.nom || t('cockpit.vitrine.defaultEvent')}
                  </h4>
                  <p className="text-xs text-emerald-700 mt-1">
                    {new Intl.DateTimeFormat(localeCode, { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(item.normalizedDateStr))}
                  </p>
                </div>
                <a
                  href={mostradorBaseUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex items-center justify-center gap-1.5 w-full py-1.5 bg-white border border-emerald-200 rounded-lg text-xs font-bold text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
                >
                  {t('cockpit.vitrine.viewOnShowcase')}
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-6 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <p className="text-gray-500 font-medium">{t('cockpit.vitrine.emptyEvents')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
