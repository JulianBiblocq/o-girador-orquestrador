import React from 'react';
import { getEcosystemUrl } from '../../constants/ecosystemUrls';
import { SHOW_AFINADOR, SHOW_DANCADOR } from '../../constants/featureFlags';
import { useLanguage } from '../../hooks/useLanguage';
import { isModifiedLinkClick } from '../../utils/routeMatcher';

/**
 * Menu déroulant de l'espace connecté dans l'en-tête desktop.
 */
export default function HeaderUserMenu({
  launchingApp,
  onAppLaunch,
  onNavigateSpace,
  onOpenReview,
  onLogout,
}) {
  const { t } = useLanguage();
  const connecting = t('header.connecting');

  return (
    <div className="absolute right-0 top-full mt-2 w-48 bg-[#fdf6e7] rounded-lg shadow-xl border border-[#8b4513]/20 overflow-hidden z-50">
      <a
        href="/espace-client"
        onClick={(e) => {
          if (isModifiedLinkClick(e)) return;
          e.preventDefault();
          onNavigateSpace();
        }}
        className="block w-full text-left px-4 py-3 text-xs text-[#4a2e1b] font-semibold hover:bg-[#f4e8cf] transition-colors cursor-pointer border-b border-[#8b4513]/10"
      >
        {t('header.accessSpace')}
      </a>
      <a
        href={getEcosystemUrl('organizador')}
        onClick={(e) => onAppLaunch(e, getEcosystemUrl('organizador'), 'organizador')}
        className={`block w-full text-left px-4 py-2 text-xs text-[#4a2e1b] font-semibold hover:bg-[#f4e8cf] transition-colors cursor-pointer ${
          launchingApp === 'organizador' ? 'opacity-50 animate-pulse' : ''
        }`}
      >
        {launchingApp === 'organizador' ? connecting : 'Organizador'}
      </a>
      <a
        href={getEcosystemUrl('mostrador')}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full text-left px-4 py-2 text-xs text-[#4a2e1b] font-semibold hover:bg-[#f4e8cf] transition-colors cursor-pointer"
      >
        {t('header.mostradorLabel')}
      </a>
      <a
        href={getEcosystemUrl('sequenciador')}
        onClick={(e) => onAppLaunch(e, getEcosystemUrl('sequenciador'), 'sequenciador')}
        className={`block w-full text-left px-4 py-2 text-xs text-[#4a2e1b] font-semibold hover:bg-[#f4e8cf] transition-colors cursor-pointer ${
          launchingApp === 'sequenciador' ? 'opacity-50 animate-pulse' : ''
        }`}
      >
        {launchingApp === 'sequenciador' ? connecting : 'Sequenciador'}
      </a>
      <a
        href={getEcosystemUrl('cantador')}
        onClick={(e) => onAppLaunch(e, getEcosystemUrl('cantador'), 'cantador')}
        className={`block w-full text-left px-4 py-2 text-xs text-[#4a2e1b] font-semibold hover:bg-[#f4e8cf] transition-colors cursor-pointer ${
          !SHOW_AFINADOR && !SHOW_DANCADOR ? 'border-b border-[#8b4513]/10' : ''
        } ${launchingApp === 'cantador' ? 'opacity-50 animate-pulse' : ''}`}
      >
        {launchingApp === 'cantador' ? connecting : 'Cantador'}
      </a>
      {SHOW_AFINADOR && (
        <a
          href={getEcosystemUrl('afinador')}
          onClick={(e) => onAppLaunch(e, getEcosystemUrl('afinador'), 'afinador')}
          title={t('triptyque.afinador.badge')}
          className={`block w-full text-left px-4 py-2 text-xs text-[#4a2e1b] font-semibold hover:bg-[#f4e8cf] transition-colors cursor-pointer ${
            !SHOW_DANCADOR ? 'border-b border-[#8b4513]/10' : ''
          } ${launchingApp === 'afinador' ? 'opacity-50 animate-pulse' : ''}`}
        >
          {launchingApp === 'afinador' ? connecting : 'Afinador'}
        </a>
      )}
      {SHOW_DANCADOR && (
        <a
          href={getEcosystemUrl('dancador')}
          onClick={(e) => onAppLaunch(e, getEcosystemUrl('dancador'), 'dancador')}
          className={`block w-full text-left px-4 py-2 text-xs text-[#4a2e1b] font-semibold hover:bg-[#f4e8cf] transition-colors cursor-pointer border-b border-[#8b4513]/10 ${
            launchingApp === 'dancador' ? 'opacity-50 animate-pulse' : ''
          }`}
        >
          {launchingApp === 'dancador' ? connecting : 'Dançador'}
        </a>
      )}
      <button
        type="button"
        onClick={onOpenReview}
        className="w-full text-left px-4 py-2 text-xs text-[#4a2e1b] font-semibold hover:bg-[#f4e8cf] transition-colors cursor-pointer border-b border-[#8b4513]/10"
      >
        {t('header.leaveReview')}
      </button>
      <button
        type="button"
        onClick={onLogout}
        className="w-full text-left px-4 py-3 text-xs text-[#8b4513] font-semibold hover:bg-[#f4e8cf] transition-colors cursor-pointer"
      >
        {t('header.logout')}
      </button>
    </div>
  );
}
