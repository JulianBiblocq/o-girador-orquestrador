import React, { useState, useEffect } from 'react';
import { User } from 'lucide-react';
import { resolveUserAvatarUrl, resolveUserInitials } from '../../utils/userAvatarResolver';

const SIZE_CLASSES = {
  sm: { box: 'w-6 h-6 text-[10px]', icon: 'w-3.5 h-3.5' },
  md: { box: 'w-8 h-8 text-xs', icon: 'w-4 h-4' },
  lg: { box: 'w-10 h-10 text-sm', icon: 'w-5 h-5' },
};

/**
 * Miniature circulaire style Cordel affichant la photo de profil SSOT (Organizador).
 * Protège contre les blocages referrer et bascule proprement sur initiales ou icône.
 */
export default function UserAvatar({
  userData = null,
  currentUser = null,
  size = 'sm',
  className = '',
  fallbackIconClassName = '',
}) {
  const avatarUrl = resolveUserAvatarUrl(userData, currentUser);
  const initials = resolveUserInitials(userData, currentUser);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [avatarUrl]);

  const sizeConfig = SIZE_CLASSES[size] || SIZE_CLASSES.sm;
  const altLabel = (
    userData?.displayName ||
    [userData?.prenom, userData?.nom].filter(Boolean).join(' ') ||
    currentUser?.displayName ||
    'Profil utilisateur'
  );

  if (avatarUrl && !imgError) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-full border border-[#8b4513] overflow-hidden shrink-0 bg-[#f4e8cf] ${sizeConfig.box} ${className}`}
      >
        <img
          src={avatarUrl}
          alt={altLabel}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center rounded-full border border-[#8b4513] shrink-0 bg-[#f4e8cf] text-[#4a2e1b] font-extrabold font-cordel select-none ${sizeConfig.box} ${className}`}
    >
      {initials ? (
        <span>{initials}</span>
      ) : (
        <User className={`${sizeConfig.icon} text-[#8b4513] ${fallbackIconClassName}`} />
      )}
    </span>
  );
}
