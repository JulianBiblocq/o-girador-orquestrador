import React, { useState, lazy, Suspense } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import AdminRouteGate from './components/admin/AdminRouteGate';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { AudioPreviewProvider } from './hooks/useAudioPreview';
import { useLanguage } from './hooks/useLanguage';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TriptychSection from './components/TriptychSection';
import PilotAccessSection from './components/PilotAccessSection';
import PilotDemoBanner from './components/PilotDemoBanner';
import PricingSynergySection from './components/PricingSynergySection';
import CreatorSection from './components/CreatorSection';
import TutorialsSection from './components/TutorialsSection';
import TutorialsComingSoon from './components/TutorialsComingSoon';
import PublicNetworkSection from './components/PublicNetworkSection';
import NewsletterSection from './components/NewsletterSection';
import PublicReviewsSection from './components/PublicReviewsSection';
import AdminLoginModal from './components/AdminLoginModal';
import Footer from './components/Footer';
import UniverseModal from './components/UniverseModal';
import CheckoutFlow from './components/checkout/CheckoutFlow';
import AddonsStore from './components/addons/AddonsStore';
import EspaceClient from './components/espace-client/EspaceClient';
import CartDrawer from './components/shop/CartDrawer';
import PublicCatalogue from './components/PublicCatalogue';
import LegalView from './components/LegalView';
import FeedbackHost from './components/common/FeedbackHost';
import EcosystemViewRouter from './components/app-guides/EcosystemViewRouter';
import EcosystemRodaSection from './components/ecosystem-roda/EcosystemRodaSection';
import { Loader2 } from 'lucide-react';
import { useAppUpdate } from './hooks/useAppUpdate';
import { resolveEcosystemGuidesAccess, useHubDisplaySettings } from './hooks/useHubDisplaySettings';
import { useAppRoutingAndSeo } from './hooks/useAppRoutingAndSeo';
import { detectDemoArrival, scrollToPilotAccess } from './utils/pilotNavigation';

const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));

