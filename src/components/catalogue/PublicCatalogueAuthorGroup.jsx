import React from 'react';
import { ChevronDown, ChevronUp, Users } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import PublicCatalogueCard from './PublicCatalogueCard';

export default function PublicCatalogueAuthorGroup({
  group,
  isExpanded,
  onToggle,
  onReadLutherie,
}) {
  const { t } = useLanguage();
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-[#e6d5c3] overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between bg-amber-50/50 hover:bg-amber-50 transition-colors text-left cursor-pointer"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-[#8b4513] to-[#b05819] text-white rounded-full flex items-center justify-center font-black text-xl shadow-inner">
            {group.authorName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="text-xl font-bold text-[#4a2e1b]">{group.authorName}</h3>
            <p className="text-sm text-[#8b4513] font-medium flex items-center gap-1.5 mt-0.5">
              <Users className="w-4 h-4" />
              {group.items.length}{' '}
              {group.items.length > 1 ? t('publicCatalogue.countPlural') : t('publicCatalogue.countSingular')}
            </p>
          </div>
        </div>
        <div className="text-[#8b4513] bg-amber-100/50 p-2 rounded-full">
          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>
      {isExpanded && (
        <div className="p-6 border-t border-[#e6d5c3] bg-gray-50/50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {group.items.map((item) => (
            <PublicCatalogueCard
              key={`${item.itemType}-${item.id}`}
              item={item}
              onReadLutherie={onReadLutherie}
            />
          ))}
        </div>
      )}
    </div>
  );
}
