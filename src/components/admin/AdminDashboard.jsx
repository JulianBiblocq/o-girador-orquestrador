import React, { useState, useEffect } from 'react';
import { useSubscriptions } from '../../hooks/useSubscriptions';
import { calculateSubscriptionStatus } from '../../utils/subscriptionRights';
import { confirmDialog } from '../../utils/feedbackBus';
import { fetchPilotRequests } from '../../services/pilotRequestService';
import AdminMetricsHeader from './AdminMetricsHeader';
import AdminTabsNav from './AdminTabsNav';
import AssociationTable from './AssociationTable';
import AccessMatrixTable from './AccessMatrixTable';
import SoftLockSimulator from './SoftLockSimulator';
import AssociationModal from './AssociationModal';
import AdminGuestModal from './AdminGuestModal';
import BugTrackerTab from './BugTrackerTab';
import AnalyticsTab from './AnalyticsTab';
import TicketsTab from './TicketsTab';
import ReviewsTab from './ReviewsTab';
import PacksManagerTab from './PacksManagerTab';
import CatalogueManagerTab from './CatalogueManagerTab';
import CmsManagerTab from './CmsManagerTab';
import AdminArtisans from './AdminArtisans';
import AdminConcours from './AdminConcours';
import AxeRulesTab from './AxeRulesTab';
import AdminModerationTab from './AdminModerationTab';
import PilotRequestsTab from './PilotRequestsTab';
import HubDisplaySettingsTab from './HubDisplaySettingsTab';

export default function AdminDashboard({ onNavigatePath }) {
  const { associations, reload, addOrUpdateAssociation, removeAssociation } = useSubscriptions();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('list');
  const [pendingPilotCount, setPendingPilotCount] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [guestModalOpen, setGuestModalOpen] = useState(false);
  const [guestModalData, setGuestModalData] = useState(null);
  const [editingAssoc, setEditingAssoc] = useState(null);

  useEffect(() => {
    fetchPilotRequests()
      .then((items) => setPendingPilotCount(items.filter((i) => (i.status || 'pending') === 'pending').length))
      .catch(() => {});
  }, []);

  const handleOpenCreate = () => {
    setEditingAssoc(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (assoc) => {
    setEditingAssoc(assoc);
    setModalOpen(true);
  };

  const handleOpenCreateMestre = (assoc) => {
    setGuestModalData({
      role: 'mestre',
      groupId: assoc.groupId || assoc.id,
      email: assoc.contactEmail || '',
      displayName: assoc.contactName || '',
      lockGroup: true,
    });
    setGuestModalOpen(true);
  };

  const handleOpenGuestModalGeneric = () => {
    setGuestModalData(null);
    setGuestModalOpen(true);
  };

  const handleSaveAssoc = async (formData) => {
    await addOrUpdateAssociation(formData);
    setModalOpen(false);
  };

  const handleDeleteAssoc = async (id) => {
    const confirmed = await confirmDialog("Êtes-vous sûr de vouloir supprimer cette association de l'écosystème ?");
    if (confirmed) await removeAssociation(id);
  };

  const handleQuickToggleApp = async (assoc, appKey) => {
    const currentVal = assoc.appAccess?.[appKey] ?? (appKey !== 'dancador');
    await addOrUpdateAssociation({ ...assoc, appAccess: { ...assoc.appAccess, [appKey]: !currentVal } });
  };

  const handleQuickToggleUniverse = async (assoc, uniKey) => {
    await addOrUpdateAssociation({
      ...assoc,
      universeAccess: { ...assoc.universeAccess, [uniKey]: !assoc.universeAccess?.[uniKey] },
    });
  };

  const handleQuickTogglePack = async (assoc, packId) => {
    const currentPacks = assoc.unlockedPacks || [];
    const newPacks = currentPacks.includes(packId)
      ? currentPacks.filter((p) => p !== packId)
      : [...currentPacks, packId];
    await addOrUpdateAssociation({ ...assoc, unlockedPacks: newPacks });
  };

  const validAssociations = (associations || []).filter(Boolean);
  const totalAssocs = validAssociations.length;
  const activeCount = validAssociations.filter((a) => calculateSubscriptionStatus(a.endDate, a.planType).status === 'active').length;
  const warningCount = validAssociations.filter((a) => calculateSubscriptionStatus(a.endDate, a.planType).isWarning && !calculateSubscriptionStatus(a.endDate, a.planType).isExpired).length;
  const expiredCount = validAssociations.filter((a) => calculateSubscriptionStatus(a.endDate, a.planType).isExpired).length;

  const filteredAssociations = validAssociations.filter((a) => {
    const term = String(searchTerm || '').toLowerCase().trim();
    if (!term) return true;
    return (
      String(a?.name || a?.nom || '').toLowerCase().includes(term) ||
      String(a?.city || '').toLowerCase().includes(term) ||
      String(a?.contactEmail || '').toLowerCase().includes(term) ||
      String(a?.contactName || '').toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen paper-texture py-8 px-4 sm:px-6 lg:px-8 space-y-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <AdminMetricsHeader
          totalAssocs={totalAssocs}
          activeCount={activeCount}
          warningCount={warningCount}
          expiredCount={expiredCount}
          onOpenCreate={handleOpenCreate}
          onOpenGuestModal={handleOpenGuestModalGeneric}
          onReload={reload}
        />

        <AdminTabsNav
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          associationsCount={associations.length}
          pendingPilotCount={pendingPilotCount}
        />

        {activeTab === 'list' && (
          <AssociationTable
            associations={filteredAssociations}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteAssoc}
            onCreateMestre={handleOpenCreateMestre}
          />
        )}
        {activeTab === 'matrix' && <AccessMatrixTable associations={associations} onToggleApp={handleQuickToggleApp} onToggleUniverse={handleQuickToggleUniverse} />}
        {activeTab === 'simulator' && <SoftLockSimulator />}
        {activeTab === 'tickets' && <TicketsTab />}
        {activeTab === 'moderation' && <AdminModerationTab />}
        {activeTab === 'packs' && <PacksManagerTab associations={associations} onTogglePack={handleQuickTogglePack} />}
        {activeTab === 'catalogue' && <CatalogueManagerTab />}
        {activeTab === 'bug-tracker' && <BugTrackerTab />}
        {activeTab === 'reviews' && <ReviewsTab />}
        {activeTab === 'analytics' && <AnalyticsTab />}
        {activeTab === 'cms' && <CmsManagerTab />}
        {activeTab === 'artisans' && <AdminArtisans />}
        {activeTab === 'concours' && <AdminConcours associations={associations} />}
        {activeTab === 'axe' && <AxeRulesTab />}
        {activeTab === 'vitrine' && <HubDisplaySettingsTab onNavigatePath={onNavigatePath} />}
        {activeTab === 'newsletter' && <PilotRequestsTab onPendingCountChange={setPendingPilotCount} />}

        <AssociationModal
          isOpen={modalOpen}
          initialData={editingAssoc}
          onClose={() => setModalOpen(false)}
          onSave={handleSaveAssoc}
          onCreateMestre={handleOpenCreateMestre}
        />

        <AdminGuestModal
          isOpen={guestModalOpen}
          initialData={guestModalData}
          associations={associations}
          onClose={() => {
            setGuestModalOpen(false);
            setGuestModalData(null);
          }}
        />
      </div>
    </div>
  );
}
