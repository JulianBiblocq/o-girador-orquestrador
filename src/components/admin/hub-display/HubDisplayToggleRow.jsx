import React from 'react';

/**
 * Ligne d'interrupteur réutilisable pour un paramètre d'affichage de la vitrine Hub.
 */
export default function HubDisplayToggleRow({ item, isEnabled, onToggle, t }) {
  const IconComponent = item.icon;
  const title = t(item.titleKey);

  return (
    <div
      className={`p-5 rounded-2xl border-2 transition-all duration-200 bg-white ${
        isEnabled
          ? 'border-[#8b4513] shadow-md'
          : 'border-gray-200 hover:border-[#8b4513]/40'
      }`}
    >
      <div className="flex items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div
            className={`p-3 rounded-xl shrink-0 mt-0.5 sm:mt-0 ${
              isEnabled
                ? 'bg-[#8b4513] text-[#fdf6e7]'
                : 'bg-gray-100 text-gray-400'
            }`}
          >
            <IconComponent className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-extrabold text-base text-[#4a2e1b] font-cordel">
                {title}
              </h3>
              <span className="text-[11px] font-mono bg-gray-100 text-gray-600 px-2 py-0.5 rounded border border-gray-200">
                {item.componentName}
              </span>
              <span
                className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                  isEnabled
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-amber-100 text-amber-800 border border-amber-300'
                }`}
              >
                {isEnabled
                  ? t('admin.hubDisplay.statusEnabled')
                  : t('admin.hubDisplay.statusHidden')}
              </span>
            </div>
            <p className="text-xs text-gray-600 mt-1 leading-relaxed max-w-2xl">
              {t(item.descriptionKey)}
            </p>
          </div>
        </div>

        <div className="shrink-0 flex items-center pt-1 sm:pt-0">
          <label
            htmlFor={`toggle-${item.id}`}
            className="relative inline-flex items-center cursor-pointer select-none"
          >
            <input
              id={`toggle-${item.id}`}
              type="checkbox"
              checked={isEnabled}
              onChange={() => onToggle(item.id)}
              className="sr-only peer"
              aria-label={title}
            />
            <div className="w-14 h-8 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all after:shadow-sm peer-checked:bg-[#8b4513] hover:after:scale-105" />
          </label>
        </div>
      </div>
    </div>
  );
}
