import React, { useEffect } from 'react';
import { MessageCircle, Phone, ShoppingBag, X } from 'lucide-react';
import brandLogoImg from '../assets/images/brand-logo.png';
import { BRAND } from '../data/brand';
import type { TranslationStrings } from '../data/translations';
import type { Language, MainCategoryId } from '../types';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onToggleLanguage: () => void;
  t: TranslationStrings['nav'];
  totalUnits: number;
  onOpenBag: () => void;
  onSelectNavTarget: (
    sectionId: string,
    categoryFilter?: Exclude<MainCategoryId, 'all'>
  ) => void;
}

export const MobileNavigation: React.FC<MobileNavigationProps> = ({
  isOpen,
  onClose,
  lang,
  onToggleLanguage,
  t,
  totalUnits,
  onOpenBag,
  onSelectNavTarget,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const links: {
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
    <div
      className="fixed inset-0 z-50 xl:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <div
        className="fixed inset-0 bg-[#30231F]/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />
      <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#FDF8EE] border-l border-[#D4AF37]/40 shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#D4AF37]/25 bg-[#FFFCF5]">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={brandLogoImg}
              alt="Srirangam Home Foods (శ్రీరంగం హోమ్ ఫుడ్స్)"
              className="h-10 w-auto shrink-0 object-contain"
            />
            <div className="min-w-0">
              <p className="truncate font-editorial text-sm font-bold text-[#6E0D15]">
                {BRAND.nameEn}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeMenu}
            className="rounded-lg p-2 text-[#786B60] hover:bg-[#6E0D15]/10 hover:text-[#6E0D15]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
          {/* Language Toggle */}
          <div className="flex items-center justify-between rounded-xl border border-[#D4AF37]/40 bg-[#FFFCF5] px-4 py-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#786B60]">
              Language / భాష
            </span>
            <button
              type="button"
              onClick={onToggleLanguage}
              className="inline-flex items-center rounded-full border border-[#D4AF37]/60 bg-[#FDF8EE] p-0.5 text-xs font-semibold"
            >
              <span
                className={`px-2.5 py-1 rounded-full ${
                  lang === 'en' ? 'bg-[#6E0D15] text-white' : 'text-[#786B60]'
                }`}
              >
                English
              </span>
              <span
                className={`px-2.5 py-1 rounded-full font-telugu ${
                  lang === 'te' ? 'bg-[#6E0D15] text-white' : 'text-[#786B60]'
                }`}
              >
                తెలుగు
              </span>
            </button>
          </div>

          <nav className="space-y-1">
            {links.map((item) => (
              <a
                key={item.id}
                href={`#${item.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectNavTarget(item.target, item.categoryFilter);
                  onClose();
                }}
                className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-[#30231F] hover:bg-[#6E0D15]/8 hover:text-[#6E0D15] transition-colors"
              >
                <span>{item.label}</span>
                <span className="text-[#D4AF37]">›</span>
              </a>
            ))}
          </nav>

          <div className="space-y-3 pt-2 border-t border-[#D4AF37]/25">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBag();
              }}
              className="w-full flex items-center justify-between rounded-xl border border-[#6E0D15]/30 bg-[#FFFCF5] px-4 py-3 text-sm font-semibold text-[#6E0D15]"
            >
              <span className="flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" />
                {t.bagLabel}
              </span>
              <span className="rounded-full bg-[#2E6F40] px-2.5 py-0.5 text-xs font-bold text-white">
                {totalUnits}
              </span>
            </button>

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#2E6F40] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#245832]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.orderWhatsApp}</span>
            </a>

            <a
              href={BRAND.phoneHref}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-[#D4AF37] bg-[#FFFCF5] px-4 py-3 text-sm font-semibold text-[#6E0D15]"
            >
              <Phone className="h-4 w-4" />
              <span>{BRAND.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
