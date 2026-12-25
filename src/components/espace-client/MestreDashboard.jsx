import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import NotificationCenter from './dashboard/NotificationCenter';
import GlobalHealthStats from './dashboard/GlobalHealthStats';
import SubscriptionPanel from './dashboard/SubscriptionPanel';
import StorageQuotaGauge from './dashboard/StorageQuotaGauge';

export default function MestreDashboard({
  associationData,
  userData,
  onNavigateHome,
  setActiveTab,
}) {
  const { t } = useLanguage();
  const isFreemium = !associationData?.unlockedPacks || associationData.unlockedPacks.length === 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h2 className="text-3xl font-black text-[#4a2e1b] font-cordel mb-2">
          {t('cockpit.dashboard.title')}
        </h2>
        {isFreemium && (
          <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg mb-4 flex items-start gap-3 shadow-sm">
            <span className="text-2xl mt-0.5">🎉</span>
            <div>
              <p className="font-bold">{t('cockpit.dashboard.freemiumTitle')}</p>
              <p className="text-sm">{t('cockpit.dashboard.freemiumBody')}</p>
            </div>
          </div>
        )}
        <p className="text-[#8b4513] text-sm md:text-base">
          {t('cockpit.dashboard.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3">
          <NotificationCenter userData={userData} />
        </div>

        <div className="lg:col-span-2">
          <GlobalHealthStats userData={userData} associationData={associationData} />
        </div>

        <div className="lg:col-span-1 flex flex-col gap-6">
          <SubscriptionPanel
            associationData={associationData}
            setActiveTab={setActiveTab}
            onNavigateHome={onNavigateHome}
          />
          <StorageQuotaGauge
            groupId={userData?.groupId || associationData?.groupId}
            associationData={associationData}
            onUpgrade={() => setActiveTab('boutique')}
          />
        </div>
      </div>
    </div>
  );
}
