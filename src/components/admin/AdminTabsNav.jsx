import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

/**
 * Barre d'onglets du Back-Office Super-Admin avec compteur de demandes pilotes en attente.
 */
export default function AdminTabsNav({
  activeTab,
  onSelectTab,
  associationsCount,
  pendingPilotCount = 0,
}) {
  const { t } = useLanguage();

  const tabClass = (key) =>
    `px-4 py-2 font-bold text-xs sm:text-sm rounded-lg transition-all cursor-pointer flex items-center gap-2 ${
      activeTab === key
        ? 'bg-[#8b4513] text-[#fdf6e7] shadow-md'
        : 'bg-[#f4e8cf] text-[#4a2e1b] hover:bg-[#e8d5b5]'
    }`;

  const tabs = [
    { id: 'list', label: `${t('admin.tabs.list')} (${associationsCount})` },
    { id: 'newsletter', label: '📩 Demandes Pilotes & Newsletter', badge: pendingPilotCount },
    { id: 'matrix', label: t('admin.tabs.matrix') },
    { id: 'simulator', label: t('admin.tabs.simulator') },
    { id: 'tickets', label: '📬 Tickets' },
    { id: 'moderation', label: '🛡️ Modération' },
    { id: 'packs', label: '📦 Droits Add-ons' },
    { id: 'catalogue', label: '🛒 Éditeur Boutique' },
    { id: 'bug-tracker', label: t('admin.tabs.bugs') || '🚨 Crashs Auto' },
    { id: 'vitrine', label: '🎛️ Paramètres Vitrine' },
    { id: 'cms', label: '📝 Contenu Public' },
    { id: 'reviews', label: '🌟 Avis' },
    { id: 'analytics', label: t('admin.tabs.analytics') || '📊 Analytics' },
    { id: 'artisans', label: '🛠 Artisans' },
    { id: 'concours', label: '🏆 Gamification' },
    { id: 'axe', label: "✨ Points d'Axé" },
  ];

  return (
    <div className="flex flex-wrap border-b-2 border-gray-200 gap-2 pb-4">
      {tabs.map((tab) => (
        <button key={tab.id} type="button" onClick={() => onSelectTab(tab.id)} className={tabClass(tab.id)}>
          <span>{tab.label}</span>
          {tab.badge > 0 && (
            <span className="px-2 py-0.5 text-[11px] font-black rounded-full bg-amber-400 text-[#2c1d11]">
              {tab.badge}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
