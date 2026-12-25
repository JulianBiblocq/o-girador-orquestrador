import React, { useState } from 'react';
import { Lock, Flame, Store } from 'lucide-react';
import { getEcosystemUrl, DEFAULT_ECOSYSTEM_ACCESS } from '../../constants/ecosystemUrls';
import { SHOW_AFINADOR, SHOW_DANCADOR, SHOW_TERREIRO } from '../../constants/featureFlags';
import { useLanguage } from '../../hooks/useLanguage';
import { useAuth } from '../../hooks/useAuth';
import MestreUpsellModal from './MestreUpsellModal';
import MestreTopBarTileIcon from './MestreTopBarTileIcon';

/** Barre de navigation supérieure de l'espace du groupe */
export default function MestreTopBar({ associationData, activeTab, setActiveTab }) {
  const [lockedAppClicked, setLockedAppClicked] = useState(null);
  const { t } = useLanguage();
  const { currentUser, userData } = useAuth();
  const effectiveUser = currentUser;
  const effectiveUserData = userData;

  const combinedLogoUrl =
    associationData?.branding?.combinedLogoUrl || associationData?.combinedLogoUrl || null;
  const rawAssocLogoUrl =
    associationData?.branding?.logoUrl || associationData?.logoUrl || null;

  // Vérification des droits d'accès aux applications et packs
  const hasPack = (packId) => {
    if (associationData?.isAdmin || associationData?.role === 'admin') return true;
    if (associationData?.appAccess?.[packId] === false) return false;
    if (associationData?.appAccess?.[packId] === true) return true;

    const isTrial = associationData?.subscription?.plan === 'trial' ||
                    associationData?.subscriptionStatus === 'trial' ||
                    associationData?.planType === 'trial';
    if (isTrial) return true;

    if (packId === 'cantador' || packId === 'afinador') {
      return (associationData?.ecosystemAccess?.[packId] ?? DEFAULT_ECOSYSTEM_ACCESS[packId]) !== false;
    }

    const packs = associationData?.unlockedPacks;
    if (!packs && (packId === 'manager' || packId === 'sequenceur' || packId === 'vitrine')) return true;

    const safePacks = packs || [];
    let userMaxLevel = 1;
    for (const p of safePacks) {
      if (p.includes('integrale')) userMaxLevel = Math.max(userMaxLevel, 4);
      else if (p.includes('gestion')) userMaxLevel = Math.max(userMaxLevel, 3);
      else if (p.includes('createur')) userMaxLevel = Math.max(userMaxLevel, 2);
    }

    let requiredLevel = 5;
    if (packId === 'dancador' || packId === 'integrale') requiredLevel = 4;
    if (packId === 'manager' || packId === 'vitrine' || packId === 'gestion') requiredLevel = 3;
    if (packId === 'sequenceur' || packId === 'createur') requiredLevel = 2;

    return safePacks.some(p => p.includes(packId) || p.includes(`${packId}-solo`)) || userMaxLevel >= requiredLevel;
  };

  // Styles communs pour les onglets dorés du Hub
  const goldStyle = {
    colorActive: 'bg-[#5c3a21] border-amber-500',
    colorHover: 'hover:bg-[#4a2e1b] hover:border-amber-400',
    textActive: 'text-amber-400',
    textHover: 'group-hover:text-amber-400',
    descTextActive: 'text-amber-200',
    descTextHover: 'group-hover:text-amber-200',
  };

  // Liste des applications et outils du Hub (i18n cockpit.topBar.*)
  const apps = [
    {
      id: 'dashboard', label: t('cockpit.topBar.dashboard.label'), desc: t('cockpit.topBar.dashboard.desc'), iconUrl: '/logos/dashboard.png', isOwned: true,
      colorActive: 'bg-[#8b4513] border-amber-500', colorHover: 'hover:bg-[#6e370f] hover:border-amber-400',
      textActive: 'text-amber-400', textHover: 'group-hover:text-amber-400', descTextActive: 'text-amber-200', descTextHover: 'group-hover:text-amber-200'
    },
    {
      id: 'manager', label: t('cockpit.topBar.manager.label'), desc: t('cockpit.topBar.manager.desc'), iconUrl: combinedLogoUrl || rawAssocLogoUrl || '/logos/organizador.png', isOwned: hasPack('manager'), url: getEcosystemUrl('organizador'),
      colorActive: 'bg-[#fdf6e7] border-[#d4b895]', colorHover: 'hover:bg-[#fdf6e7] hover:border-[#d4b895]',
      textActive: 'text-[#4a2e1b]', textHover: 'group-hover:text-[#4a2e1b]', descTextActive: 'text-[#8b4513]', descTextHover: 'group-hover:text-[#8b4513]'
    },
    {
      id: 'sequenceur', label: t('cockpit.topBar.sequenceur.label'), desc: t('cockpit.topBar.sequenceur.desc'), iconUrl: '/logos/sequenciador.png', isOwned: hasPack('sequenceur'), url: getEcosystemUrl('sequenceur'),
      colorActive: 'bg-[#1a1a1a] border-[#000000]', colorHover: 'hover:bg-[#1a1a1a] hover:border-[#000000]',
      textActive: 'text-white', textHover: 'group-hover:text-white', descTextActive: 'text-gray-300', descTextHover: 'group-hover:text-gray-300'
    },
    {
      id: 'dancador', label: t('cockpit.topBar.dancador.label'), desc: t('cockpit.topBar.dancador.desc'), iconUrl: '/logos/dancador.png', isOwned: hasPack('dancador'), enabled: SHOW_DANCADOR, url: getEcosystemUrl('dancador'),
      colorActive: 'bg-[#b22222] border-[#8b0000]', colorHover: 'hover:bg-[#b22222] hover:border-[#8b0000]',
      textActive: 'text-white', textHover: 'group-hover:text-white', descTextActive: 'text-red-100', descTextHover: 'group-hover:text-red-100'
    },
    {
      id: 'cantador', label: t('cockpit.topBar.cantador.label'), desc: t('cockpit.topBar.cantador.desc'), iconUrl: '/logos/cantador.png', isOwned: hasPack('cantador'), url: getEcosystemUrl('cantador'),
      colorActive: 'bg-[#3730a3] border-indigo-400', colorHover: 'hover:bg-[#312e81] hover:border-indigo-300',
      textActive: 'text-indigo-200', textHover: 'group-hover:text-indigo-200', descTextActive: 'text-indigo-100', descTextHover: 'group-hover:text-indigo-100'
    },
    {
      id: 'afinador', label: t('cockpit.topBar.afinador.label'), desc: t('cockpit.topBar.afinador.desc'), title: t('cockpit.topBar.afinador.title'), iconUrl: '/logos/afinador.png', isOwned: hasPack('afinador'), enabled: SHOW_AFINADOR, url: getEcosystemUrl('afinador'),
      colorActive: 'bg-[#0f766e] border-amber-400', colorHover: 'hover:bg-[#115e59] hover:border-amber-300',
      textActive: 'text-amber-200', textHover: 'group-hover:text-amber-200', descTextActive: 'text-teal-100', descTextHover: 'group-hover:text-teal-100'
    },
    {
      id: 'vitrine', label: t('cockpit.topBar.vitrine.label'), desc: t('cockpit.topBar.vitrine.desc'), iconUrl: rawAssocLogoUrl || '/logos/mostrador.png', isOwned: hasPack('vitrine'), url: getEcosystemUrl('mostrador'),
      colorActive: 'bg-[#d2691e] border-[#b05819]', colorHover: 'hover:bg-[#d2691e] hover:border-[#b05819]',
      textActive: 'text-white', textHover: 'group-hover:text-white', descTextActive: 'text-orange-100', descTextHover: 'group-hover:text-orange-100'
    },
    {
      id: 'terreiro', label: t('cockpit.topBar.terreiro.label'), desc: t('cockpit.topBar.terreiro.desc'), isIcon: true, isOwned: true, enabled: SHOW_TERREIRO,
      iconComponent: <Flame className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />,
      colorActive: 'bg-[#b05819] border-amber-400', colorHover: 'hover:bg-[#d2691e] hover:border-amber-300',
      textActive: 'text-white', textHover: 'group-hover:text-white', descTextActive: 'text-amber-100', descTextHover: 'group-hover:text-amber-100'
    },
    {
      id: 'boutique', label: t('cockpit.topBar.boutique.label'), desc: t('cockpit.topBar.boutique.desc'), isIcon: true, isOwned: true,
      iconComponent: <Store className="w-8 h-8 text-amber-200 group-hover:scale-110 transition-transform" />,
      ...goldStyle
    },
    {
      id: 'profile', label: t('cockpit.topBar.profile.label'), desc: t('cockpit.topBar.profile.desc'), isAvatar: true, isOwned: true,
      ...goldStyle
    }
  ].filter(app => app.enabled !== false);

  return (
    <div className="bg-[#4a2e1b] rounded-xl shadow-lg p-4 mb-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[url('/assets/texture.png')] mix-blend-overlay pointer-events-none"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="text-white flex-shrink-0 hidden xl:flex flex-col items-center justify-center mr-2 bg-amber-500/10 px-2 py-2.5 rounded-lg border border-amber-500/20 gap-2">
          <span className="text-xs font-black uppercase font-cordel text-amber-500 leading-none">H</span>
          <span className="text-xs font-black uppercase font-cordel text-amber-500 leading-none">U</span>
          <span className="text-xs font-black uppercase font-cordel text-amber-500 leading-none">B</span>
        </div>

        <div className="flex flex-wrap md:flex-nowrap justify-center md:justify-end gap-1 sm:gap-2 w-full">
          {apps.map(app => (
            <button
              key={app.id}
              type="button"
              title={app.title || `${app.label} — ${app.desc}`}
              onClick={() => {
                if (app.isOwned && setActiveTab) setActiveTab(app.id);
                else if (!app.isOwned) setLockedAppClicked(app);
              }}
              className={`relative flex flex-col items-center justify-center p-2 sm:p-3 rounded-lg border-2 transition-all group outline-none ${
                app.isOwned
                  ? activeTab === app.id
                    ? `${app.colorActive} shadow-md transform scale-[1.02]`
                    : `bg-[#5c3a21] border-[#8b4513]/50 cursor-pointer shadow-sm ${app.colorHover}`
                  : 'bg-[#3d2516] border-[#4a2e1b] opacity-60 grayscale cursor-pointer hover:opacity-80'
              } flex-1 min-w-[75px] md:max-w-none`}
            >
              <div className="relative mb-2 flex items-center justify-center h-10 w-10 shrink-0">
                <MestreTopBarTileIcon
                  app={app}
                  combinedLogoUrl={combinedLogoUrl}
                  rawAssocLogoUrl={rawAssocLogoUrl}
                  currentUser={effectiveUser}
                  userData={effectiveUserData}
                />
                {!app.isOwned && (
                  <div className="absolute -top-1 -right-1 bg-gray-800 text-gray-300 p-1 rounded-full shadow-lg">
                    <Lock className="w-3 h-3" />
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center justify-start w-full">
                <span className={`h-8 flex items-center justify-center text-[11px] font-bold uppercase tracking-wider mb-0.5 text-center leading-tight line-clamp-2 ${activeTab === app.id ? app.textActive : `text-gray-300 ${app.textHover}`}`}>
                  {app.label}
                </span>
                <span className={`h-6 flex items-start justify-center text-[9px] text-center leading-tight line-clamp-2 ${activeTab === app.id ? app.descTextActive : `text-gray-400 ${app.descTextHover}`}`}>
                  {app.desc}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <MestreUpsellModal
        lockedApp={lockedAppClicked}
        onClose={() => setLockedAppClicked(null)}
        onDiscoverPacks={() => {
          setLockedAppClicked(null);
          if (setActiveTab) setActiveTab('boutique');
        }}
      />
    </div>
  );
}
