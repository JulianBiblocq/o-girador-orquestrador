import React, { useState } from 'react';
import { Lock, ShieldAlert, LogOut, Home, KeyRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../hooks/useLanguage';
import AdminLoginModal from '../AdminLoginModal';

/**
 * Porte de sécurité pour la route `/admin` et le hash `#admin`.
 * Empêche tout montage de `AdminDashboard` tant que `currentUser && isAdmin` n'est pas vérifié.
 */
export default function AdminRouteGate({ onNavigateHome }) {
  const { currentUser, isAdmin, logout } = useAuth();
  const { language } = useLanguage();
  const isPt = String(language || 'fr').toLowerCase().startsWith('pt');
  const [modalOpen, setModalOpen] = useState(!currentUser);

  const handleCloseModal = () => {
    setModalOpen(false);
    if (!currentUser || !isAdmin) {
      onNavigateHome?.();
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setModalOpen(true);
    } catch (err) {
      console.error('Erreur lors de la déconnexion :', err);
    }
  };

  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-[#fdf6e7] xilo-border rounded-xl p-6 sm:p-8 text-center space-y-5 shadow-xl">
        <div className="w-14 h-14 mx-auto rounded-full bg-[#8b4513] text-[#fdf6e7] flex items-center justify-center border-2 border-[#4a2e1b] shadow-md">
          {currentUser ? <ShieldAlert className="w-7 h-7" /> : <Lock className="w-7 h-7" />}
        </div>

        {currentUser ? (
          <>
            <div className="space-y-2">
              <h2 className="text-2xl font-black font-cordel text-[#4a2e1b]">
                {isPt ? 'Acesso reservado' : 'Accès réservé'}
              </h2>
              <p className="text-sm text-[#8b4513]">
                {isPt
                  ? 'Esta conta não possui privilégios de administração no Orquestrador.'
                  : "Ce compte ne dispose pas des droits d'administration sur l'Orquestrador."}
              </p>
              <div className="text-xs font-mono text-[#2c1d11] bg-white/80 border border-[#8b4513]/20 rounded-lg px-3 py-2 break-all">
                {currentUser.email}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleLogout}
                className="flex-1 py-2.5 px-4 bg-red-800 hover:bg-red-900 text-white font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{isPt ? 'Trocar de conta' : 'Changer de compte'}</span>
              </button>
              <button
                type="button"
                onClick={onNavigateHome}
                className="flex-1 py-2.5 px-4 bg-white hover:bg-[#f4e8cf] text-[#4a2e1b] border-2 border-[#4a2e1b] font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>{isPt ? 'Voltar ao início' : "Retour à l'accueil"}</span>
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <h2 className="text-2xl font-black font-cordel text-[#4a2e1b]">
                {isPt ? 'Administração protegida' : 'Administration protégée'}
              </h2>
              <p className="text-sm text-[#8b4513]">
                {isPt
                  ? 'Autentique-se com uma conta administradora para acessar o painel.'
                  : 'Connectez-vous avec un compte administrateur pour accéder au back-office.'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="flex-1 py-2.5 px-4 bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <KeyRound className="w-4 h-4" />
                <span>{isPt ? 'Entrar' : 'Se connecter'}</span>
              </button>
              <button
                type="button"
                onClick={onNavigateHome}
                className="flex-1 py-2.5 px-4 bg-white hover:bg-[#f4e8cf] text-[#4a2e1b] border-2 border-[#4a2e1b] font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>{isPt ? 'Voltar ao início' : "Retour à l'accueil"}</span>
              </button>
            </div>
          </>
        )}
      </div>

      {!currentUser && <AdminLoginModal isOpen={modalOpen} onClose={handleCloseModal} />}
    </div>
  );
}
