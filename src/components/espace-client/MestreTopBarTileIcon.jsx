import React, { useState, useEffect } from 'react';
import UserAvatar from '../ui/UserAvatar';

const NEUTRAL_BADGE = '/assets/badge-girador-neutre.png';
const ORGANIZADOR_FALLBACK = '/logos/organizador.png';
const MOSTRADOR_FALLBACK = '/logos/mostrador.png';

/**
 * Rendu de l'icône d'une tuile de la barre MestreTopBar avec gestion stricte
 * des logos combinés / bruts et repli automatique en cas d'erreur de chargement.
 */
export default function MestreTopBarTileIcon({
  app,
  combinedLogoUrl,
  rawAssocLogoUrl,
  currentUser,
  userData,
}) {
  const [combinedError, setCombinedError] = useState(false);
  const [rawAssocError, setRawAssocError] = useState(false);
  const [mostradorError, setMostradorError] = useState(false);

  useEffect(() => {
    setCombinedError(false);
  }, [combinedLogoUrl]);

  useEffect(() => {
    setRawAssocError(false);
    setMostradorError(false);
  }, [rawAssocLogoUrl]);

  const hoverScale = app.isOwned ? 'group-hover:scale-110' : '';

  if (app.isAvatar) {
    return (
      <UserAvatar
        userData={userData}
        currentUser={currentUser}
        size="lg"
        className={`border-2 border-amber-300 shadow-md transition-transform ${hoverScale}`}
      />
    );
  }

  if (app.id === 'manager' || app.id === 'organizador') {
    if (combinedLogoUrl && !combinedError) {
      return (
        <img
          src={combinedLogoUrl}
          alt={app.label}
          referrerPolicy="no-referrer"
          onError={() => setCombinedError(true)}
          className={`w-10 h-10 rounded-full object-cover border border-amber-900/40 drop-shadow-md transition-transform ${hoverScale}`}
        />
      );
    }

    if (rawAssocLogoUrl && !rawAssocError) {
      return (
        <div
          className={`relative w-10 h-10 rounded-full overflow-hidden flex items-center justify-center border border-amber-900/40 drop-shadow-md transition-transform ${hoverScale}`}
        >
          <img
            src={NEUTRAL_BADGE}
            alt="O Girador"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          />
          <img
            src={rawAssocLogoUrl}
            alt={app.label}
            referrerPolicy="no-referrer"
            onError={() => setRawAssocError(true)}
            className="relative z-10 w-[26px] h-[22px] object-contain -mt-1 drop-shadow-xs"
          />
        </div>
      );
    }

    return (
      <img
        src={ORGANIZADOR_FALLBACK}
        alt={app.label}
        className={`w-10 h-10 rounded-full object-cover drop-shadow-md transition-transform ${hoverScale}`}
      />
    );
  }

  if (app.id === 'vitrine') {
    const mostradorSrc = !mostradorError && rawAssocLogoUrl ? rawAssocLogoUrl : MOSTRADOR_FALLBACK;
    return (
      <img
        src={mostradorSrc}
        alt={app.label}
        referrerPolicy="no-referrer"
        onError={() => setMostradorError(true)}
        className={`w-10 h-10 rounded-full object-cover drop-shadow-md transition-transform bg-white/90 ${hoverScale}`}
      />
    );
  }

  if (app.isIcon) {
    return app.iconComponent;
  }

  return (
    <img
      src={app.iconUrl}
      alt={app.label}
      className={`w-10 h-10 drop-shadow-md transition-transform ${hoverScale} ${
        ['dashboard', 'terreiro', 'cantador'].includes(app.id)
          ? 'rounded-full object-cover'
          : 'object-contain'
      }`}
      onError={(e) => {
        e.currentTarget.style.display = 'none';
      }}
    />
  );
}
