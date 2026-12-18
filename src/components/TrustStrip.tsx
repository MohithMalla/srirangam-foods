import React from 'react';
import { Award, Flame, HeartHandshake, Sparkles } from 'lucide-react';
import type { TranslationStrings } from '../data/translations';

interface TrustStripProps {
  t: TranslationStrings['trustStrip'];
}

const ICONS = [Flame, HeartHandshake, Sparkles, Award];

export const TrustStrip: React.FC<TrustStripProps> = ({ t }) => {
  return (
    <section
      aria-label="Brand Values"
      className="border-y border-[#D4AF37]/35 bg-[#FFFCF5]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {t.items.map((item, idx) => {
            const Icon = ICONS[idx] ?? Sparkles;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-[#D4AF37]/25 bg-[#FDF8EE]/70 p-4 transition hover:border-[#D4AF37]/60 hover:shadow-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#6E0D15]/10 text-[#6E0D15] border border-[#D4AF37]/35">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-editorial text-base font-bold text-[#30231F]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#786B60] leading-snug">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
