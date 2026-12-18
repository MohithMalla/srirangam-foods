import React from 'react';
import type { TranslationStrings } from '../data/translations';
import type { FeaturedCategory, Language } from '../types';
import { CategoryCard } from './CategoryCard';
import { GopuramDivider } from './HeritageMotifs';

interface FeaturedCategoriesProps {
  lang: Language;
  t: TranslationStrings['categoriesSection'];
  categories: FeaturedCategory[];
  onSelectCategory: (category: FeaturedCategory) => void;
}

export const FeaturedCategories: React.FC<FeaturedCategoriesProps> = ({
  lang,
  t,
  categories,
  onSelectCategory,
}) => {
  return (
    <section
      id="categories"
      className="py-16 sm:py-20 bg-[#FDF8EE] scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B151B]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#30231F]">
            {t.title}
          </h2>
          <GopuramDivider className="my-4" />
          <p className="text-sm sm:text-base text-[#786B60] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              lang={lang}
              exploreLabel={t.exploreCta}
              onSelect={onSelectCategory}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
