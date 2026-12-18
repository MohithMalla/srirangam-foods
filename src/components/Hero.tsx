import React from 'react';
import { ArrowDownRight, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import heroBannerImg from '../assets/images/hero-banner.jpg';
import { BRAND } from '../data/brand';
import type { TranslationStrings } from '../data/translations';
import type { Language } from '../types';
import { DeepamIcon, MarigoldRosette } from './HeritageMotifs';

interface HeroProps {
  lang: Language;
  t: TranslationStrings['hero'];
  onExploreMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, t, onExploreMenu }) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FDF8EE] heritage-pattern pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle warm radial glow behind hero visual */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[#D4AF37]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-[#2E6F40]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/55 bg-[#FFFCF5] px-3.5 py-1.5 shadow-xs">
              <MarigoldRosette className="h-4 w-4 shrink-0" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-[#6E0D15]">
                {t.eyebrow}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-[#30231F] leading-[1.12]">
                {t.headingMain}
              </h1>
              <p className="font-telugu-serif text-xl sm:text-2xl font-semibold text-[#6E0D15] leading-relaxed">
                {t.headingSubTe}
              </p>
            </div>

            <p className="max-w-xl text-base text-[#786B60] leading-relaxed">
              {t.description}
            </p>

            {/* Primary Tagline & Location Pill Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#D4AF37]/45 bg-[#FFFCF5] px-4 py-2 text-sm">
                <DeepamIcon className="h-5 w-5 shrink-0" />
                <div>
                  <span className="font-telugu font-semibold text-[#6E0D15]">
                    {BRAND.taglineTe}
                  </span>
                  <span className="hidden sm:inline text-[#786B60] mx-2">•</span>
                  <span className="hidden sm:inline text-xs font-medium text-[#786B60]">
                    {BRAND.taglineEn}
                  </span>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#2E6F40]/10 border border-[#2E6F40]/25 px-3.5 py-2 text-sm font-medium text-[#2E6F40]">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>
                  {lang === 'te' ? BRAND.shortLocationTe : BRAND.shortLocationEn}
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={onExploreMenu}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6E0D15] px-6 py-3.5 text-base font-semibold text-[#FDF8EE] shadow-md transition duration-200 hover:bg-[#8B151B] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15] focus-visible:ring-offset-2"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowDownRight className="h-5 w-5" />
              </button>

              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#2E6F40] bg-[#FFFCF5] px-6 py-3.5 text-base font-semibold text-[#2E6F40] shadow-xs transition duration-200 hover:bg-[#2E6F40] hover:text-white hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6F40] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-5 w-5" />
                <span>{t.ctaSecondary}</span>
              </a>
            </div>
          </div>

          {/* Right Visual Composition (Official Heritage Hero Banner) */}
          <div className="lg:col-span-7">
            <div className="relative mx-auto max-w-3xl">
              {/* Outer antique gold decorative offset border */}
              <div
                className="absolute -inset-2 sm:-inset-3 rounded-[1.75rem] border border-[#D4AF37]/50 bg-gradient-to-br from-[#D4AF37]/15 via-transparent to-[#6E0D15]/10"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/75 bg-[#FFFCF5] shadow-[0_24px_60px_rgba(110,13,21,0.14)]">
                <div className="w-full overflow-hidden bg-[#FDF8EE]">
                  <img
                    src={heroBannerImg}
                    alt="Srirangam Home Foods (శ్రీరంగం హోమ్ ఫుడ్స్) heritage banner showcasing Ariselu, Jantikalu, Chekkinalu, Laddulu, Pootharekulu, Bobbatlu, Kakinada Kaja, Sunnundalu, Dry Fruits, and Proprietor S. Dhanraj Gupta"
                    className="w-full h-auto block object-contain transition-transform duration-700 hover:scale-[1.015]"
                  />
                </div>

                {/* Caption & Cultural Statement Bar */}
                <div className="border-t border-[#D4AF37]/30 bg-[#FFFCF5] px-4 py-3.5 sm:px-6 space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#6E0D15]">
                      <Sparkles className="h-4 w-4 text-[#D4AF37] shrink-0" />
                      <span>{t.proprietorHighlight}</span>
                    </div>
                    <span className="text-xs font-medium text-[#786B60]">
                      {t.badgeNote}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 pt-1 border-t border-[#D4AF37]/20 text-xs text-[#6E0D15]">
                    <span className="h-2 w-2 rounded-full bg-[#D4AF37] shrink-0" />
                    <span className="font-telugu font-semibold">
                      {BRAND.statementTe}
                    </span>
                    <span className="hidden sm:inline text-[#786B60]">
                      — {BRAND.statementEn}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
