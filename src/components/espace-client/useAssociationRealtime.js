import { useState, useEffect } from 'react';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { buildGroupQueryVariants } from '../../utils/tenantGroupHelpers';
export function useAssociationRealtime(userData) {
  const [associationData, setAssociationData] = useState(null);
  const [loadingAssoc, setLoadingAssoc] = useState(true);

  useEffect(() => {
    const rawGid = userData?.groupId;
    if (!rawGid) {
      setAssociationData(null);
      setLoadingAssoc(false);
      return;
    }

    let unsubscribe = () => {};
    let unsubAlt = () => {};
    const variants = buildGroupQueryVariants(rawGid);
    const primary = variants[0];
    const fallback = variants.find((v) => v !== primary) || null;

    setLoadingAssoc(true);
    try {
      unsubscribe = onSnapshot(
        doc(db, 'associations', primary),
        (docSnap) => {
          if (docSnap.exists()) {
            setAssociationData({ id: docSnap.id, ...docSnap.data() });
            setLoadingAssoc(false);
          } else if (fallback) {
            unsubAlt = onSnapshot(
              doc(db, 'associations', fallback),
              (altSnap) => {
                if (altSnap.exists()) {
                  setAssociationData({ id: altSnap.id, ...altSnap.data() });
                }
                setLoadingAssoc(false);
              },
              () => setLoadingAssoc(false)
            );
          } else {
            setLoadingAssoc(false);
          }
        },
        (error) => {
          console.error('Erreur récupération association:', error);
          setLoadingAssoc(false);
        }
      );
    } catch (error) {
      console.error('Erreur récupération association:', error);
      setLoadingAssoc(false);
    }

    return () => {
      unsubscribe();
      unsubAlt();
    };
  }, [userData?.groupId]);

  return { associationData, loadingAssoc };
}
