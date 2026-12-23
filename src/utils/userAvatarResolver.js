/**
 * Utilitaires de résolution de la photo de profil SSOT (Organizador > Google Auth).
 * La source prioritaire reste toujours le document Firestore `users/{uid}`.
 */

function extractNonEmptyUrl(candidate) {
  if (typeof candidate !== 'string') return null;
  const trimmed = candidate.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Résout l'URL de l'avatar selon l'ordre strict :
 * firestoreUser.photoURL > avatarUrl > photoUrl > authCurrentUser.photoURL > null
 */
export function resolveUserAvatarUrl(userData, currentUser) {
  return (
    extractNonEmptyUrl(userData?.photoURL) ||
    extractNonEmptyUrl(userData?.avatarUrl) ||
    extractNonEmptyUrl(userData?.photoUrl) ||
    extractNonEmptyUrl(currentUser?.photoURL) ||
    null
  );
}

/**
 * Calcule une ou deux initiales de repli pour la pastille utilisateur.
 */
export function resolveUserInitials(userData, currentUser) {
  const firstName = typeof userData?.prenom === 'string' ? userData.prenom.trim() : '';
  const lastName = typeof userData?.nom === 'string' ? userData.nom.trim() : '';
  if (firstName || lastName) {
    const first = firstName ? firstName.charAt(0) : '';
    const last = lastName ? lastName.charAt(0) : '';
    return `${first}${last}`.toUpperCase();
  }

  const displayName = (
    (typeof userData?.displayName === 'string' ? userData.displayName.trim() : '') ||
    (typeof currentUser?.displayName === 'string' ? currentUser.displayName.trim() : '')
  );
  if (displayName) {
    const parts = displayName.split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
    return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
  }

  const email = (
    (typeof userData?.email === 'string' ? userData.email.trim() : '') ||
    (typeof currentUser?.email === 'string' ? currentUser.email.trim() : '')
  );
  return email ? email.charAt(0).toUpperCase() : '';
}
