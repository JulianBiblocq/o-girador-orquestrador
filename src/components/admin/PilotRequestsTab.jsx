import React, { useState, useEffect, useCallback } from 'react';
import { Inbox, Mail, Loader2, RefreshCw } from 'lucide-react';
import {
  fetchPilotRequests,
  updatePilotRequestStatus,
} from '../../services/pilotRequestService';
import { notify } from '../../utils/feedbackBus';
import PilotRequestCard from './PilotRequestCard';
import NewsletterTab from './NewsletterTab';

const FILTERS = [
  { id: 'all', label: 'Toutes' },
  { id: 'pending', label: 'En attente' },
  { id: 'contacted', label: 'Contactées' },
  { id: 'onboarded', label: 'Ouvertes' },
  { id: 'archived', label: 'Archivées' },
];

/**
 * Onglet Super-Admin regroupant les demandes d'accès pilote (/pilot_requests) et la newsletter.
 */
export default function PilotRequestsTab({ onPendingCountChange }) {
  const [subView, setSubView] = useState('pilots');
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [updatingId, setUpdatingId] = useState(null);

  const loadRequests = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchPilotRequests();
      setRequests(data);
      const pendingCount = data.filter((r) => (r.status || 'pending') === 'pending').length;
      if (onPendingCountChange) onPendingCountChange(pendingCount);
    } catch (err) {
      console.error('Erreur chargement /pilot_requests :', err);
      notify('Impossible de charger les demandes pilotes.', 'error');
    } finally {
      setLoading(false);
    }
  }, [onPendingCountChange]);

  useEffect(() => {
    loadRequests();
  }, [loadRequests]);

  const handleStatusChange = async (requestId, nextStatus) => {
    setUpdatingId(requestId);
    try {
      await updatePilotRequestStatus(requestId, nextStatus);
      setRequests((prev) => {
        const updated = prev.map((r) => (r.id === requestId ? { ...r, status: nextStatus } : r));
        const pendingCount = updated.filter((r) => (r.status || 'pending') === 'pending').length;
        if (onPendingCountChange) onPendingCountChange(pendingCount);
        return updated;
      });
      notify('Statut mis à jour.', 'success');
    } catch (err) {
      notify('Erreur mise à jour statut : ' + err.message, 'error');
    } finally {
      setUpdatingId(null);
    }
  };

  const pendingCount = requests.filter((r) => (r.status || 'pending') === 'pending').length;
  const filtered = requests.filter((r) => statusFilter === 'all' || (r.status || 'pending') === statusFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-[#8b4513]/20">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSubView('pilots')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer ${
              subView === 'pilots' ? 'bg-[#8b4513] text-white' : 'bg-[#f4e8cf] text-[#4a2e1b]'
            }`}
          >
            <Inbox className="w-4 h-4" />
            <span>Demandes Pilotes ({requests.length})</span>
            {pendingCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-400 text-[#2c1d11] text-[10px] font-black">
                {pendingCount} pending
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setSubView('newsletter')}
            className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 cursor-pointer ${
              subView === 'newsletter' ? 'bg-[#8b4513] text-white' : 'bg-[#f4e8cf] text-[#4a2e1b]'
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Newsletter & Anciens Prospects</span>
          </button>
        </div>

        {subView === 'pilots' && (
          <button
            type="button"
            onClick={loadRequests}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-gray-300 text-xs font-bold text-[#4a2e1b] hover:bg-gray-50 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Actualiser</span>
          </button>
        )}
      </div>

      {subView === 'newsletter' ? (
        <NewsletterTab />
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  statusFilter === f.id
                    ? 'bg-[#4a2e1b] text-white'
                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="p-12 text-center text-[#8b4513]">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
              <p className="text-xs font-bold">Chargement des demandes pilotes...</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center text-gray-500 border border-[#8b4513]/15">
              Aucune demande pilote dans ce filtre.
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((item) => (
                <PilotRequestCard
                  key={item.id}
                  item={item}
                  updating={updatingId === item.id}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
