/**
 * Centre d'alertes du Cockpit Mestre :
 * Détecte en temps réel les nouveaux membres ainsi que les retours éditoriaux.
 */

import React, { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { Bell, ArrowRight, CheckCircle2, MessageSquareText } from 'lucide-react';
import { db } from '../../../services/firebase';
import { useLanguage } from '../../../hooks/useLanguage';
import ResourceEditorModal from '../modals/ResourceEditorModal.jsx';
import { launchCrossApp } from '../../../utils/crossAppAuth';
import { getEcosystemUrl } from '../../../constants/ecosystemUrls';
import { buildGroupQueryVariants } from '../../../utils/tenantGroupHelpers';

export default function NotificationCenter({ userData }) {
  const { t } = useLanguage();
  const [pendingCount, setPendingCount] = useState(0);
  const [revisionItems, setRevisionItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRevisionItem, setSelectedRevisionItem] = useState(null);

  useEffect(() => {
    if (!userData?.groupId) {
      setLoading(false);
      return;
    }

    const unsubs = [];
    const groupVariants = buildGroupQueryVariants(userData.groupId);

    try {
      const qUsers = query(collection(db, 'users'), where('groupId', 'in', groupVariants), where('isNew', '==', true));
      unsubs.push(onSnapshot(qUsers, (snap) => setPendingCount(snap.size), () => setPendingCount(0)));
    } catch {}

    const collectionsToWatch = [
      { name: 'rhythms', label: 'Rythme' },
      { name: 'choreographies', label: 'Chorégraphie' },
      { name: 'documents', label: 'Document' },
    ];
    const revisionMap = new Map();

    collectionsToWatch.forEach(({ name, label }) => {
      try {
        const qRev = query(
          collection(db, name),
          where('authorGroupId', 'in', groupVariants),
          where('publicationStatus', '==', 'needs_revision')
        );
        unsubs.push(
          onSnapshot(
            qRev,
            (snapshot) => {
              const docs = [];
              snapshot.forEach((docSnap) => {
                docs.push({ id: docSnap.id, collectionName: name, typeLabel: label, ...docSnap.data() });
              });
              revisionMap.set(name, docs);
              const allRevisions = [];
              revisionMap.forEach((list) => allRevisions.push(...list));
              setRevisionItems(allRevisions);
              setLoading(false);
            },
            () => setLoading(false)
          )
        );
      } catch {
        setLoading(false);
      }
    });

    return () => unsubs.forEach((unsub) => typeof unsub === 'function' && unsub());
  }, [userData?.groupId]);

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 animate-pulse min-h-[80px] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gray-200 rounded-full" />
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-48" />
            <div className="h-3 bg-gray-200 rounded w-32" />
          </div>
        </div>
      </div>
    );
  }

  const hasRevisions = revisionItems.length > 0;
  const hasMembers = pendingCount > 0;

  if (!hasRevisions && !hasMembers) {
    return (
      <div className="bg-emerald-50/50 rounded-xl border border-emerald-100 shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-emerald-900 text-sm">{t('cockpit.notifications.allGoodTitle')}</h3>
            <p className="text-xs text-emerald-700/80">{t('cockpit.notifications.allGoodBody')}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {hasRevisions && revisionItems.map((item) => {
        const reasonKey = item.editorialReview?.reasonCategory;
        const reasonLabel = reasonKey
          ? t(`cockpit.notifications.reasons.${reasonKey}`)
          : t('cockpit.notifications.defaultReason');
        const title = item.title || item.titre || item.nom || '—';

        return (
          <div key={item.id} className="bg-amber-50 rounded-xl border-l-4 border-amber-500 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full">
              <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center text-amber-700 shrink-0">
                <MessageSquareText className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <h3 className="font-bold text-amber-950 text-sm md:text-base">
                    {t('cockpit.notifications.revisionHeading').replace('{title}', title)}
                  </h3>
                  <span className="text-[10px] uppercase font-bold bg-amber-200 text-amber-900 px-2 py-0.5 rounded">
                    {reasonLabel}
                  </span>
                </div>
                <p className="text-xs text-amber-900/80 line-clamp-1">
                  {item.editorialReview?.adminMessage || t('cockpit.notifications.defaultRevisionMsg')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedRevisionItem(item)}
              className="w-full sm:w-auto flex-shrink-0 flex items-center justify-center gap-2 px-4 py-2 bg-amber-600 text-white font-bold text-sm rounded-lg hover:bg-amber-700 transition-colors shadow-sm cursor-pointer"
            >
              <span>{t('cockpit.notifications.reviewButton')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        );
      })}

      {hasMembers && (
        <div className="bg-orange-50 rounded-xl border-l-4 border-orange-500 shadow-sm p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full">
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 shrink-0">
              <Bell className="w-5 h-5 animate-bounce" />
            </div>
            <div>
              <h3 className="font-bold text-orange-900 text-sm md:text-base">
                {(pendingCount > 1 ? t('cockpit.notifications.pendingMany') : t('cockpit.notifications.pendingOne')).replace('{count}', String(pendingCount))}
              </h3>
              <p className="text-xs text-orange-800/80">{t('cockpit.notifications.pendingBody')}</p>
            </div>
          </div>
          <a
            href={getEcosystemUrl('organizador', '/membres')}
            onClick={(e) => {
              e.preventDefault();
              launchCrossApp(getEcosystemUrl('organizador', '/membres'), { appKey: 'organizador', appLabel: 'Organizador' });
            }}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto flex-shrink-0 flex items-center justify-center gap-2 px-4 py-2 bg-orange-500 text-white font-bold text-sm rounded-lg hover:bg-orange-600 transition-colors shadow-sm"
          >
            <span>{t('cockpit.notifications.manageAccess')}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      )}

      <ResourceEditorModal
        isOpen={Boolean(selectedRevisionItem)}
        onClose={() => setSelectedRevisionItem(null)}
        resource={selectedRevisionItem}
        collectionName={selectedRevisionItem?.collectionName || 'rhythms'}
        onResubmitted={() => {}}
      />
    </div>
  );
}
