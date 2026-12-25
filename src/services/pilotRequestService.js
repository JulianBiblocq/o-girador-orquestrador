import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import {
  normalizePilotUniverseForFirestore,
  buildPilotMessageWithUniverse,
} from '../components/pilot/pilotFormConstants';

/**
 * Enregistre une demande d'accès pilote accompagné dans /pilot_requests.
 * Ne masque jamais les erreurs Firestore afin d'éviter tout faux succès.
 */
export async function submitPilotRequest(payload) {
  const rawUniverse = String(payload.universe || 'maracatu').trim();
  const docData = {
    groupName: String(payload.groupName || '').trim(),
    universe: normalizePilotUniverseForFirestore(rawUniverse),
    cityCountry: String(payload.cityCountry || '').trim(),
    groupSize: String(payload.groupSize || '15_35').trim(),
    contactName: String(payload.contactName || '').trim(),
    contactRole: String(payload.contactRole || 'mestre_direction').trim(),
    email: String(payload.email || '').trim().toLowerCase(),
    phone: String(payload.phone || '').trim(),
    desiredTools: Array.isArray(payload.desiredTools) ? payload.desiredTools.slice(0, 6) : [],
    message: buildPilotMessageWithUniverse(rawUniverse, payload.message),
    rgpdConsent: true,
    status: 'pending',
    utmSource: String(payload.utmSource || '').trim(),
    utmMedium: String(payload.utmMedium || '').trim(),
    lang: payload.lang === 'pt-BR' ? 'pt-BR' : 'fr',
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'pilot_requests'), docData);
  return docRef.id;
}

/**
 * Récupère toutes les demandes pilotes triées de la plus récente à la plus ancienne.
 */
export async function fetchPilotRequests() {
  const snapshot = await getDocs(collection(db, 'pilot_requests'));
  const items = snapshot.docs.map((snap) => {
    const data = snap.data();
    return {
      id: snap.id,
      ...data,
      createdAtDate: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(0),
    };
  });
  return items.sort((a, b) => b.createdAtDate - a.createdAtDate);
}

/**
 * Met à jour le statut d'une demande pilote (pending -> contacted -> onboarded -> archived).
 */
export async function updatePilotRequestStatus(requestId, status) {
  const ref = doc(db, 'pilot_requests', requestId);
  await updateDoc(ref, {
    status,
    updatedAt: serverTimestamp(),
  });
}

/**
 * Récupère les abonnés newsletter (/newsletter_subscribers) et les anciens inscrits (/prospects).
 */
export async function fetchNewsletterSubscribers() {
  const results = [];
  const [subRes, legacyRes] = await Promise.allSettled([
    getDocs(collection(db, 'newsletter_subscribers')),
    getDocs(collection(db, 'prospects')),
  ]);

  if (subRes.status === 'fulfilled') {
    subRes.value.forEach((snap) => {
      const data = snap.data();
      results.push({
        id: `sub_${snap.id}`,
        email: data.email || '',
        lang: data.lang || 'fr',
        source: data.source || 'orquestrador_footer',
        universe: data.universe || '',
        collectionSource: 'newsletter_subscribers',
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(0),
      });
    });
  }

  if (legacyRes.status === 'fulfilled') {
    legacyRes.value.forEach((snap) => {
      const data = snap.data();
      results.push({
        id: `legacy_${snap.id}`,
        email: data.email || '',
        lang: data.lang || 'fr',
        source: data.source || 'legacy_prospects',
        universe: data.universe || '',
        collectionSource: 'prospects',
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(0),
      });
    });
  }

  return results.sort((a, b) => b.createdAt - a.createdAt);
}
