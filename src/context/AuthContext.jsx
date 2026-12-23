import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signInWithPopup, 
  signOut,
  signInWithCustomToken 
} from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, googleProvider, db } from '../services/firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const isProvisioning = false;

  useEffect(() => {
    // Détection et traitement du SSO Custom Token (tolérance ssoToken et token)
    const searchParams = new URLSearchParams(window.location.search);
    const ssoToken = searchParams.get('ssoToken') || searchParams.get('token');
    let isSSOPending = Boolean(ssoToken);

    if (ssoToken) {
      // Nettoyage immédiat de l'URL pour ne pas laisser traîner le jeton dans l'historique
      const cleanUrl = new URL(window.location.href);
      cleanUrl.searchParams.delete('ssoToken');
      cleanUrl.searchParams.delete('token');
      window.history.replaceState({}, document.title, cleanUrl.toString());

      let tokenUid = null;
      try {
        const parts = ssoToken.split('.');
        if (parts.length === 3) {
          const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
          tokenUid = payload.uid || payload.sub || null;
        }
      } catch (_) {}

      if (auth.currentUser && tokenUid && auth.currentUser.uid === tokenUid) {
        isSSOPending = false;
      } else {
        setLoading(true);
        signInWithCustomToken(auth, ssoToken)
          .catch((err) => {
            console.warn("[Orquestrador SSO] Erreur custom token :", err);
            setLoading(false);
          })
          .finally(() => {
            isSSOPending = false;
          });
      }
    }

    let unsubscribeUserDoc = null;

    const cleanupUserListener = () => {
      if (unsubscribeUserDoc) {
        unsubscribeUserDoc();
        unsubscribeUserDoc = null;
      }
    };

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      cleanupUserListener();
      setCurrentUser(user);

      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        // Écoute temps réel pour refléter immédiatement la photo SSOT d'Organizador
        unsubscribeUserDoc = onSnapshot(
          userDocRef,
          (userDocSnap) => {
            if (!userDocSnap.exists()) {
              // Aucun appel à une Cloud Function inexistante : état minimal non-admin en lecture seule
              setUserData({
                uid: user.uid,
                email: user.email || '',
                displayName: user.displayName || '',
                role: 'guest',
                groupId: null,
                isUnprovisioned: true,
              });
              setIsAdmin(false);
            } else {
              const data = userDocSnap.data();
              setUserData(data);
              const hasAdminRole =
                data.role === 'admin' || data.isAdmin || data.canWriteOrchestrador === true;
              setIsAdmin(Boolean(hasAdminRole));
            }
            setLoading(false);
          },
          (err) => {
            console.warn("Erreur lors de l'écoute Firestore utilisateur :", err);
            setIsAdmin(false);
            setLoading(false);
          }
        );
      } else {
        setUserData(null);
        setIsAdmin(false);
        if (!isSSOPending) {
          setLoading(false);
        }
      }
    });

    return () => {
      cleanupUserListener();
      unsubscribeAuth();
    };
  }, []);

  const login = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
  };

  const signupWithEmail = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const loginWithGoogle = () => {
    return signInWithPopup(auth, googleProvider);
  };

  const logout = () => {
    return signOut(auth);
  };

  const value = {
    currentUser,
    userData,
    isAdmin,
    loading,
    isProvisioning,
    login,
    signupWithEmail,
    loginWithGoogle,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé à l\'intérieur d\'un AuthProvider');
  }
  return context;
}
