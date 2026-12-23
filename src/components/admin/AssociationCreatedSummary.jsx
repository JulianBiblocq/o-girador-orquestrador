import React from 'react';
import { CheckCircle2, ExternalLink } from 'lucide-react';
import { getEcosystemUrl, isLocalEnvironment } from '../../constants/ecosystemUrls';

/**
 * Écran récapitulatif affiché juste après la création d'une nouvelle structure.
 * Résout proprement les liens locaux ou production via `ecosystemUrls`.
 */
export default function AssociationCreatedSummary({ createdGroupSummary, onFinish }) {
  const isLocal = isLocalEnvironment();
  const encodedGroupId = encodeURIComponent(createdGroupSummary.groupId);
  const organizadorUrl = getEcosystemUrl('organizador', `/?tenant=${encodedGroupId}`);
  const sequenciadorUrl = getEcosystemUrl('sequenciador');
  const mostradorUrl = isLocal
    ? getEcosystemUrl('mostrador', `/?app=mostrador&tenant=${encodedGroupId}`)
    : getEcosystemUrl('mostrador', `/${encodedGroupId}`);

  const links = [
    {
      href: organizadorUrl,
      icon: '📋',
      title: 'Ouvrir Organizador',
      subtitle: 'ERP, Répertoire (3 morceaux prêts), Pupitres & Inventaire',
    },
    {
      href: sequenciadorUrl,
      icon: '🥁',
      title: 'Ouvrir Sequenciador',
      subtitle: 'Séquenceur circulaire, Speed Trainer & Balanço',
    },
    {
      href: mostradorUrl,
      icon: '🌐',
      title: 'Ouvrir Mostrador',
      subtitle: 'Site vitrine public responsive généré automatiquement',
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center p-6 sm:p-8 space-y-6 text-center animate-fade-in overflow-y-auto">
      <div className="w-16 h-16 bg-green-100 border-2 border-green-500 rounded-full flex items-center justify-center text-green-600 shadow-sm shrink-0">
        <CheckCircle2 className="w-10 h-10" />
      </div>
      <div>
        <h3 className="text-2xl font-black font-cordel text-[#4a2e1b]">
          Structure Créée avec Succès !
        </h3>
        <p className="text-sm text-[#8b4513] mt-1 font-medium">
          L'espace pour <strong>{createdGroupSummary.name}</strong> ({createdGroupSummary.groupId}) est opérationnel, débloqué en période d'essai 30 jours et pré-rempli.
        </p>
      </div>

      <div className="w-full bg-white/90 border-2 border-[#8b4513]/20 rounded-xl p-4 flex flex-col gap-3 text-left shadow-sm">
        <span className="text-[11px] uppercase font-bold text-gray-500 tracking-wider">
          🚀 Accès immédiat aux applications pour la démonstration :
        </span>

        {links.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3.5 bg-[#fdf6e7] hover:bg-amber-100 border-2 border-[#8b4513]/30 rounded-lg font-bold text-sm text-[#4a2e1b] shadow-xs transition-all group"
          >
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{item.icon}</span>
              <div>
                <div className="font-extrabold text-[#4a2e1b]">{item.title}</div>
                <div className="text-[11px] font-normal text-gray-600">{item.subtitle}</div>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-[#8b4513] group-hover:translate-x-0.5 transition-transform" />
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={onFinish}
        className="px-8 py-3 bg-[#8b4513] hover:bg-[#6e370f] text-white font-bold text-sm rounded-lg shadow-md transition-all cursor-pointer"
      >
        Terminer et Fermer
      </button>
    </div>
  );
}
