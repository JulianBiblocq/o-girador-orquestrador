import React, { useState } from 'react';
import { Menu, ChevronDown, Compass } from 'lucide-react';
import universData from '../data/univers.json';
import { useLanguage } from '../hooks/useLanguage';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../context/CartContext';
import LeaveReviewModal from './espace-client/LeaveReviewModal';
import OrquestradorStamp from './common/OrquestradorStamp';
import LanguageSwitcher from './common/LanguageSwitcher';
import HeaderDesktopNav from './header/HeaderDesktopNav';
import HeaderMobileDrawer from './header/HeaderMobileDrawer';
import { launchCrossApp } from '../utils/crossAppAuth';
import { ECOSYSTEM_APPS_REGISTRY } from '../constants/ecosystemUrls';
import { isModifiedLinkClick } from '../utils/routeMatcher';

export default function Header({
  activeUniverse,
  onSelectUniverse,
  activeView,
  onNavigate,
  onOpenTeaser,
  hubSettings = { showPricing: false, showAddons: false },
  canViewEcosystemGuides = false,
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
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(`/#${sectionId}`);
  };

  const handleHomeBrandClick = (e) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate('/');
  };

  return (
    <>
      <header className="sticky top-0 z-[100] bg-[#fdf6e7]/95 backdrop-blur border-b-2 border-[#4a2e1b] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-2 sm:gap-3">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <a
                href="/"
                onClick={handleHomeBrandClick}
                className="flex items-center gap-2.5 sm:gap-3 cursor-pointer shrink-0"
              >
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
              </a>

              <div className="relative hidden lg:block">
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
                        className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between gap-2 hover:bg-[#f4e8cf] transition-colors cursor-pointer ${
                          uni.id === activeUniverse ? 'bg-[#f4e8cf] font-bold text-[#8b4513]' : 'text-[#2c1d11]'
                        }`}
                      >
                        <div>
                          <div className="font-semibold">{t(`universes.${uni.id}.name`)}</div>
                          <div className="text-[10px] text-gray-600">{t(`universes.${uni.id}.subtitle`)}</div>
                        </div>
                        <span
                          className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded shrink-0 ${
                            uni.status === 'active'
                              ? 'bg-green-700 text-white'
                              : 'bg-[#f4e8cf] text-[#8b4513] border border-[#8b4513]/30'
                          }`}
                        >
                          {t(`universes.${uni.id}.badge`)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <HeaderDesktopNav
              hubSettings={hubSettings}
              onNavigate={onNavigate}
              scrollToHomeAnchor={scrollToHomeAnchor}
              currentUser={currentUser}
              userData={userData}
              cartItems={cartItems}
              toggleCart={toggleCart}
              userDropdownOpen={userDropdownOpen}
              setUserDropdownOpen={setUserDropdownOpen}
              launchingApp={launchingApp}
              handleAppLaunch={handleAppLaunch}
              setShowReviewModal={setShowReviewModal}
              logout={logout}
            />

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
        canViewEcosystemGuides={canViewEcosystemGuides}
        currentUser={currentUser}
        userData={userData}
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
