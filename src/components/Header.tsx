import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, ShoppingBag } from 'lucide-react';
import brandLogoImg from '../assets/images/brand-logo.png';
import { BRAND } from '../data/brand';
import type { TranslationStrings } from '../data/translations';
import type { Language, MainCategoryId } from '../types';

interface HeaderProps {
  lang: Language;
  onToggleLanguage: () => void;
  t: TranslationStrings['nav'];
  totalUnits: number;
  onOpenBag: () => void;
  onOpenMobileMenu: () => void;
  onSelectNavTarget: (
    sectionId: string,
    categoryFilter?: Exclude<MainCategoryId, 'all'>
  ) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLanguage,
  t,
  totalUnits,
  onOpenBag,
  onOpenMobileMenu,
  onSelectNavTarget,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
      const sectionIds = [
        'home',
        'categories',
        'catalog',
        'festive',
        'story',
        'contact',
      ];
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: {
    id: string;
    label: string;
    target: string;
    categoryFilter?: Exclude<MainCategoryId, 'all'>;
  }[] = [
    { id: 'home', label: t.home, target: 'home' },
    { id: 'catalog', label: t.products, target: 'catalog' },
    { id: 'story', label: t.story, target: 'story' },
    { id: 'contact', label: t.contact, target: 'contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#FDF8EE]/95 backdrop-blur-md border-[#D4AF37]/35 shadow-[0_6px_24px_rgba(48,35,31,0.08)]'
          : 'bg-[#FDF8EE]/90 backdrop-blur-sm border-[#D4AF37]/20'
      }`}
    >
      {/* Subtle maroon & gold heritage top ribbon */}
      <div className="h-1 w-full bg-gradient-to-r from-[#6E0D15] via-[#D4AF37] to-[#6E0D15]" />

      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-2 sm:gap-3">
          {/* Left: Brand Logo & Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onSelectNavTarget('home');
            }}
            className="flex items-center gap-2 sm:gap-3 group min-w-0 shrink focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15] rounded-lg"
          >
            <img
              src={brandLogoImg}
              alt="Srirangam Home Foods (శ్రీరంగం హోమ్ ఫుడ్స్)"
              className="h-10 sm:h-12 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <div className="hidden sm:block leading-tight min-w-0">
              <span className="block truncate font-editorial text-sm md:text-base font-bold tracking-tight text-[#6E0D15]">
                {BRAND.nameEn}
              </span>
              <span className="block truncate text-[11px] font-medium text-[#786B60]">
                {BRAND.shortLocationEn}
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <a
                  key={item.id}
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectNavTarget(item.target, item.categoryFilter);
                  }}
                  className={`relative px-2.5 py-2 text-[13px] font-medium rounded-lg transition-colors duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15] ${
                    isActive
                      ? 'text-[#6E0D15] bg-[#6E0D15]/8 font-semibold'
                      : 'text-[#30231F] hover:text-[#6E0D15] hover:bg-[#D4AF37]/12'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-[#D4AF37]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Language Switcher, Order Bag, WhatsApp Button, Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={onToggleLanguage}
              aria-label={
                lang === 'en'
                  ? 'Switch interface to Telugu'
                  : 'Switch interface to English'
              }
              className="inline-flex items-center rounded-full border border-[#D4AF37]/60 bg-[#FFFCF5] p-0.5 text-[11px] sm:text-xs font-semibold shadow-xs transition hover:border-[#6E0D15]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15]"
            >
              <span
                className={`px-2 sm:px-2.5 py-1 rounded-full transition-colors ${
                  lang === 'en'
                    ? 'bg-[#6E0D15] text-[#FDF8EE]'
                    : 'text-[#786B60] hover:text-[#30231F]'
                }`}
              >
                EN
              </span>
              <span
                className={`px-2 sm:px-2.5 py-1 rounded-full font-telugu transition-colors ${
                  lang === 'te'
                    ? 'bg-[#6E0D15] text-[#FDF8EE]'
                    : 'text-[#786B60] hover:text-[#30231F]'
                }`}
              >
                తెలుగు
              </span>
            </button>

            {/* Shopping Bag Button */}
            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`${t.bagLabel} (${totalUnits})`}
              className="relative inline-flex items-center gap-1.5 rounded-full border border-[#6E0D15]/25 bg-[#FFFCF5] px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#6E0D15] shadow-xs transition hover:border-[#6E0D15] hover:bg-[#6E0D15]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15]"
            >
              <ShoppingBag
                key={totalUnits}
                className={`h-4 w-4 ${
                  totalUnits > 0 ? 'animate-bag-pop text-[#2E6F40]' : ''
                }`}
              />
              <span className="hidden md:inline whitespace-nowrap">
                {t.bagLabel}
              </span>
              <span
                className={`inline-flex min-w-[1.25rem] h-[1.25rem] items-center justify-center rounded-full px-1 text-[11px] font-bold transition-colors ${
                  totalUnits > 0
                    ? 'bg-[#2E6F40] text-white'
                    : 'bg-[#D4AF37]/25 text-[#30231F]'
                }`}
              >
                {totalUnits}
              </span>
            </button>

            {/* WhatsApp Order CTA (Tablet & Desktop) */}
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#2E6F40] px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:bg-[#245832] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6F40] focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span className="whitespace-nowrap hidden lg:inline">
                {t.orderWhatsApp}
              </span>
              <span className="whitespace-nowrap lg:hidden">WhatsApp</span>
            </a>

            {/* Mobile/Tablet Menu Button (up to xl) */}
            <button
              type="button"
              onClick={onOpenMobileMenu}
              aria-label={t.openMenu}
              className="inline-flex xl:hidden items-center justify-center rounded-lg border border-[#D4AF37]/50 bg-[#FFFCF5] p-2 text-[#6E0D15] transition hover:bg-[#6E0D15]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
