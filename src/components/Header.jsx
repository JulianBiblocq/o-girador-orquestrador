import React, { useState } from 'react';
import { Menu, ChevronDown, Compass, PlayCircle, User, LogIn, ShoppingBag } from 'lucide-react';
import universData from '../data/univers.json';
import { useLanguage } from '../hooks/useLanguage';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../context/CartContext';
import AxePointsBadge from './AxePointsBadge';
import LeaveReviewModal from './espace-client/LeaveReviewModal';
import OrquestradorStamp from './common/OrquestradorStamp';
import LanguageSwitcher from './common/LanguageSwitcher';
import HeaderUserMenu from './header/HeaderUserMenu';
import HeaderMobileDrawer from './header/HeaderMobileDrawer';
import { launchCrossApp } from '../utils/crossAppAuth';
import { ECOSYSTEM_APPS_REGISTRY } from '../constants/ecosystemUrls';
import { scrollToPilotAccess } from '../utils/pilotNavigation';

export default function Header({
  activeUniverse,
  onSelectUniverse,
  activeView,
  onNavigate,
  onOpenTeaser,
  hubSettings = { showPricing: true, showAddons: true, showTutorials: true },
}) {
  const { t } = useLanguage();
  const { currentUser, userData, loginWithGoogle, logout } = useAuth();
  const { cartItems, toggleCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [universeDropdownOpen, setUniverseDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [launchingApp, setLaunchingApp] = useState(null);

  const handleAppLaunch = async (e, url, appKey) => {
    e.preventDefault();
    if (launchingApp) return;
    setLaunchingApp(appKey);
    try {
      const label = ECOSYSTEM_APPS_REGISTRY[appKey]?.label || appKey;
      await launchCrossApp(url || appKey, { appKey, appLabel: label });
    } finally {
      setLaunchingApp(null);
    }
  };

  const handleUniverseClick = (universe) => {
    setUniverseDropdownOpen(false);
    if (universe.status === 'active') onSelectUniverse(universe.id);
    else onOpenTeaser(universe);
  };

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
      onNavigate('espace-client');
    } catch (e) {
      console.error('Login failed', e);
    }
  };

  const scrollToHomeAnchor = (e, sectionId) => {
    if (activeView !== 'home') {
      e.preventDefault();
      onNavigate('home');
      setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-[100] bg-[#fdf6e7]/95 backdrop-blur border-b-2 border-[#4a2e1b] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-2 sm:gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 cursor-pointer shrink-0" onClick={() => onNavigate('home')}>
              <img
                src="/logos/orquestrador.png"
                alt="Logo O Girador"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-[#8b4513] shadow-sm transition-transform hover:scale-105 shrink-0 object-cover"
              />
              <div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-extrabold text-base sm:text-xl text-[#4a2e1b] tracking-wider font-cordel lino-distressed leading-none">
                    {t('header.title')}
                  </span>
                  <OrquestradorStamp size="sm" className="hidden md:inline-flex" />
                </div>
                <p className="text-[10px] sm:text-[11px] text-[#8b4513] font-medium hidden md:block">
                  {t('header.tagline')}
                </p>
              </div>
            </div>

            <div className="relative hidden xl:block">
              <button
                type="button"
                onClick={() => setUniverseDropdownOpen(!universeDropdownOpen)}
                className="flex items-center gap-2 bg-[#f4e8cf] hover:bg-[#ebd8b3] text-[#4a2e1b] px-3 py-1.5 rounded-lg border-2 border-[#8b4513]/40 font-semibold text-xs transition-all cursor-pointer shadow-sm"
              >
                <Compass className="w-3.5 h-3.5 text-[#8b4513]" />
                <span><strong>{t(`universes.${activeUniverse}.name`)}</strong></span>
                <ChevronDown className={`w-3.5 h-3.5 text-[#8b4513] transition-transform ${universeDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {universeDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-72 bg-[#fdf6e7] border-2 border-[#4a2e1b] rounded-lg shadow-xl py-2 z-50">
                  <div className="px-3 py-1 text-[11px] font-bold text-[#8b4513] uppercase tracking-wider border-b border-[#8b4513]/20 mb-1">
                    {t('header.changeUniverse')}
                  </div>
                  {universData.universes.map((uni) => (
                    <button
                      key={uni.id}
                      type="button"
                      onClick={() => handleUniverseClick(uni)}
                      className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between hover:bg-[#f4e8cf] transition-colors cursor-pointer ${
                        uni.id === activeUniverse ? 'bg-[#f4e8cf] font-bold text-[#8b4513]' : 'text-[#2c1d11]'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{t(`universes.${uni.id}.name`)}</div>
                        <div className="text-[10px] text-gray-600">{t(`universes.${uni.id}.subtitle`)}</div>
                      </div>
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${uni.status === 'active' ? 'bg-green-700 text-white' : 'bg-amber-700 text-white'}`}>
                        {t(`universes.${uni.id}.badge`)}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <nav className="hidden lg:flex items-center gap-4 text-[13px] font-bold text-[#4a2e1b]">
              <a href="#triptyque" onClick={(e) => scrollToHomeAnchor(e, 'triptyque')} className="hover:text-[#d2691e] transition-colors">
                {t('header.applications')}
              </a>
              <a href="#avis" onClick={(e) => scrollToHomeAnchor(e, 'avis')} className="hover:text-[#d2691e] transition-colors">
                {t('header.reviews')}
              </a>
              {hubSettings?.showAddons && (
                <a href="#boutique" onClick={(e) => scrollToHomeAnchor(e, 'boutique')} className="hover:text-[#e67e22] transition-colors cursor-pointer">
                  {t('header.shop')}
                </a>
              )}
              {hubSettings?.showPricing && (
                <a href="#tarifs" onClick={(e) => scrollToHomeAnchor(e, 'tarifs')} className="hover:text-[#d2691e] transition-colors">
                  {t('header.pricing')}
                </a>
              )}

              <a
                href="#equiper-mon-groupe"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToPilotAccess(activeView, onNavigate);
                }}
                className="px-3 py-1.5 bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] rounded-lg text-xs font-extrabold border border-[#4a2e1b] shadow-sm transition-colors whitespace-nowrap"
              >
                {t('header.equipGroup')}
              </a>

              <LanguageSwitcher />

              {hubSettings?.showTutorials && (
                <button
                  type="button"
                  onClick={() => onNavigate('tutos')}
                  className="hover:text-[#d2691e] transition-colors flex items-center justify-center p-1.5 rounded-full hover:bg-[#f4e8cf] cursor-pointer"
                  title={t('header.nav.tutos')}
                >
                  <PlayCircle className="w-4 h-4 text-[#8b4513]" />
                </button>
              )}

              {!currentUser ? (
                <button
                  type="button"
                  onClick={handleLogin}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#4a2e1b] text-[#fdf6e7] rounded-lg text-xs font-bold hover:bg-[#2c1d11] transition-colors cursor-pointer shadow-sm whitespace-nowrap"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{t('header.login')}</span>
                </button>
              ) : (
                <div className="relative flex items-center gap-2">
                  <AxePointsBadge />
                  <button
                    type="button"
                    onClick={toggleCart}
                    className="relative flex items-center justify-center p-2 rounded-full hover:bg-[#f4e8cf] transition-colors cursor-pointer"
                    title={t('header.viewCart')}
                  >
                    <ShoppingBag className="w-5 h-5 text-[#8b4513]" />
                    {cartItems.length > 0 && (
                      <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center">
                        {cartItems.length}
                      </span>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f4e8cf] text-[#4a2e1b] border border-[#8b4513] rounded-lg text-xs font-bold hover:bg-[#ebd8b3] transition-colors cursor-pointer shadow-sm"
                  >
                    <User className="w-4 h-4 text-[#8b4513]" />
                    <span>{t('header.mySpace')}</span>
                    <ChevronDown className="w-3 h-3 text-[#8b4513]" />
                  </button>

                  {userDropdownOpen && (
                    <HeaderUserMenu
                      launchingApp={launchingApp}
                      onAppLaunch={handleAppLaunch}
                      onNavigateSpace={() => {
                        onNavigate('espace-client');
                        setUserDropdownOpen(false);
                      }}
                      onOpenReview={() => {
                        setShowReviewModal(true);
                        setUserDropdownOpen(false);
                      }}
                      onLogout={() => {
                        logout();
                        setUserDropdownOpen(false);
                      }}
                    />
                  )}
                </div>
              )}
            </nav>

            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <LanguageSwitcher />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-lg bg-[#f4e8cf] text-[#4a2e1b] hover:bg-[#ebd8b3] border border-[#8b4513]/40 cursor-pointer shadow-sm flex items-center gap-1.5"
                aria-label={t('header.openMenu')}
              >
                <Menu className="w-5 h-5 text-[#8b4513]" />
                <span className="text-xs font-bold text-[#4a2e1b] hidden sm:inline">{t('header.menuLabel')}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <HeaderMobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeUniverse={activeUniverse}
        onUniverseClick={handleUniverseClick}
        activeView={activeView}
        onNavigate={onNavigate}
        hubSettings={hubSettings}
        currentUser={currentUser}
        onLogin={handleLogin}
        onLogout={logout}
        onOpenReview={() => setShowReviewModal(true)}
        onAppLaunch={handleAppLaunch}
        launchingApp={launchingApp}
      />

      <LeaveReviewModal
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        userEmail={currentUser?.email}
        groupId={userData?.groupId}
        appSource="Orquestrador"
      />
    </>
  );
}
