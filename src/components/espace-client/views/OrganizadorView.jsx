import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, ExternalLink, Calendar, Edit3 } from 'lucide-react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../../../services/firebase';
import { useLanguage } from '../../../hooks/useLanguage';
import EventsAnalysisModal from '../modals/EventsAnalysisModal';
import { extractEventDateString } from '../modals/eventsAnalysisHelpers';
import { launchCrossApp } from '../../../utils/crossAppAuth';
import { getEcosystemUrl } from '../../../constants/ecosystemUrls';
import { buildGroupQueryVariants } from '../../../utils/tenantGroupHelpers';

export default function OrganizadorView({ userData, onBack }) {
  const { t, language } = useLanguage();
  const localeCode = language === 'pt-BR' || language === 'pt' ? 'pt-BR' : 'fr-FR';
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEventsModalOpen, setIsEventsModalOpen] = useState(false);

  const handleOpenOrganizador = (path = '') => {
    const url = getEcosystemUrl('organizador', path);
    launchCrossApp(url, { appKey: 'organizador', appLabel: 'Organizador' });
  };

  useEffect(() => {
    const groupVariants = buildGroupQueryVariants(userData?.groupId);
    if (groupVariants.length === 0) {
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'events'), where('groupId', 'in', groupVariants));
    const unsub = onSnapshot(
      q,
      (snapshot) => {
        const todayStr = new Date().toISOString().split('T')[0];
        const docs = [];
        snapshot.forEach((docSnap) => {
          const evt = docSnap.data();
          const dateStr = extractEventDateString(evt);
          if (dateStr && dateStr >= todayStr) {
            docs.push({ id: docSnap.id, ...evt, normalizedDateStr: dateStr });
          }
        });
        docs.sort((a, b) => a.normalizedDateStr.localeCompare(b.normalizedDateStr));
        setItems(docs.slice(0, 3));
        setLoading(false);
      },
      (error) => {
        console.warn('[Realtime OrganizadorView] Error:', error.message);
        setLoading(false);
      }
    );

    return () => unsub();
  }, [userData?.groupId]);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    return new Intl.DateTimeFormat(localeCode, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date(dateStr));
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-amber-800 hover:text-amber-600 font-bold text-sm transition-colors w-max bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('cockpit.organizador.back')}
      </button>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#fdf6e7] rounded-xl p-6 border border-amber-900/10 shadow-sm">
        <div>
          <h2 className="text-2xl font-black text-[#4a2e1b] font-cordel mb-1 flex items-center gap-2">
            <img src="/logos/organizador.png" alt="Organizador" className="w-8 h-8 rounded-lg" onError={(e) => { e.target.style.display = 'none'; }} />
            Organizador
          </h2>
          <p className="text-[#8b4513] text-sm">{t('cockpit.organizador.subtitle')}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setIsEventsModalOpen(true)}
            className="px-4 py-2 bg-white hover:bg-gray-50 text-gray-700 font-bold text-sm rounded-lg border border-gray-200 transition-colors shadow-sm cursor-pointer"
          >
            {t('cockpit.organizador.fullAgenda')}
          </button>
          <a
            href={getEcosystemUrl('organizador', '/agenda')}
            onClick={(e) => { e.preventDefault(); handleOpenOrganizador('/agenda'); }}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-[#d2691e] hover:bg-[#b05819] text-white font-bold text-sm rounded-lg transition-colors shadow-md"
          >
            <Plus className="w-4 h-4" />
            {t('cockpit.organizador.createEvent')}
            <ExternalLink className="w-3 h-3 opacity-70 ml-1" />
          </a>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-bold text-gray-700 mb-6 flex items-center gap-2 uppercase tracking-wider text-sm">
          <Calendar className="w-4 h-4 text-emerald-600" />
          {t('cockpit.organizador.upcomingTitle')}
        </h3>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => <div key={i} className="h-28 bg-gray-100 rounded-xl animate-pulse" />)}
          </div>
        ) : items.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {items.map((item) => (
              <div key={item.id} className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow group">
                <div>
                  <h4 className="font-bold text-gray-800 line-clamp-1">
                    {item.titre || item.title || item.nom || t('cockpit.organizador.defaultTitle')}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {formatDate(item.normalizedDateStr)} {item.time || item.heure ? `- ${item.time || item.heure}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleOpenOrganizador(item.id ? `/app/agenda?eventId=${encodeURIComponent(item.id)}` : '/agenda')}
                  className="mt-4 flex items-center justify-center gap-1.5 w-full py-1.5 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-700 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  {t('cockpit.organizador.manage')}
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <Calendar className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium mb-4">{t('cockpit.organizador.empty')}</p>
            <a
              href={getEcosystemUrl('organizador', '/agenda')}
              onClick={(e) => { e.preventDefault(); handleOpenOrganizador('/agenda'); }}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 hover:bg-emerald-200 font-bold text-sm rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" />
              {t('cockpit.organizador.planFirst')}
            </a>
          </div>
        )}
      </div>

      {isEventsModalOpen && (
        <EventsAnalysisModal groupId={userData?.groupId} onClose={() => setIsEventsModalOpen(false)} />
      )}
    </div>
  );
}
