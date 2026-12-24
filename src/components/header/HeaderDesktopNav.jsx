import React from 'react';
import { BookOpen, LogIn, ShoppingBag, ChevronDown } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import AxePointsBadge from '../AxePointsBadge';
import LanguageSwitcher from '../common/LanguageSwitcher';
import UserAvatar from '../ui/UserAvatar';
import HeaderUserMenu from './HeaderUserMenu';
import { scrollToPilotAccess } from '../../utils/pilotNavigation';
import { isModifiedLinkClick } from '../../utils/routeMatcher';

/**
 * Barre de navigation desktop de l'en-tête principal Orquestrador.
 */
export default function HeaderDesktopNav({
  hubSettings,
  canViewEcosystemGuides = false,
  activeView,
  onNavigate,
  scrollToHomeAnchor,
  currentUser,
  userData,
  handleLogin,
  cartItems,
  toggleCart,
  userDropdownOpen,
  setUserDropdownOpen,
  launchingApp,
  handleAppLaunch,
  setShowReviewModal,
  logout,
}) {
  const { t, language } = useLanguage();
  const guidesPath = String(language || 'fr').toLowerCase().startsWith('pt') ? '/guides/pt' : '/guides';

  const handleInternalLink = (e, targetPath) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(targetPath);
  };

  return (
    <nav className="hidden lg:flex items-center gap-4 text-[13px] font-bold text-[#4a2e1b]">
      <a
        href="/#triptyque"
        onClick={(e) => scrollToHomeAnchor(e, 'triptyque')}
        className="hover:text-[#d2691e] transition-colors"
      >
        {t('header.applications')}
      </a>
      <a
        href="/#avis"
        onClick={(e) => scrollToHomeAnchor(e, 'avis')}
        className="hover:text-[#d2691e] transition-colors"
      >
        {t('header.reviews')}
      </a>
      {hubSettings?.showAddons && (
        <a
          href="/#boutique"
          onClick={(e) => scrollToHomeAnchor(e, 'boutique')}
          className="hover:text-[#e67e22] transition-colors cursor-pointer"
        >
          {t('header.shop')}
        </a>
      )}
      {hubSettings?.showPricing && (
        <a
          href="/#tarifs"
          onClick={(e) => scrollToHomeAnchor(e, 'tarifs')}
          className="hover:text-[#d2691e] transition-colors"
        >
          {t('header.pricing')}
        </a>
      )}

      <a
        href="/#equiper-mon-groupe"
        onClick={(e) => {
          if (isModifiedLinkClick(e)) return;
          e.preventDefault();
          scrollToPilotAccess(activeView, onNavigate);
        }}
        className="px-3 py-1.5 bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] rounded-lg text-xs font-extrabold border border-[#4a2e1b] shadow-sm transition-colors whitespace-nowrap"
      >
        {t('header.equipGroup')}
      </a>

      <LanguageSwitcher />

      {canViewEcosystemGuides && (
        <a
          href={guidesPath}
          onClick={(e) => handleInternalLink(e, guidesPath)}
          className="hover:text-[#d2691e] transition-colors flex items-center justify-center p-1.5 rounded-full hover:bg-[#f4e8cf] cursor-pointer"
          title={t('carnet.badge')}
        >
          <BookOpen className="w-4 h-4 text-[#8b4513]" />
        </a>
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
            <UserAvatar userData={userData} currentUser={currentUser} size="sm" />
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
  );
}
