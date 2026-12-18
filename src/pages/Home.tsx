import React, { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { FeaturedCategories } from '../components/FeaturedCategories';
import { FestiveSection } from '../components/FestiveSection';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { MobileNavigation } from '../components/MobileNavigation';
import { OrderBag } from '../components/OrderBag';
import { ProductCatalog } from '../components/ProductCatalog';
import { QualitySection } from '../components/QualitySection';
import { TrustStrip } from '../components/TrustStrip';
import { FEATURED_CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { useCart } from '../hooks/useCart';
import { useLanguage } from '../hooks/useLanguage';
import type { FeaturedCategory, MainCategoryId, Product } from '../types';

export const Home: React.FC = () => {
  const { lang, toggleLanguage } = useLanguage();
  const t = TRANSLATIONS[lang];
  const {
    items,
    totalUnits,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<MainCategoryId>('all');
  const [subFilter, setSubFilter] = useState<'all' | 'drinks' | 'dry-fruits'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleNavTarget = useCallback(
    (
      sectionId: string,
      categoryFilter?: Exclude<MainCategoryId, 'all'>
    ) => {
      if (categoryFilter) {
        setActiveCategory(categoryFilter);
        setSubFilter('all');
      } else if (sectionId === 'catalog') {
        setActiveCategory('all');
        setSubFilter('all');
      }
      scrollToSection(sectionId);
    },
    [scrollToSection]
  );

  const handleSelectFeaturedCategory = useCallback(
    (category: FeaturedCategory) => {
      setActiveCategory(category.mainCategory);
      setSubFilter('all');
      setSearchQuery('');
      scrollToSection('catalog');
    },
    [scrollToSection]
  );

  const handleAddToBag = useCallback(
    (product: Product, pack: string, quantity: number) => {
      addItem(product, pack, quantity);
      const displayName = lang === 'te' ? product.nameTe : product.nameEn;
      setToastMessage(
        lang === 'te'
          ? `${displayName} (${pack} × ${quantity}) ఆర్డర్ బ్యాగ్‌లో చేర్చబడింది`
          : `Added ${displayName} (${pack} × ${quantity}) to Order Bag`
      );
    },
    [addItem, lang]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF8EE] text-[#30231F] overflow-x-clip">
      <a
        href="#catalog"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-[#6E0D15] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to product catalog
      </a>

      <Header
        lang={lang}
        onToggleLanguage={toggleLanguage}
        t={t.nav}
        totalUnits={totalUnits}
        onOpenBag={() => setIsBagOpen(true)}
        onOpenMobileMenu={() => setIsMobileNavOpen(true)}
        onSelectNavTarget={handleNavTarget}
      />

      <main className="flex-1">
        <Hero
          lang={lang}
          t={t.hero}
          onExploreMenu={() => scrollToSection('catalog')}
        />

        <TrustStrip t={t.trustStrip} />

        <FeaturedCategories
          lang={lang}
          t={t.categoriesSection}
          categories={FEATURED_CATEGORIES}
          onSelectCategory={handleSelectFeaturedCategory}
        />

        <ProductCatalog
          lang={lang}
          t={t.catalog}
          products={PRODUCTS}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          subFilter={subFilter}
          onChangeSubFilter={setSubFilter}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          onAddToBag={handleAddToBag}
        />

        <FestiveSection
          t={t.festive}
          onEnquireBulk={() => scrollToSection('bulk-enquiry')}
        />

        <AboutSection t={t.about} />

        <QualitySection t={t.quality} />

        <ContactSection
          lang={lang}
          tVisit={t.visit}
          tBulk={t.bulkEnquiry}
        />
      </main>

      <Footer
        lang={lang}
        tNav={t.nav}
        tFooter={t.footer}
        onNavigate={scrollToSection}
      />

      {/* Mobile Navigation Drawer */}
      <MobileNavigation
        isOpen={isMobileNavOpen}
        onClose={() => setIsMobileNavOpen(false)}
        lang={lang}
        onToggleLanguage={toggleLanguage}
        t={t.nav}
        totalUnits={totalUnits}
        onOpenBag={() => setIsBagOpen(true)}
        onSelectNavTarget={handleNavTarget}
      />

      {/* Order Bag Drawer */}
      <OrderBag
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        lang={lang}
        t={t.orderBag}
        items={items}
        totalUnits={totalUnits}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearBag={clearCart}
        onBrowseProducts={() => scrollToSection('catalog')}
      />

      {/* Toast Confirmation */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 z-40 flex items-center gap-3 rounded-2xl border border-[#D4AF37]/70 bg-[#30231F] px-4 py-3 text-xs sm:text-sm font-medium text-[#FDF8EE] shadow-xl max-w-[92vw]"
        >
          <CheckCircle2 className="h-4 w-4 text-[#D4AF37] shrink-0" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsBagOpen(true)}
            className="ml-1 shrink-0 rounded-full bg-[#D4AF37] px-2.5 py-1 text-xs font-bold text-[#30231F] hover:bg-[#C59B27]"
          >
            {t.nav.bagLabel} ({totalUnits})
          </button>
        </div>
      )}

      {/* Mobile Floating Bag Pill when items are in bag */}
      {totalUnits > 0 && !isBagOpen && (
        <div className="fixed bottom-4 inset-x-4 z-30 sm:hidden">
          <button
            type="button"
            onClick={() => setIsBagOpen(true)}
            className="w-full flex items-center justify-between rounded-full border border-[#D4AF37] bg-[#6E0D15] px-5 py-3.5 text-sm font-semibold text-[#FDF8EE] shadow-xl"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-[#D4AF37]" />
              <span>{t.nav.bagLabel}</span>
            </span>
            <span className="rounded-full bg-[#D4AF37] px-3 py-0.5 text-xs font-bold text-[#30231F]">
              {t.orderBag.itemsCount(totalUnits)}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};
