import React from 'react';
import { CalendarHeart, Sparkles } from 'lucide-react';
import festivePlatterImg from '../assets/images/festive-platter.jpg';
import type { TranslationStrings } from '../data/translations';
import { GopuramDivider, MarigoldRosette } from './HeritageMotifs';

interface FestiveSectionProps {
  t: TranslationStrings['festive'];
  onEnquireBulk: () => void;
}

export const FestiveSection: React.FC<FestiveSectionProps> = ({
  t,
  onEnquireBulk,
}) => {
  return (
    <section
      id="festive"
      className="relative overflow-hidden bg-[#6E0D15] text-[#FDF8EE] py-16 sm:py-22 scroll-mt-20"
    >
      {/* Subtle gold radial accents */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#D4AF37]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#8B151B]/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Image */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-3xl border border-[#D4AF37]/60 bg-[#30231F]/40 p-2 sm:p-3 shadow-2xl">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl">
                <img
                  src={festivePlatterImg}
                  alt="Festive Telugu sweets platter on a brass tray with banana leaf, glowing deepams, and marigold garlands"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-[#FDF8EE]/85">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MarigoldRosette className="h-4 w-4" />
                  <span>Sankranti • Diwali • Shubharambham</span>
                </span>
                <span className="font-telugu text-[#D4AF37]">శుభకార్యాల ప్రత్యేకత</span>
              </div>
            </div>
          </div>

          {/* Copy & Occasions */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/55 bg-[#8B151B]/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#D4AF37]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.eyebrow}</span>
            </div>

            <div className="space-y-2.5">
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-tight text-[#FDF8EE]">
                {t.title}
              </h2>
              <p className="font-telugu-serif text-lg sm:text-xl font-semibold text-[#D4AF37]">
                {t.subtitleTe}
              </p>
            </div>

            <GopuramDivider className="!justify-start" />

            <p className="text-base text-[#FDF8EE]/85 leading-relaxed">
              {t.description}
            </p>

            {/* Occasions Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {t.occasions.map((occasion) => (
                <div
                  key={occasion}
                  className="flex items-center gap-2.5 rounded-xl border border-[#D4AF37]/30 bg-[#8B151B]/45 px-3.5 py-2.5 text-sm font-medium text-[#FDF8EE]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#D4AF37] shrink-0" />
                  <span>{occasion}</span>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onEnquireBulk}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#D4AF37] px-7 py-3.5 text-base font-bold text-[#30231F] shadow-lg transition hover:bg-[#C59B27] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:ring-offset-[#6E0D15]"
              >
                <CalendarHeart className="h-5 w-5" />
                <span>{t.cta}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
