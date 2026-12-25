import React from 'react';
import { ShoppingBag, ChevronDown, Users } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import LanguageSwitcher from '../common/LanguageSwitcher';
import UserAvatar from '../ui/UserAvatar';
import HeaderUserMenu from './HeaderUserMenu';
import { isModifiedLinkClick } from '../../utils/routeMatcher';

/**
 * Barre de navigation desktop épurée de l'en-tête principal O Girador.
 */
export default function HeaderDesktopNav({
  hubSettings,
  onNavigate,
  scrollToHomeAnchor,
  currentUser,
  userData,
  cartItems,
  toggleCart,
  userDropdownOpen,
  setUserDropdownOpen,
  launchingApp,
  handleAppLaunch,
  setShowReviewModal,
  logout,
}) {
  const { t } = useLanguage();
  const showAddons = hubSettings?.showAddons === true;
  const showPricing = hubSettings?.showPricing === true;

  const handleInternalLink = (e, targetPath) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(targetPath);
  };

  return (
    <nav className="hidden lg:flex items-center gap-3.5 text-[13px] font-bold text-[#4a2e1b] shrink-0">
      {showAddons && (
        <a
          href="/#boutique"
          onClick={(e) => scrollToHomeAnchor(e, 'boutique')}
          className="hover:text-[#8b4513] transition-colors whitespace-nowrap"
        >
          {t('header.shop')}
        </a>
      )}

      {showPricing && (
        <a
          href="/#tarifs"
          onClick={(e) => scrollToHomeAnchor(e, 'tarifs')}
          className="hover:text-[#8b4513] transition-colors whitespace-nowrap"
        >
          {t('header.pricing')}
        </a>
      )}

      <LanguageSwitcher />

      {showAddons && (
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
      )}

      {!currentUser ? (
        <a
          href="/espace-client"
          onClick={(e) => handleInternalLink(e, '/espace-client')}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#4a2e1b] text-[#fdf6e7] rounded-lg text-xs font-bold hover:bg-[#2c1d11] transition-colors whitespace-nowrap"
        >
          <Users className="w-3.5 h-3.5" />
          <span>{t('header.mySpace')}</span>
        </a>
      ) : (
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#f4e8cf] text-[#4a2e1b] border border-[#8b4513] rounded-lg text-xs font-bold hover:bg-[#ebd8b3] transition-colors cursor-pointer whitespace-nowrap"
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
