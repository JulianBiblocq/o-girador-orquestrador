import { useEffect, useMemo, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import {
  extractBatuqueTuningSummary,
  getBatuqueTuningCandidateGroupIds,
} from '../utils/batuqueTuningSummary';

/**
 * Lit `/groups/{normGroupId}/config/batuqueTuning` (avec repli sur la variante brute)
 * et retourne un résumé assaini du diapason et des pupitres calibrés.
 * Toute erreur réseau ou `permission-denied` est interceptée silencieusement.
 */
export function useGroupBatuqueTuningSummary({ groupId, associationData }) {
  const [batuqueTuningDoc, setBatuqueTuningDoc] = useState(null);
  const [loading, setLoading] = useState(false);

  const candidates = useMemo(
    () => getBatuqueTuningCandidateGroupIds(groupId, associationData),
    [groupId, associationData?.groupId, associationData?.id],
  );
  const candidatesKey = candidates.join('|');

  useEffect(() => {
    let cancelled = false;

    if (!candidates.length) {
      setBatuqueTuningDoc(null);
      setLoading(false);
      return () => {
        cancelled = true;
      };
    }

    async function loadTuningSummary() {
      setLoading(true);
      let resolvedDoc = null;
      for (const candidateId of candidates) {
        try {
          const ref = doc(db, 'groups', candidateId, 'config', 'batuqueTuning');
          const snap = await getDoc(ref);
          if (snap.exists()) {
            resolvedDoc = snap.data();
            break;
          }
        } catch (_) {
          // Lecture silencieuse en cas de mode hors-ligne ou permission-denied
        }
      }
      if (!cancelled) {
        setBatuqueTuningDoc(resolvedDoc);
        setLoading(false);
      }
    }

    loadTuningSummary();
    return () => {
      cancelled = true;
    };
  }, [candidatesKey]);

  const summary = useMemo(
    () => extractBatuqueTuningSummary(batuqueTuningDoc, associationData),
    [batuqueTuningDoc, associationData?.referencePitchHz],
  );

  return { ...summary, loading };
}
