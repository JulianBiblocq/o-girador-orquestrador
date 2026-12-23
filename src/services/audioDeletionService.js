/**
 * Service de suppression fiabilisée des ressources audio et presets.
 * Gère une suppression résiliente sur Firebase Storage (intercepte les erreurs 404/fichiers absents),
 * puis garantit la suppression du document dans Firestore (presets ou rhythms).
 */

import { doc, deleteDoc, updateDoc, serverTimestamp } from 'firebase/firestore';
import { ref, deleteObject } from 'firebase/storage';
import { db, storage } from './firebase.js';

/**
 * Résout une référence Storage canonique `{ key, ref }` depuis un chemin relatif ou une URL Firebase.
 */
function resolveStorageTarget(storageInstance, pathOrUrl, options, makeRef) {
  if (typeof pathOrUrl !== 'string') return null;
  const trimmed = pathOrUrl.trim();
  if (!trimmed) return null;

  const isUrl = /^https?:\/\//i.test(trimmed);
  if (!isUrl) {
    return { key: trimmed, ref: makeRef(storageInstance, trimmed) };
  }

  let canonicalKey = trimmed;
  if (trimmed.includes('/o/')) {
    const match = trimmed.match(/\/o\/([^?]+)/);
    if (match && match[1]) {
      try {
        canonicalKey = decodeURIComponent(match[1]);
      } catch {
        canonicalKey = match[1];
      }
    }
  }

  try {
    if (typeof storageInstance?.refFromURL === 'function') {
      return { key: canonicalKey, ref: storageInstance.refFromURL(trimmed) };
    }
    if (typeof options._refFromURL === 'function') {
      return { key: canonicalKey, ref: options._refFromURL(storageInstance, trimmed) };
    }
    if (trimmed.includes('/o/') && canonicalKey !== trimmed) {
      return { key: canonicalKey, ref: makeRef(storageInstance, canonicalKey) };
    }
    return { key: canonicalKey, ref: makeRef(storageInstance, trimmed) };
  } catch (urlErr) {
    console.warn("[audioDeletionService] Impossible de créer la référence depuis l'URL :", urlErr?.message || urlErr);
    return null;
  }
}

/**
 * Supprime de manière résiliente un fichier audio principal (et son éventuel stem `_baque`)
 * de Firebase Storage, puis garantit la suppression du document dans Firestore.
 *
 * @param {Object} item - L'élément à supprimer (id, storagePath, audioUrl, baqueStoragePath, baqueAudioUrl, etc.)
 * @param {Object} [options] - Options de configuration
 * @returns {Promise<{ success: boolean, storageDeleted: boolean, baqueStorageDeleted: boolean, firestoreDeleted: boolean, collection: string, id: string }>}
 */
export async function deleteAudioResource(item, options = {}) {
  if (!item || !item.id) {
    throw new Error("L'élément à supprimer doit comporter un identifiant valide.");
  }

  const firestore = options.dbInstance || db;
  const storageInstance = options.storageInstance || storage;
  const delDoc = options._deleteDoc || deleteDoc;
  const delObject = options._deleteObject || deleteObject;
  const makeRef = options._ref || ref;
  const makeDoc = options._doc || doc;

  let storageDeleted = false;
  let baqueStorageDeleted = false;
  let firestoreDeleted = false;

  // 1. GESTION STORAGE RÉSILIENTE (principal + stem instrumental `_baque` dédupliqués)
  let mainCandidate = item.storagePath || item.audioUrl || null;
  if (!mainCandidate && (item.type === 'storage' || item.source === 'storage' || /\.(mp3|wav|ogg|m4a|aac|json)$/i.test(item.id))) {
    const effectiveGroupId = options.groupId || item.groupId;
    if (effectiveGroupId) {
      mainCandidate = `documents/${effectiveGroupId}/sequencer/${item.id}`;
    }
  }
  const baqueCandidate = item.baqueStoragePath || item.baqueAudioUrl || null;

  const mainTarget = resolveStorageTarget(storageInstance, mainCandidate, options, makeRef);
  const baqueTarget = resolveStorageTarget(storageInstance, baqueCandidate, options, makeRef);
  const deletedByKey = new Map();

  const removeOne = async (target, label) => {
    if (!target) return false;
    if (deletedByKey.has(target.key)) {
      return deletedByKey.get(target.key);
    }
    try {
      await delObject(target.ref);
      deletedByKey.set(target.key, true);
      return true;
    } catch (storageError) {
      console.warn(
        `[audioDeletionService] Fichier Storage ${label} absent ou déjà supprimé (continuation normale) :`,
        storageError?.code || storageError?.message || storageError
      );
      deletedByKey.set(target.key, false);
      return false;
    }
  };

  if (mainTarget) {
    storageDeleted = await removeOne(mainTarget, 'principal');
  }
  if (baqueTarget) {
    baqueStorageDeleted = await removeOne(baqueTarget, 'baque');
  }

  // 2. SUPPRESSION FIRESTORE GARANTIE
  const targetCollection = options.collection || options.collectionName || item.collection || item.collectionName || 'presets';

  try {
    const docRef = makeDoc(firestore, targetCollection, item.id);
    await delDoc(docRef);
    firestoreDeleted = true;
  } catch (firestoreError) {
    console.warn(
      `[audioDeletionService] Suppression Firestore directe impossible (${targetCollection}/${item.id}), tentative de marquage isDeleted :`,
      firestoreError?.message || firestoreError
    );
    try {
      const docRef = makeDoc(firestore, targetCollection, item.id);
      const updateFn = options._updateDoc || updateDoc;
      await updateFn(docRef, {
        isDeleted: true,
        updatedAt: serverTimestamp()
      });
      firestoreDeleted = true;
    } catch (fallbackError) {
      console.error("[audioDeletionService] Échec irrécupérable de la suppression Firestore :", fallbackError);
      throw fallbackError;
    }
  }

  return {
    success: true,
    storageDeleted,
    baqueStorageDeleted,
    firestoreDeleted,
    collection: targetCollection,
    id: item.id
  };
}
