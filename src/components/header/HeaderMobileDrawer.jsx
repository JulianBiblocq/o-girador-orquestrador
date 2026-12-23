import React from 'react';
import { X, PlayCircle } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import LanguageSwitcher from '../common/LanguageSwitcher';
import { scrollToPilotAccess } from '../../utils/pilotNavigation';
import HeaderMobileAuth from './HeaderMobileAuth';
import HeaderMobileUniverses from './HeaderMobileUniverses';

/**
 * Tiroir de navigation mobile & tablette (< 1024px) entièrement bilingue.
 */
export default function HeaderMobileDrawer({
  isOpen,
  onClose,
  activeUniverse,
  onUniverseClick,
  activeView,
  onNavigate,
  hubSettings,
  currentUser,
  userData,
  onLogin,
  onLogout,
  onOpenReview,
  onAppLaunch,
  launchingApp,
}) {
  const { t } = useLanguage();
  if (!isOpen) return null;

  const scrollToSection = (sectionId) => {
    if (activeView !== 'home') {
      onNavigate('home');
      setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[200] lg:hidden flex justify-end">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />
      <div className="relative w-4/5 max-w-sm bg-[#fdf6e7] border-l-4 border-[#8b4513] h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between z-10">
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b-2 border-[#4a2e1b]/20 pb-4">
            <div className="flex items-center gap-2">
              <span className="text-xl">🥁</span>
              <span className="font-extrabold text-base text-[#4a2e1b] font-cordel">{t('header.menuTitle')}</span>
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 bg-[#f4e8cf] text-[#4a2e1b] hover:bg-[#ebd8b3] rounded-full border border-[#8b4513]/40 cursor-pointer"
                aria-label={t('header.closeMenu')}
              >
                <X className="w-5 h-5 text-[#8b4513]" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              scrollToPilotAccess(activeView, onNavigate);
            }}
            className="w-full py-2.5 px-4 bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-extrabold text-xs rounded-xl shadow-md border-2 border-[#4a2e1b] cursor-pointer text-center"
          >
            {t('header.equipGroup')}
          </button>

          <HeaderMobileUniverses
            activeUniverse={activeUniverse}
            onUniverseClick={onUniverseClick}
            onClose={onClose}
          />

          <div className="space-y-2">
            <div className="text-[11px] font-bold text-[#8b4513] uppercase tracking-wider px-1 font-cordel">{t('header.mainPages')}</div>
            <nav className="flex flex-col space-y-1">
              <button
                type="button"
                onClick={() => { onNavigate('home'); onClose(); }}
                className={`text-left px-3.5 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${activeView === 'home' ? 'bg-[#8b4513] text-[#fdf6e7] shadow' : 'text-[#4a2e1b] hover:bg-[#f4e8cf]'}`}
              >
                {t('header.nav.home')}
              </button>
              <a href="#triptyque" onClick={(e) => { e.preventDefault(); scrollToSection('triptyque'); }} className="text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#4a2e1b] hover:bg-[#f4e8cf]">
                {t('header.nav.triptyque')}
              </a>
              <a href="#avis" onClick={(e) => { e.preventDefault(); scrollToSection('avis'); }} className="text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#4a2e1b] hover:bg-[#f4e8cf]">
                {t('header.reviews')}
              </a>
              {hubSettings?.showPricing && (
                <a href="#tarifs" onClick={(e) => { e.preventDefault(); scrollToSection('tarifs'); }} className="text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#4a2e1b] hover:bg-[#f4e8cf]">
                  {t('header.nav.tarifs')}
                </a>
              )}
              {hubSettings?.showTutorials && (
                <button type="button" onClick={() => { onNavigate('tutos'); onClose(); }} className="text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#4a2e1b] hover:bg-[#f4e8cf] flex items-center justify-between cursor-pointer">
                  <span>{t('header.nav.tutos')}</span>
                  <PlayCircle className="w-4 h-4 text-[#8b4513]" />
                </button>
              )}
              {hubSettings?.showAddons && (
                <a href="#boutique" onClick={(e) => { e.preventDefault(); scrollToSection('boutique'); }} className="text-left px-3.5 py-2.5 rounded-lg text-xs font-semibold text-[#4a2e1b] hover:bg-[#f4e8cf]">
                  {t('header.nav.boutique')}
                </a>
              )}
            </nav>
          </div>
        </div>

        <div className="pt-4 border-t border-[#4a2e1b]/20 space-y-3">
          <HeaderMobileAuth
            currentUser={currentUser}
            userData={userData}
            onLogin={onLogin}
            onLogout={onLogout}
            onNavigate={onNavigate}
            onClose={onClose}
            onOpenReview={onOpenReview}
            onAppLaunch={onAppLaunch}
            launchingApp={launchingApp}
          />
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 bg-[#4a2e1b] hover:bg-[#2c1d11] text-[#fdf6e7] font-bold text-xs rounded-lg flex items-center justify-center gap-2 cursor-pointer shadow"
          >
            <X className="w-4 h-4 text-white" />
            <span>{t('header.closeMenu')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
