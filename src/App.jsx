import React, { useState, useEffect, lazy, Suspense } from 'react';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { CartProvider } from './context/CartContext';
import { CurrencyProvider } from './context/CurrencyContext';
import { useLanguage } from './hooks/useLanguage';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TriptychSection from './components/TriptychSection';
import PilotAccessSection from './components/PilotAccessSection';
import PilotDemoBanner from './components/PilotDemoBanner';
import PricingSynergySection from './components/PricingSynergySection';
import CreatorSection from './components/CreatorSection';
import TutorialsSection from './components/TutorialsSection';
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
import { Loader2 } from 'lucide-react';
import { useAppUpdate } from './hooks/useAppUpdate';
import { useHubDisplaySettings } from './hooks/useHubDisplaySettings';
import { detectDemoArrival, scrollToPilotAccess } from './utils/pilotNavigation';

const AdminDashboard = lazy(() => import('./components/admin/AdminDashboard'));

function AppContent() {
  useAppUpdate();
  const { t } = useLanguage();
  const { settings: hubSettings } = useHubDisplaySettings();
  const [activeUniverse, setActiveUniverse] = useState('maracatu');
  const [activeView, setActiveView] = useState('home');
  const [activePlan, setActivePlan] = useState(null);
  const [teaserModalUniverse, setTeaserModalUniverse] = useState(null);
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [demoArrival] = useState(() => detectDemoArrival(window.location.search));
  const [bannerDismissed, setBannerDismissed] = useState(false);

  useEffect(() => {
    const handleRoute = () => {
      const hash = window.location.hash;
      if (window.location.pathname === '/admin' || hash.startsWith('#admin')) {
        setActiveView('admin');
      } else if (hash.startsWith('#espace-client')) {
        setActiveView('espace-client');
      } else if (hash.startsWith('#catalogue-public')) {
        setActiveView('catalogue-public');
      } else if (hash.startsWith('#legal')) {
        setActiveView('legal');
      } else if (hash.startsWith('#inscription-gratuite') || hash.startsWith('#equiper-mon-groupe')) {
        setActiveView('home');
        setTimeout(() => {
          document.getElementById('equiper-mon-groupe')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else if (!hash) {
        setActiveView('home');
      }
    };
    handleRoute();
    window.addEventListener('hashchange', handleRoute);
    return () => window.removeEventListener('hashchange', handleRoute);
  }, []);

  const handleNavigate = (view) => {
    if (view === 'free-signup') {
      scrollToPilotAccess(activeView, setActiveView);
      return;
    }
    setActiveView(view);
    if (view === 'admin') window.location.hash = 'admin';
    else if (view === 'espace-client') window.location.hash = 'espace-client';
    else if (view === 'catalogue-public') window.location.hash = 'catalogue-public';
    else if (view === 'legal') window.location.hash = 'legal';
    else if (['#admin', '#espace-client', '#catalogue-public', '#legal', '#inscription-gratuite'].includes(window.location.hash)) {
      window.location.hash = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
          <TriptychSection activeUniverse={activeUniverse} />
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

      {activeView === 'tutos' && (
        <main className="py-6">
          {hubSettings.showTutorials ? (
            <TutorialsSection />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
              <h2 className="text-2xl font-black font-cordel text-[#4a2e1b]">{t('app.tutosComingSoonTitle')}</h2>
              <p className="text-sm text-[#8b4513] max-w-lg mx-auto">{t('app.tutosComingSoonBody')}</p>
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="mt-4 px-6 py-2.5 bg-[#8b4513] text-[#fdf6e7] font-bold text-xs rounded-xl shadow-md hover:bg-[#6e370f] transition-all cursor-pointer"
              >
                {t('app.backHome')}
              </button>
            </div>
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
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-[#8b4513]">
                <Loader2 className="w-10 h-10 animate-spin text-[#8b4513]" />
                <p className="font-bold text-xs uppercase tracking-wider">{t('app.loadingAdmin')}</p>
              </div>
            }
          >
            <AdminDashboard onNavigateHome={() => handleNavigate('home')} />
          </Suspense>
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
          <PublicCatalogue onNavigateHome={() => handleNavigate('home')} />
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
            <AppContent />
          </CartProvider>
        </CurrencyProvider>
      </AuthProvider>
    </LanguageProvider>
  );
}
