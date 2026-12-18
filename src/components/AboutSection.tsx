import React from 'react';
import { Quote } from 'lucide-react';
import heroFeastImg from '../assets/images/hero-feast.jpg';
import heritageIngredientsImg from '../assets/images/heritage-ingredients.jpg';
import proprietorPortraitImg from '../assets/images/proprietor-dhanraj-gupta.jpg';
import { BRAND } from '../data/brand';
import type { TranslationStrings } from '../data/translations';
import { DeepamIcon, GopuramDivider } from './HeritageMotifs';

interface AboutSectionProps {
  t: TranslationStrings['about'];
}

export const AboutSection: React.FC<AboutSectionProps> = ({ t }) => {
  return (
    <section
      id="story"
      className="py-16 sm:py-22 bg-[#FDF8EE] heritage-pattern scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Story & Philosophy */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B151B]">
              {t.eyebrow}
            </p>
            <div className="space-y-2">
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#30231F]">
                {t.title}
              </h2>
              <p className="font-telugu-serif text-lg sm:text-xl font-semibold text-[#6E0D15]">
                {t.subtitleTe}
              </p>
            </div>

            <GopuramDivider className="!justify-start" />

            <div className="space-y-4 text-base text-[#30231F]/90 leading-relaxed">
              <p>{t.intro1}</p>
              <p className="text-[#786B60]">{t.intro2}</p>
            </div>

            {/* Brand Philosophy Quote Card */}
            <blockquote className="rounded-2xl border border-[#D4AF37]/50 bg-[#FFFCF5] p-5 sm:p-6 shadow-xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6E0D15]">
                <Quote className="h-4 w-4 text-[#D4AF37]" />
                <span>{t.philosophyLabel}</span>
              </div>
              <p className="mt-2.5 font-editorial italic text-base sm:text-lg text-[#30231F] leading-relaxed">
                “{t.philosophyQuote}”
              </p>
              <footer className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#6E0D15]">
                <DeepamIcon className="h-5 w-5 shrink-0" />
                <span>
                  {BRAND.proprietor} — {t.proprietorRole}
                </span>
              </footer>
            </blockquote>
          </div>

          {/* Right: Traditional Ingredients Visual + Official Proprietor Portrait */}
          <div className="lg:col-span-6 space-y-6">
            {/* Traditional preparation / ingredients photo */}
            <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/55 bg-[#FFFCF5] p-2.5 shadow-[0_14px_40px_rgba(48,35,31,0.08)]">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <img
                  src={heritageIngredientsImg}
                  alt="Traditional Telugu sweet preparation ingredients including jaggery, sesame seeds, cardamom, cashews, pure ghee, and banana leaf"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="px-3 pt-2.5 pb-1 text-xs font-medium text-[#786B60] text-center">
                {t.kitchenCaption}
              </p>
            </div>

            {/* Official Proprietor Card */}
            <div className="rounded-2xl border border-[#D4AF37]/65 bg-[#FFFCF5] p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5 shadow-sm">
              <div className="h-28 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-[#FDF8EE] shadow-sm">
                <img
                  src={proprietorPortraitImg}
                  alt="Proprietor S. Dhanraj Gupta — Srirangam Home Foods"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="text-center sm:text-left">
                <span className="inline-block rounded-full bg-[#6E0D15]/10 border border-[#D4AF37]/50 px-2.5 py-0.5 text-[11px] font-semibold text-[#6E0D15]">
                  {t.portraitPlaceholderLabel}
                </span>
                <h3 className="mt-1.5 font-editorial text-xl font-bold text-[#30231F]">
                  {BRAND.proprietor}
                </h3>
                <p className="text-sm font-medium text-[#6E0D15]">
                  {t.proprietorRole}
                </p>
                <p className="mt-1.5 text-xs text-[#786B60] leading-relaxed">
                  {t.portraitPlaceholderNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Traditional Telugu Feast Showcase */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-[#D4AF37]/60 bg-[#FFFCF5] p-2 sm:p-3 shadow-sm">
          <div className="aspect-[21/9] w-full overflow-hidden rounded-2xl">
            <img
              src={heroFeastImg}
              alt="Traditional Telugu sweets and pindi vantalu served on a banana leaf and hammered brass thali with marigold flowers and brass deepam"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
