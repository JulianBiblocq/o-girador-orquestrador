import React from 'react';
import { useLanguage } from '../../hooks/useLanguage';

function GoogleBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
    </svg>
  );
}

/**
 * Écran de connexion de `/espace-client` avec icône Google inline (0 ressource externe).
 */
export default function EspaceClientLoginGate({
  importParams,
  onLoginGoogle,
  onNavigateHome,
}) {
  const { t } = useLanguage();

  return (
    <div className="pt-24 min-h-screen flex flex-col items-center justify-center gap-5 max-w-md mx-auto text-center px-4">
      <h2 className="text-2xl font-black text-[#4a2e1b] font-cordel">
        {t('espaceClient.restrictedTitle')}
      </h2>
      <p className="text-[#8b4513]">
        {importParams ? t('espaceClient.restrictedImport') : t('espaceClient.restrictedDefault')}
      </p>

      <button
        type="button"
        onClick={onLoginGoogle}
        className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-white text-gray-700 font-bold rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm cursor-pointer"
      >
        <GoogleBadgeIcon />
        <span>{t('espaceClient.continueGoogle')}</span>
      </button>

      <button
        type="button"
        onClick={onNavigateHome}
        className="text-gray-500 hover:text-gray-800 text-sm font-bold mt-2 cursor-pointer"
      >
        {t('espaceClient.backHome')}
      </button>
    </div>
  );
}
