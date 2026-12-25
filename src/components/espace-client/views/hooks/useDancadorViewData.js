import { useState, useEffect } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../../../../services/firebase';
import { buildGroupQueryVariants } from '../../../../utils/tenantGroupHelpers';
export function useDancadorViewData(userData) {
  const [items, setItems] = useState([]);
  const [audios, setAudios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const groupVariants = buildGroupQueryVariants(userData?.groupId);
    if (groupVariants.length === 0) {
      setLoading(false);
      return;
    }

    const unsubs = [];
    const qChoreo = query(collection(db, 'choreographies'), where('groupId', 'in', groupVariants));
    unsubs.push(
      onSnapshot(
        qChoreo,
        (snapshot) => {
          const docs = [];
          snapshot.forEach((docSnap) => docs.push({ id: docSnap.id, ...docSnap.data() }));
          docs.sort((a, b) => {
            const dateA = a.dateCreation?.toMillis?.() || a.dateCreation || 0;
            const dateB = b.dateCreation?.toMillis?.() || b.dateCreation || 0;
            return dateB - dateA;
          });
          setItems(docs.slice(0, 3));
          setLoading(false);
        },
        (error) => {
          console.warn('[Realtime DancadorView] Choreos error:', error.message);
          setLoading(false);
        }
      )
    );

    const qAudios = query(collection(db, 'audio_masters'), where('tenantId', 'in', groupVariants));
    unsubs.push(
      onSnapshot(
        qAudios,
        (snapshot) => {
          const audioDocs = [];
          snapshot.forEach((docSnap) => audioDocs.push({ id: docSnap.id, ...docSnap.data() }));
          audioDocs.sort((a, b) => {
            const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
            const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
            return dateB - dateA;
          });
          setAudios(audioDocs.slice(0, 3));
        },
        (error) => console.warn('[Realtime DancadorView] Audio masters error:', error.message)
      )
    );

    return () => unsubs.forEach((u) => typeof u === 'function' && u());
  }, [userData?.groupId]);

  return { items, setItems, audios, setAudios, loading };
}