function AppContent() {
  useAppUpdate();
  const { currentUser, isAdmin } = useAuth();
  const { t, language, switchLanguage } = useLanguage();
  const { settings: hubSettings } = useHubDisplaySettings();
  const { canViewEcosystemGuides, isAdminPreviewMode } = resolveEcosystemGuidesAccess({
    showEcosystemGuides: hubSettings.showEcosystemGuides,
    isAdmin,
  });
  const {
    activeView,
    appSlug,
    articleSlug,
    routeLocale,
    isKnownAppSlug,
    sectionHash,
    initialLutherieParam,
    setActiveLutherieRecipe,
    navigateToPath,
    handleNavigate,
  } = useAppRoutingAndSeo(language, {
    showEcosystemGuides: hubSettings.showEcosystemGuides,
    switchLanguage,
  });
  const [activeUniverse, setActiveUniverse] = useState('maracatu');
  const [activePlan, setActivePlan] = useState(null);
  const [teaserModalUniverse, setTeaserModalUniverse] = useState(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [demoArrival] = useState(() => detectDemoArrival(window.location.search));
  const [bannerDismissed, setBannerDismissed] = useState(false);

  return (
    <div className="min-h-screen bg-[#fdf6e7] text-[#2c1d11] font-sans selection:bg-[#8b4513] selection:text-white">
      <PilotDemoBanner
        visible={demoArrival.isFromDemo && !bannerDismissed && activeView === 'home'}
        onAction={() => scrollToPilotAccess(activeView, handleNavigate)}
        onDismiss={() => setBannerDismissed(true)}
      />

      <Header
        activeUniverse={activeUniverse}
        onSelectUniverse={setActiveUniverse}
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenTeaser={setTeaserModalUniverse}
        hubSettings={hubSettings}
      />

      {activeView === 'home' && (
        <main>
          <HeroSection activeUniverse={activeUniverse} onNavigate={handleNavigate} hubSettings={hubSettings} />
          <TriptychSection
            activeUniverse={activeUniverse}
            canViewEcosystemGuides={canViewEcosystemGuides}
            onNavigatePath={navigateToPath}
          />
          <EcosystemRodaSection
            canViewEcosystemGuides={canViewEcosystemGuides}
            isAdminPreviewMode={isAdminPreviewMode}
            onNavigatePath={navigateToPath}
          />
          <PilotAccessSection utmSource={demoArrival.utmSource} utmMedium={demoArrival.utmMedium} />
          {hubSettings.showPricing && (
            <PricingSynergySection onSelectPlan={(plan) => { setActivePlan(plan); handleNavigate('checkout'); }} />
          )}
          {hubSettings.showAddons && <AddonsStore onNavigate={handleNavigate} />}
          <PublicNetworkSection onNavigate={handleNavigate} />
          <PublicReviewsSection onNavigate={handleNavigate} />
          {hubSettings.showTutorials && <TutorialsSection />}
          <NewsletterSection />
        </main>
      )}

      {(activeView === 'app-guide' ||
        activeView === 'ecosysteme' ||
        activeView === 'carnet-index' ||
        activeView === 'carnet-article') && (
        <main>
          <EcosystemViewRouter
            view={activeView}
            appSlug={appSlug}
            articleSlug={articleSlug}
            routeLocale={routeLocale}
            isKnownAppSlug={isKnownAppSlug}
            sectionHash={sectionHash}
            canViewEcosystemGuides={canViewEcosystemGuides}
            isAdminPreviewMode={isAdminPreviewMode}
            onNavigateHome={() => handleNavigate('/')}
            onNavigatePath={navigateToPath}
          />
        </main>
      )}

      {activeView === 'tutos' && (
        <main className="py-6">
          {hubSettings.showTutorials ? (
            <TutorialsSection />
          ) : (
            <TutorialsComingSoon onNavigateHome={() => handleNavigate('/')} />
          )}
          <NewsletterSection />
        </main>
      )}

      {activeView === 'a-propos' && (
        <main>
          <CreatorSection onNavigateHome={() => handleNavigate('home')} />
        </main>
      )}

      {activeView === 'admin' && (
        <main>
          {currentUser && isAdmin ? (
            <Suspense
              fallback={
                <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-[#8b4513]">
                  <Loader2 className="w-10 h-10 animate-spin text-[#8b4513]" />
                  <p className="font-bold text-xs uppercase tracking-wider">{t('app.loadingAdmin')}</p>
                </div>
              }
            >
              <AdminDashboard onNavigateHome={() => handleNavigate('/')} onNavigatePath={navigateToPath} />
            </Suspense>
          ) : (
            <AdminRouteGate onNavigateHome={() => handleNavigate('home')} />
          )}
        </main>
      )}

      {activeView === 'checkout' && (
        <main>
          <CheckoutFlow plan={activePlan} onCancel={() => handleNavigate('home')} />
        </main>
      )}

      {activeView === 'espace-client' && (
        <main>
          <EspaceClient onNavigateHome={() => handleNavigate('home')} />
        </main>
      )}

      {activeView === 'catalogue-public' && (
        <main>
          <PublicCatalogue
            onNavigateHome={() => handleNavigate('home')}
            initialLutherieParam={initialLutherieParam}
            onActiveLutherieChange={setActiveLutherieRecipe}
          />
        </main>
      )}

      {activeView === 'legal' && (
        <main>
          <LegalView onNavigateHome={() => handleNavigate('home')} />
        </main>
      )}

      <Footer onNavigate={handleNavigate} onOpenAdminModal={() => setAdminModalOpen(true)} />
      {teaserModalUniverse && <UniverseModal universe={teaserModalUniverse} onClose={() => setTeaserModalUniverse(null)} />}
      <AdminLoginModal isOpen={adminModalOpen} onClose={() => setAdminModalOpen(false)} />
      <CartDrawer />
      <FeedbackHost />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CurrencyProvider>
          <CartProvider>
            <AudioPreviewProvider>
              <AppContent />
            </AudioPreviewProvider>
          </CartProvider>
        </CurrencyProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
