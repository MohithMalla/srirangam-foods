import React from 'react';
import { Leaf, Sparkles, UtensilsCrossed } from 'lucide-react';
import type { TranslationStrings } from '../data/translations';
import { GopuramDivider } from './HeritageMotifs';

interface QualitySectionProps {
  t: TranslationStrings['quality'];
}

const PILLAR_ICONS = [UtensilsCrossed, Leaf, Sparkles];

export const QualitySection: React.FC<QualitySectionProps> = ({ t }) => {
  return (
    <section className="py-16 sm:py-20 bg-[#FFFCF5] border-y border-[#D4AF37]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B151B]">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#30231F]">
            {t.title}
          </h2>
          <GopuramDivider className="my-4" />
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {t.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? Sparkles;
            return (
              <div
                key={pillar.title}
                className="relative rounded-3xl border border-[#D4AF37]/40 bg-[#FDF8EE] p-6 sm:p-8 shadow-xs transition hover:border-[#6E0D15]/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6E0D15] text-[#D4AF37] shadow-xs">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="font-editorial text-2xl font-bold text-[#D4AF37]/60">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-editorial text-xl font-bold text-[#30231F]">
                  {pillar.title}
                </h3>
                <div className="my-3 h-[1px] w-12 bg-[#D4AF37]" />
                <p className="text-sm sm:text-base text-[#786B60] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
