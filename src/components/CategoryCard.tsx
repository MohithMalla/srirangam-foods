import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { FeaturedCategory, Language } from '../types';

interface CategoryCardProps {
  category: FeaturedCategory;
  lang: Language;
  exploreLabel: string;
  onSelect: (category: FeaturedCategory) => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  lang,
  exploreLabel,
  onSelect,
}) => {
  const primaryTitle = lang === 'te' ? category.titleTe : category.titleEn;
  const secondaryTitle = lang === 'te' ? category.titleEn : category.titleTe;
  const description = lang === 'te' ? category.descriptionTe : category.descriptionEn;
  const badgeText = lang === 'te' ? category.itemCountLabelTe : category.itemCountLabelEn;

  return (
    <button
      type="button"
      onClick={() => onSelect(category)}
      className="group text-left flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#FFFCF5] shadow-[0_8px_24px_rgba(48,35,31,0.06)] transition duration-300 hover:-translate-y-1 hover:border-[#6E0D15]/45 hover:shadow-[0_16px_36px_rgba(110,13,21,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FDF8EE]">
        <img
          src={category.image}
          alt={`${category.titleEn} (${category.titleTe})`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#30231F]/45 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute top-3 left-3 rounded-full bg-[#FDF8EE]/95 border border-[#D4AF37]/60 px-3 py-1 text-[11px] font-semibold text-[#6E0D15] shadow-xs">
          {badgeText}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-editorial text-lg sm:text-xl font-bold text-[#30231F] group-hover:text-[#6E0D15] transition-colors">
            {primaryTitle}
          </h3>
          <p className="mt-0.5 font-telugu text-sm font-semibold text-[#8B151B]">
            {secondaryTitle}
          </p>
          <p className="mt-2.5 text-sm text-[#786B60] leading-relaxed">
            {description}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#D4AF37]/25 flex items-center justify-between text-sm font-semibold text-[#6E0D15]">
          <span>{exploreLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </button>
  );
};
