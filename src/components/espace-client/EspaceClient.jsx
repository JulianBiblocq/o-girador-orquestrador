import React, { useState, useEffect } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useLanguage } from '../../hooks/useLanguage';
import { SHOW_TERREIRO } from '../../constants/featureFlags';
import { useCart } from '../../context/CartContext';
import { useAssociationRealtime } from './useAssociationRealtime';
import CockpitHeaderBar from './CockpitHeaderBar';
import EspaceClientLoginGate from './EspaceClientLoginGate';
import ImportConfirmModal from './ImportConfirmModal';
import MestreTopBar from './MestreTopBar';
import MestreDashboard from './MestreDashboard';
import SequencerView from './views/SequencerView';
import DancadorView from './views/DancadorView';
import CantadorView from './views/CantadorView';
import AfinadorView from './views/AfinadorView';
import OrganizadorView from './views/OrganizadorView';
import VitrineView from './views/VitrineView';
import AddonsStore from './views/AddonsStore';
import TerreiroView from './views/TerreiroView';
import ProfileView from './views/ProfileView';

export default function EspaceClient({ onNavigateHome, onNavigatePath }) {
  const { t } = useLanguage();
  const { currentUser, userData, loading, isProvisioning, loginWithGoogle } = useAuth();
  const { clearCart } = useCart();

  const { associationData, loadingAssoc } = useAssociationRealtime(userData);
  const [successMessage, setSuccessMessage] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [hasRedirected, setHasRedirected] = useState(false);
  const [importParams, setImportParams] = useState(null);
  const [showImportModal, setShowImportModal] = useState(false);

  useEffect(() => {
    const hashStr = window.location.hash;
    if (hashStr.includes('success=true')) {
      clearCart();
      setSuccessMessage(t('espaceClient.paymentSuccess'));
      window.history.replaceState(null, '', window.location.pathname + '#espace-client');
    }
    const searchParams = new URLSearchParams(window.location.search);
    const importId = searchParams.get('import_id');
    const type = searchParams.get('type');
    if (importId && type) {
      setImportParams({ import_id: importId, type });
      setShowImportModal(true);
    }
  }, [clearCart, t]);

  useEffect(() => {
    if (associationData && !hasRedirected) {
      if (!associationData.name && !associationData.nom) {
        setActiveTab('profile');
      }
      setHasRedirected(true);
    }
  }, [associationData, hasRedirected]);

  const handleOpenPublicCatalog = () => {
    if (typeof onNavigatePath === 'function') onNavigatePath('/catalogue-public');
    else window.location.assign('/catalogue-public');
  };

  if (loading || loadingAssoc || isProvisioning) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center gap-4">
        {isProvisioning && <Loader2 className="w-8 h-8 text-[#8b4513] animate-spin" />}
        <p className="text-amber-900 font-bold">
          {isProvisioning ? t('espaceClient.creatingSpace') : t('espaceClient.loadingSpace')}
        </p>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <EspaceClientLoginGate
        importParams={importParams}
        onLoginGoogle={loginWithGoogle}
        onNavigateHome={onNavigateHome}
      />
    );
  }

  return (
    <div className="pt-24 pb-12 min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {successMessage && (
        <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg flex items-start gap-3 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-green-800 font-bold text-sm uppercase tracking-wider">{t('espaceClient.successTitle')}</h3>
            <p className="text-green-700 text-sm">{successMessage}</p>
          </div>
        </div>
      )}

      {associationData && !associationData.name && !associationData.nom && activeTab === 'profile' && !successMessage && (
        <div className="mb-6 bg-[#d2691e]/10 border-l-4 border-[#d2691e] p-4 rounded-r-lg flex items-start gap-3 shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-[#8b4513] shrink-0 mt-0.5" />
          <div>
            <h3 className="text-[#8b4513] font-bold text-sm uppercase tracking-wider">{t('espaceClient.welcomeTitle')}</h3>
            <p className="text-[#8b4513]/80 text-sm">{t('espaceClient.welcomeBody')}</p>
          </div>
        </div>
      )}

      <CockpitHeaderBar associationData={associationData} />

      <MestreTopBar associationData={associationData} activeTab={activeTab} setActiveTab={setActiveTab} />

      <ImportConfirmModal
        isOpen={showImportModal}
        onClose={() => {
          setShowImportModal(false);
          window.history.replaceState(null, '', window.location.pathname + window.location.hash);
        }}
        importParams={importParams}
        associationData={associationData}
        onSuccess={() => setSuccessMessage(t('espaceClient.importSuccess'))}
      />

      <div className="bg-transparent mt-2">
        {activeTab === 'dashboard' && (
          <MestreDashboard associationData={associationData} userData={userData} onNavigateHome={onNavigateHome} setActiveTab={setActiveTab} />
        )}
        {activeTab === 'sequenceur' && (
          <SequencerView userData={userData} associationData={associationData} onBack={() => setActiveTab('dashboard')} onOpenCatalog={handleOpenPublicCatalog} />
        )}
        {activeTab === 'dancador' && (
          <DancadorView userData={userData} associationData={associationData} onBack={() => setActiveTab('dashboard')} />
        )}
        {activeTab === 'cantador' && (
          <CantadorView groupId={userData?.groupId || associationData?.groupId} onBack={() => setActiveTab('dashboard')} />
        )}
        {activeTab === 'afinador' && (
          <AfinadorView associationData={associationData} groupId={userData?.groupId || associationData?.groupId || associationData?.id} onBack={() => setActiveTab('dashboard')} />
        )}
        {activeTab === 'manager' && (
          <OrganizadorView userData={userData} onBack={() => setActiveTab('dashboard')} />
        )}
        {activeTab === 'vitrine' && (
          <VitrineView userData={userData} onBack={() => setActiveTab('dashboard')} />
        )}
        {activeTab === 'boutique' && (
          <AddonsStore associationData={associationData} onBack={() => setActiveTab('dashboard')} />
        )}
        {SHOW_TERREIRO && activeTab === 'terreiro' && (
          <TerreiroView associationData={associationData} userData={userData} onBack={() => setActiveTab('dashboard')} />
        )}
        {activeTab === 'profile' && (
          <ProfileView associationData={associationData} userData={userData} onBack={() => setActiveTab('dashboard')} />
        )}
      </div>
    </div>
  );
}
