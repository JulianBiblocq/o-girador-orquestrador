import React from 'react';
import { Copy, Mail, Phone, MapPin, Users, Calendar } from 'lucide-react';
import { notify } from '../../utils/feedbackBus';

const STATUS_STYLES = {
  pending: 'bg-amber-100 text-amber-900 border-amber-300',
  contacted: 'bg-blue-100 text-blue-900 border-blue-300',
  onboarded: 'bg-emerald-100 text-emerald-900 border-emerald-300',
  archived: 'bg-gray-100 text-gray-700 border-gray-300',
};

const STATUS_LABELS = {
  pending: 'En attente',
  contacted: 'Contacté',
  onboarded: 'Ouvert / Embarqué',
  archived: 'Archivé',
};

const ALL_STATUSES = ['pending', 'contacted', 'onboarded', 'archived'];

/**
 * Fiche détaillée d'une demande d'accès pilote (/pilot_requests).
 */
export default function PilotRequestCard({ item, updating, onStatusChange }) {
  const handleCopyEmail = async () => {
    if (!item.email) return;
    try {
      await navigator.clipboard.writeText(item.email);
      notify(`E-mail copié : ${item.email}`, 'success');
    } catch {
      notify(item.email, 'info');
    }
  };

  const mailSubject = encodeURIComponent(`[O Girador] Accompagnement pilote — ${item.groupName || ''}`);
  const statusKey = item.status || 'pending';
  const dateText =
    item.createdAtDate && item.createdAtDate.getTime() > 0
      ? item.createdAtDate.toLocaleDateString('fr-FR')
      : '—';

  return (
    <div className="bg-white rounded-xl border border-[#8b4513]/20 p-5 shadow-sm space-y-4">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-black font-cordel text-[#4a2e1b]">{item.groupName}</h3>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${STATUS_STYLES[statusKey] || STATUS_STYLES.pending}`}>
              {STATUS_LABELS[statusKey] || statusKey}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#f4e8cf] text-[#8b4513] text-[11px] font-bold uppercase">
              {item.universe}
            </span>
            {item.utmSource && (
              <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-semibold">
                utm: {item.utmSource}
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600">
            <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#8b4513]" /> {item.cityCountry}</span>
            <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#8b4513]" /> {item.groupSize}</span>
            <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#8b4513]" /> {dateText} ({item.lang || 'fr'})</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f4e8cf] hover:bg-[#ebd8b3] text-[#4a2e1b] text-xs font-bold border border-[#8b4513]/30 cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>Copier e-mail</span>
          </button>
          <a
            href={`mailto:${item.email}?subject=${mailSubject}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#8b4513] hover:bg-[#6e370f] text-white text-xs font-bold"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Répondre</span>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-[#fdf6e7]/60 p-3 rounded-lg border border-[#8b4513]/10">
        <div>
          <span className="font-bold text-[#4a2e1b]">Contact :</span> {item.contactName} ({item.contactRole})
          <div className="text-gray-700 mt-0.5">{item.email}</div>
          {item.phone && (
            <div className="text-gray-700 mt-0.5 inline-flex items-center gap-1">
              <Phone className="w-3 h-3 text-[#8b4513]" /> {item.phone}
            </div>
          )}
        </div>
        <div>
          <span className="font-bold text-[#4a2e1b]">Outils souhaités :</span>
          <div className="flex flex-wrap gap-1.5 mt-1">
            {(item.desiredTools || []).map((tool) => (
              <span key={tool} className="px-2 py-0.5 rounded bg-white border border-[#8b4513]/25 text-[#4a2e1b] font-semibold">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      {item.message && (
        <p className="text-xs text-gray-700 italic bg-gray-50 p-3 rounded-lg border border-gray-200">
          "{item.message}"
        </p>
      )}

      <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-gray-100">
        <span className="text-xs font-bold text-gray-500 mr-1">Statut :</span>
        {ALL_STATUSES.map((st) => (
          <button
            key={st}
            type="button"
            disabled={updating || statusKey === st}
            onClick={() => onStatusChange(item.id, st)}
            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 ${
              statusKey === st
                ? 'bg-[#4a2e1b] text-white'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
            }`}
          >
            {STATUS_LABELS[st]}
          </button>
        ))}
      </div>
    </div>
  );
}
