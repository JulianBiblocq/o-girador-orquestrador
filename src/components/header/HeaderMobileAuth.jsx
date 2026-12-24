import React from 'react';
import { LogIn } from 'lucide-react';
import { getEcosystemUrl } from '../../constants/ecosystemUrls';
import { SHOW_AFINADOR, SHOW_DANCADOR } from '../../constants/featureFlags';
import { useLanguage } from '../../hooks/useLanguage';
import UserAvatar from '../ui/UserAvatar';
import { isModifiedLinkClick } from '../../utils/routeMatcher';

/**
 * Bloc d'authentification et liens apps pour le tiroir mobile.
 */
export default function HeaderMobileAuth({
  currentUser,
  userData,
  onLogin,
  onLogout,
  onNavigate,
  onClose,
  onOpenReview,
  onAppLaunch,
  launchingApp,
}) {
  const { t } = useLanguage();
  const connecting = t('header.connecting');

  if (!currentUser) {
    return (
      <button
        type="button"
        onClick={async () => {
          await onLogin();
          onClose();
        }}
        className="w-full py-2.5 bg-[#4a2e1b] hover:bg-[#2c1d11] text-[#fdf6e7] font-bold text-xs rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow-md"
      >
        <LogIn className="w-4 h-4" />
        <span>{t('header.login')}</span>
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-1 pl-3 border-l-2 border-[#8b4513]/25">
      <a
        href="/espace-client"
        onClick={(e) => {
          if (isModifiedLinkClick(e)) return;
          e.preventDefault();
          onNavigate('/espace-client');
          onClose();
        }}
        className="text-left py-1.5 text-[#4a2e1b] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
      >
        <UserAvatar userData={userData} currentUser={currentUser} size="sm" />
        <span>{t('header.accessSpace')}</span>
      </a>
      <a href={getEcosystemUrl('organizador')} onClick={(e) => onAppLaunch(e, getEcosystemUrl('organizador'), 'organizador')} className="text-left py-1 text-[#4a2e1b] text-xs font-semibold">
        {launchingApp === 'organizador' ? connecting : 'Organizador'}
      </a>
      <a href={getEcosystemUrl('mostrador')} target="_blank" rel="noopener noreferrer" className="text-left py-1 text-[#4a2e1b] text-xs font-semibold">
        Mostrador
      </a>
      <a href={getEcosystemUrl('sequenciador')} onClick={(e) => onAppLaunch(e, getEcosystemUrl('sequenciador'), 'sequenciador')} className="text-left py-1 text-[#4a2e1b] text-xs font-semibold">
        {launchingApp === 'sequenciador' ? connecting : 'Sequenciador'}
      </a>
      <a href={getEcosystemUrl('cantador')} onClick={(e) => onAppLaunch(e, getEcosystemUrl('cantador'), 'cantador')} className="text-left py-1 text-[#4a2e1b] text-xs font-semibold">
        {launchingApp === 'cantador' ? connecting : 'Cantador'}
      </a>
      {SHOW_AFINADOR && (
        <a href={getEcosystemUrl('afinador')} onClick={(e) => onAppLaunch(e, getEcosystemUrl('afinador'), 'afinador')} className="text-left py-1 text-[#4a2e1b] text-xs font-semibold">
          {launchingApp === 'afinador' ? connecting : 'Afinador'}
        </a>
      )}
      {SHOW_DANCADOR && (
        <a href={getEcosystemUrl('dancador')} onClick={(e) => onAppLaunch(e, getEcosystemUrl('dancador'), 'dancador')} className="text-left py-1 text-[#4a2e1b] text-xs font-semibold">
          {launchingApp === 'dancador' ? connecting : 'Dançador'}
        </a>
      )}
      <button type="button" onClick={() => { onOpenReview(); onClose(); }} className="text-left py-1 text-[#4a2e1b] text-xs font-semibold cursor-pointer">
        {t('header.leaveReview')}
      </button>
      <button type="button" onClick={() => { onLogout(); onClose(); }} className="text-left py-1 text-[#8b4513] text-xs font-semibold cursor-pointer">
        {t('header.logout')}
      </button>
    </div>
  );
}
