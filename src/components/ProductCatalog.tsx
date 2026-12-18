import React, { useMemo } from 'react';
import { Search, X } from 'lucide-react';
import type { TranslationStrings } from '../data/translations';
import type { Language, MainCategoryId, Product } from '../types';
import { GopuramDivider } from './HeritageMotifs';
import { ProductCard } from './ProductCard';

interface ProductCatalogProps {
  lang: Language;
  t: TranslationStrings['catalog'];
  products: Product[];
  activeCategory: MainCategoryId;
  onChangeCategory: (category: MainCategoryId) => void;
  subFilter: 'all' | 'drinks' | 'dry-fruits';
  onChangeSubFilter: (sub: 'all' | 'drinks' | 'dry-fruits') => void;
  searchQuery: string;
  onChangeSearch: (query: string) => void;
  onAddToBag: (product: Product, pack: string, quantity: number) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  lang,
  t,
  products,
  activeCategory,
  onChangeCategory,
  subFilter,
  onChangeSubFilter,
  searchQuery,
  onChangeSearch,
  onAddToBag,
}) => {
  const categoryCounts = useMemo(() => {
    const counts: Record<MainCategoryId, number> = {
      all: products.length,
      'traditional-sweets': 0,
      'regional-sweets': 0,
      'hot-items': 0,
      'evening-snacks': 0,
      'other-specials': 0,
      'drinks-dry-fruits': 0,
    };
    for (const product of products) {
      counts[product.category] += 1;
    }
    return counts;
  }, [products]);

  const tabs: { id: MainCategoryId; label: string }[] = [
    { id: 'all', label: t.tabs.all },
    { id: 'traditional-sweets', label: t.tabs.traditionalSweets },
    { id: 'regional-sweets', label: t.tabs.regionalSweets },
    { id: 'hot-items', label: t.tabs.hotItems },
    { id: 'evening-snacks', label: t.tabs.eveningSnacks },
    { id: 'other-specials', label: t.tabs.otherSpecials },
    { id: 'drinks-dry-fruits', label: t.tabs.drinksDryFruits },
  ];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const normalizedNumQuery = q.startsWith('#') ? q.slice(1) : q;
    return products.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (
        activeCategory === 'drinks-dry-fruits' &&
        subFilter !== 'all' &&
        product.subCategory !== subFilter
      ) {
        return false;
      }
      if (!q) return true;
      return (
        product.nameEn.toLowerCase().includes(q) ||
        product.nameTe.toLowerCase().includes(q) ||
        product.descriptionEn.toLowerCase().includes(q) ||
        product.descriptionTe.toLowerCase().includes(q) ||
        (product.catalogNumber
          ? product.catalogNumber.toLowerCase().includes(normalizedNumQuery)
          : false)
      );
    });
  }, [products, activeCategory, subFilter, searchQuery]);

  const handleReset = () => {
    onChangeCategory('all');
    onChangeSubFilter('all');
    onChangeSearch('');
  };

  return (
    <section
      id="catalog"
      className="py-16 sm:py-22 bg-[#FFFCF5] border-y border-[#D4AF37]/30 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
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

        {/* Search + Filter Controls */}
        <div className="mt-10 space-y-5">
          {/* Search Bar */}
          <div className="mx-auto max-w-xl relative">
            <label htmlFor="catalog-search" className="sr-only">
              {t.searchPlaceholder}
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#786B60]"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-full border border-[#D4AF37]/55 bg-[#FDF8EE] py-3.5 pl-12 pr-11 text-sm sm:text-base text-[#30231F] placeholder:text-[#786B60]/75 shadow-xs focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onChangeSearch('')}
                aria-label={t.clearSearch}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#786B60] hover:bg-[#6E0D15]/10 hover:text-[#6E0D15]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Filter Tabs */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
            role="tablist"
            aria-label="Product categories"
          >
            {tabs.map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    onChangeCategory(tab.id);
                    onChangeSubFilter('all');
                  }}
                  className={`rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold transition border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15] ${
                    active
                      ? 'bg-[#6E0D15] text-[#FDF8EE] border-[#6E0D15] shadow-sm'
                      : 'bg-[#FDF8EE] text-[#30231F] border-[#D4AF37]/45 hover:border-[#6E0D15]/50 hover:text-[#6E0D15]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`ml-1.5 text-[11px] font-bold ${
                      active ? 'text-[#D4AF37]' : 'text-[#786B60]'
                    }`}
                  >
                    ({categoryCounts[tab.id]})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Optional Sub-Filter when viewing Drinks & Dry Fruits */}
          {activeCategory === 'drinks-dry-fruits' && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              {(
                [
                  { id: 'all', label: t.subFilters.all },
                  { id: 'drinks', label: t.subFilters.drinks },
                  { id: 'dry-fruits', label: t.subFilters.dryFruits },
                ] as const
              ).map((sub) => {
                const isSelected = subFilter === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => onChangeSubFilter(sub.id)}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition border ${
                      isSelected
                        ? 'bg-[#2E6F40] text-white border-[#2E6F40]'
                        : 'bg-[#FFFCF5] text-[#786B60] border-[#D4AF37]/40 hover:text-[#30231F]'
                    }`}
                  >
                    {sub.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Item Count */}
          <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-3 text-xs sm:text-sm text-[#786B60]">
            <span className="font-medium">
              {t.showingCount(filteredProducts.length)}
            </span>
            {(activeCategory !== 'all' || searchQuery) && (
              <button
                type="button"
                onClick={handleReset}
                className="font-semibold text-[#6E0D15] hover:underline"
              >
                {t.resetFilters}
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                lang={lang}
                t={t}
                onAddToBag={onAddToBag}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-[#D4AF37]/40 bg-[#FDF8EE] px-6 py-14 text-center">
            <p className="font-editorial text-xl font-bold text-[#30231F]">
              {t.emptyTitle}
            </p>
            <p className="mt-2 text-sm text-[#786B60]">{t.emptySubtitle}</p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 inline-flex items-center rounded-full bg-[#6E0D15] px-6 py-2.5 text-sm font-semibold text-[#FDF8EE] hover:bg-[#8B151B]"
            >
              {t.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
