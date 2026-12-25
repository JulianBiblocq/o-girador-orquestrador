import React from 'react';
import { ArrowUp, Lock, ShieldCheck } from 'lucide-react';
import universData from '../data/univers.json';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../hooks/useLanguage';
import { SHOW_AFINADOR, SHOW_DANCADOR } from '../constants/featureFlags';
import { scrollToPilotAccess } from '../utils/pilotNavigation';
import { isModifiedLinkClick } from '../utils/routeMatcher';

export default function Footer({ onNavigate, onOpenAdminModal, canViewEcosystemGuides = false }) {
  const { currentUser } = useAuth();
  const { t, language } = useLanguage();
  const guidesPath = String(language || 'fr').toLowerCase().startsWith('pt') ? '/guides/pt' : '/guides';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInternalLink = (e, targetPath) => {
    if (isModifiedLinkClick(e)) return;
    e.preventDefault();
    onNavigate(targetPath);
  };

  const appsList = [
    { key: 'organizador', label: 'O Girador Organizador', enabled: true },
    { key: 'mostrador', label: 'O Girador Mostrador', enabled: true },
    { key: 'sequenciador', label: 'O Girador Sequenciador', enabled: true },
    { key: 'cantador', label: 'O Girador Cantador', enabled: true },
    { key: 'afinador', label: 'O Girador Afinador', enabled: SHOW_AFINADOR },
    { key: 'dancador', label: 'O Girador Dançador', enabled: SHOW_DANCADOR },
  ].filter((app) => app.enabled !== false);

  return (
    <footer className="bg-[#1c140d] text-[#fdf6e7] border-t-4 border-[#8b4513] pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <img
                src="/logos/orquestrador.png"
                alt="Logo O Girador"
                className="w-9 h-9 rounded-full border border-amber-500 object-cover"
              />
              <span className="font-extrabold text-lg text-white font-cordel">
                O GIRADOR
              </span>
            </div>
            <p className="text-xs text-amber-200/75 leading-relaxed">
              {t('footer.brandDescription')}
            </p>
            <button
              type="button"
              onClick={() => scrollToPilotAccess('home', onNavigate)}
              className="inline-flex items-center justify-center px-4 py-2 bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-bold text-xs rounded-lg border border-amber-400/40 shadow transition-colors cursor-pointer"
            >
              {t('footer.equipGroupCta')}
            </button>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-cordel">
              {t('footer.ecosystemTitle')}
            </h4>
            <ul className="space-y-2 text-xs text-amber-100/80">
              {appsList.map((app) => {
                const targetPath = canViewEcosystemGuides ? `/applications/${app.key}` : '/#roda-ecosysteme';
                return (
                  <li key={app.key}>
                    <a
                      href={targetPath}
                      onClick={(e) => handleInternalLink(e, targetPath)}
                      className="hover:text-white transition-colors"
                    >
                      {app.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-cordel">
              {t('footer.universesTitle')}
            </h4>
            <ul className="space-y-2 text-xs text-amber-100/80">
              {universData.universes.map((u) => (
                <li key={u.id} className="flex items-center justify-between gap-2">
                  <span>{t(`universes.${u.id}.name`)}</span>
                  <span
                    className={`text-[9px] uppercase px-1.5 py-0.5 rounded font-bold shrink-0 ${
                      u.status === 'active'
                        ? 'bg-green-800 text-green-200'
                        : 'bg-amber-950/70 text-amber-200/80 border border-amber-700/40'
                    }`}
                  >
                    {t(`universes.${u.id}.badge`)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-cordel">
              {t('footer.resourcesTitle')}
            </h4>
            <div className="space-y-2 text-xs text-amber-100/80">
              {canViewEcosystemGuides && (
                <a
                  href={guidesPath}
                  onClick={(e) => handleInternalLink(e, guidesPath)}
                  className="hover:text-white transition-colors font-bold text-left block cursor-pointer"
                >
                  {t('carnet.badge')}
                </a>
              )}
              <a
                href="/catalogue-public"
                onClick={(e) => handleInternalLink(e, '/catalogue-public')}
                className="hover:text-white transition-colors font-bold text-left block cursor-pointer"
              >
                {t('header.catalogue')}
              </a>
              <a
                href="/a-propos"
                onClick={(e) => handleInternalLink(e, '/a-propos')}
                className="hover:text-white transition-colors font-bold text-left block cursor-pointer"
              >
                {t('footer.aboutLink')}
              </a>
              <a
                href="/legal"
                onClick={(e) => handleInternalLink(e, '/legal')}
                className="hover:text-white transition-colors font-bold text-left block cursor-pointer"
              >
                {t('footer.legalLink')}
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-amber-900/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-amber-300/65">
          <div className="text-center sm:text-left">
            © {new Date().getFullYear()} O Girador — {t('footer.copyrightPrefix')}{' '}
            <a
              href="/a-propos"
              onClick={(e) => handleInternalLink(e, '/a-propos')}
              className="hover:text-amber-400 hover:underline transition-colors font-semibold cursor-pointer"
            >
              Julian Biblocq
            </a>
          </div>

          <div className="flex items-center gap-4">
            {currentUser ? (
              <a
                href="/admin"
                onClick={(e) => handleInternalLink(e, '/admin')}
                className="text-amber-400/50 hover:text-amber-300 transition-colors flex items-center gap-1.5 text-xs cursor-pointer opacity-70 hover:opacity-100"
                title={t('footer.adminSpace')}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t('footer.backOfficeAdmin')}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenAdminModal}
                className="text-amber-400/50 hover:text-amber-300 transition-colors flex items-center gap-1.5 text-xs cursor-pointer opacity-70 hover:opacity-100"
                title={t('footer.adminSpace')}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{t('footer.adminSpace')}</span>
              </button>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              className="p-2 bg-amber-950 hover:bg-[#8b4513] text-amber-300 rounded-lg border border-amber-800 transition-colors flex items-center gap-1 text-xs cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" /> {t('footer.scrollTop')}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
