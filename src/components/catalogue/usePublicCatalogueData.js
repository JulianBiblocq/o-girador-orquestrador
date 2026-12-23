import { useState, useEffect } from 'react';
import { collection, doc, getDoc, getDocs, query, where } from 'firebase/firestore';
import LZString from 'lz-string';
import { db } from '../../services/firebase';
import { isLutherieDocument, normalizeLutherieRecipe } from '../../utils/lutherieRecipeNormalizer';

/**
 * Charge les éléments publics du Catalogue Ouvert (avec résilience par collection)
 * et résout un deep-link `?lutherie=<kind>_<id>`.
 */
export function usePublicCatalogueData(initialLutherieParam) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deepLinkRecipe, setDeepLinkRecipe] = useState(null);
  const [recipeNotFound, setRecipeNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchPublicItems = async () => {
      setLoading(true);
      setRecipeNotFound(false);
      setDeepLinkRecipe(null);

      const results = await Promise.allSettled([
        getDocs(query(collection(db, 'presets'), where('visibility', 'in', ['admin_global', 'public']))),
        getDocs(query(collection(db, 'choreographies'), where('isPublic', '==', true))),
        getDocs(query(collection(db, 'documents'), where('isPublic', '==', true))),
        getDocs(query(collection(db, 'instrument_models'), where('isPublic', '==', true))),
      ]);

      const [presetsRes, choroRes, docsRes, modelsRes] = results;
      const collectionLabels = ['presets', 'choreographies', 'documents', 'instrument_models'];
      results.forEach((res, idx) => {
        if (res.status === 'rejected') {
          console.warn(`Catalogue public : échec isolé sur ${collectionLabels[idx]}`, res.reason);
        }
      });

      const allItems = [];
      if (presetsRes.status === 'fulfilled') {
        presetsRes.value.forEach((docSnap) => {
          const data = docSnap.data();
          let parsedData = data;
          if (data.data) {
            try {
              parsedData = JSON.parse(LZString.decompressFromBase64(data.data));
            } catch {}
          }
          allItems.push({ id: docSnap.id, itemType: 'rhythm', ...data, title: data.name || data.title, originalData: parsedData });
        });
      }
      if (choroRes.status === 'fulfilled') {
        choroRes.value.forEach((docSnap) => {
          allItems.push({ id: docSnap.id, itemType: 'choreography', ...docSnap.data() });
        });
      }
      if (docsRes.status === 'fulfilled') {
        docsRes.value.forEach((docSnap) => {
          const data = docSnap.data();
          const isLutherie = isLutherieDocument(data);
          allItems.push({
            id: docSnap.id,
            itemType: isLutherie ? 'fabrication' : 'culture',
            sourceKind: isLutherie ? 'doc' : undefined,
            ...data,
            title: data.titre || data.nom || 'Document',
            dateCreation: data.createdAt || data.dateAjout,
          });
        });
      }
      if (modelsRes.status === 'fulfilled') {
        modelsRes.value.forEach((docSnap) => {
          const data = docSnap.data();
          allItems.push({
            id: docSnap.id,
            itemType: 'fabrication',
            sourceKind: 'model',
            ...data,
            title: data.nom || 'Model',
            dateCreation: data.createdAt,
          });
        });
      }

      allItems.sort((a, b) => (b.dateCreation?.toMillis?.() || b.dateCreation || 0) - (a.dateCreation?.toMillis?.() || a.dateCreation || 0));
      if (!active) return;
      setItems(allItems);

      if (initialLutherieParam?.id) {
        const existing = allItems.find(
          (it) => it.itemType === 'fabrication' && it.id === initialLutherieParam.id && it.sourceKind === initialLutherieParam.kind
        );
        if (existing) {
          setDeepLinkRecipe(normalizeLutherieRecipe(existing, existing.sourceKind));
          setRecipeNotFound(false);
        } else {
          try {
            const colName = initialLutherieParam.kind === 'model' ? 'instrument_models' : 'documents';
            const snap = await getDoc(doc(db, colName, initialLutherieParam.id));
            if (!active) return;
            if (snap.exists() && snap.data()?.isPublic === true) {
              setDeepLinkRecipe(normalizeLutherieRecipe({ id: snap.id, ...snap.data() }, initialLutherieParam.kind));
              setRecipeNotFound(false);
            } else {
              setDeepLinkRecipe(null);
              setRecipeNotFound(true);
            }
          } catch (error) {
            console.warn('Catalogue public : échec lecture fiche lutherie directe', error);
            if (active) {
              setDeepLinkRecipe(null);
              setRecipeNotFound(true);
            }
          }
        }
      }

      if (active) setLoading(false);
    };
    fetchPublicItems();
    return () => { active = false; };
  }, [initialLutherieParam]);

  return { items, loading, deepLinkRecipe, recipeNotFound };
}
