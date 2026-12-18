import React, { useEffect, useState } from 'react';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import type { TranslationStrings } from '../data/translations';
import type { Language, Product } from '../types';

interface ProductCardProps {
  product: Product;
  lang: Language;
  t: TranslationStrings['catalog'];
  onAddToBag: (product: Product, pack: string, quantity: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  t,
  onAddToBag,
}) => {
  const [selectedPack, setSelectedPack] = useState<string>(product.defaultPack);
  const [quantity, setQuantity] = useState<number>(1);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 1600);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const primaryName = lang === 'te' ? product.nameTe : product.nameEn;
  const secondaryName = lang === 'te' ? product.nameEn : product.nameTe;
  const description = lang === 'te' ? product.descriptionTe : product.descriptionEn;
  const note = lang === 'te' ? product.noteTe : product.noteEn;

  const selectedPrice = product.prices?.[selectedPack];

  const handleAdd = () => {
    onAddToBag(product, selectedPack, quantity);
    setJustAdded(true);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#FFFCF5] shadow-[0_6px_20px_rgba(48,35,31,0.05)] transition duration-300 hover:-translate-y-1 hover:border-[#6E0D15]/40 hover:shadow-[0_14px_32px_rgba(110,13,21,0.11)]">
      {/* Product Image */}
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${
          product.isPlaceholderImage ? 'bg-[#FDF8EE]' : 'bg-white border-b border-[#D4AF37]/20'
        }`}
      >
        <img
          src={product.image}
          alt={`${product.nameEn} (${product.nameTe})`}
          loading="lazy"
          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
            product.isPlaceholderImage ? 'object-cover' : 'object-contain p-3'
          }`}
        />
        {product.isPlaceholderImage && (
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#30231F]/35 to-transparent"
            aria-hidden="true"
          />
        )}
        {product.catalogNumber && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-[#6E0D15]/90 border border-[#D4AF37]/70 px-2.5 py-0.5 text-[11px] font-bold text-[#FDF8EE] shadow-xs tabular-nums">
            #{product.catalogNumber}
          </span>
        )}
        {product.isPlaceholderImage && (
          <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#FDF8EE]/90 border border-[#D4AF37]/50 px-2.5 py-0.5 text-[10px] font-medium text-[#786B60] backdrop-blur-xs">
            {t.placeholderBadge}
          </span>
        )}
      </div>

      {/* Product Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-editorial text-lg font-bold text-[#30231F] leading-snug">
                {primaryName}
              </h3>
              <p className="mt-0.5 font-telugu text-sm font-semibold text-[#6E0D15]">
                {secondaryName}
              </p>
            </div>
          </div>

          <p className="mt-2.5 text-sm text-[#786B60] leading-relaxed">
            {description}
          </p>

          {note && (
            <p className="mt-2 rounded-lg bg-[#D4AF37]/12 border border-[#D4AF37]/35 px-2.5 py-1.5 text-[11px] font-medium text-[#6E0D15]">
              {note}
            </p>
          )}
        </div>

        {/* Configuration & Action */}
        <div className="mt-4 pt-3.5 border-t border-[#D4AF37]/25 space-y-3">
          {/* Price Note */}
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-[#786B60]">{t.packLabel}</span>
            {typeof selectedPrice === 'number' ? (
              <span className="rounded-full bg-[#2E6F40]/12 border border-[#2E6F40]/30 px-2.5 py-0.5 text-sm font-bold text-[#2E6F40] tabular-nums">
                ₹{selectedPrice}
              </span>
            ) : (
              <span className="rounded-full bg-[#2E6F40]/10 border border-[#2E6F40]/25 px-2.5 py-0.5 font-semibold text-[#2E6F40]">
                {t.priceNote}
              </span>
            )}
          </div>

          {/* Pack / Weight Selector */}
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label={`${t.packLabel} for ${product.nameEn}`}
          >
            {product.packOptions.map((pack) => {
              const active = selectedPack === pack;
              const packPrice = product.prices?.[pack];
              return (
                <button
                  key={pack}
                  type="button"
                  onClick={() => setSelectedPack(pack)}
                  aria-pressed={active}
                  className={`flex-1 min-w-[4.5rem] rounded-lg px-2.5 py-1.5 text-center transition border focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15] ${
                    active
                      ? 'bg-[#2E6F40] text-white border-[#2E6F40] shadow-xs'
                      : 'bg-[#FDF8EE] text-[#30231F] border-[#D4AF37]/45 hover:border-[#6E0D15]/50'
                  }`}
                >
                  <span className="block text-[11px] font-semibold leading-tight">
                    {pack}
                  </span>
                  {typeof packPrice === 'number' && (
                    <span className="block text-xs font-bold leading-tight mt-0.5 tabular-nums">
                      ₹{packPrice}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Quantity + Add to Order Bag */}
          <div className="flex items-center gap-2.5 pt-0.5">
            <div
              className="inline-flex items-center rounded-xl border border-[#D4AF37]/50 bg-[#FDF8EE]"
              aria-label={`${t.qtyLabel} for ${product.nameEn}`}
            >
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="p-2 text-[#6E0D15] hover:bg-[#6E0D15]/10 rounded-l-xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[2rem] text-center text-sm font-bold text-[#30231F] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
                className="p-2 text-[#6E0D15] hover:bg-[#6E0D15]/10 rounded-r-xl transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6E0D15]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                justAdded
                  ? 'bg-[#2E6F40] text-white focus-visible:ring-[#2E6F40]'
                  : 'bg-[#6E0D15] text-[#FDF8EE] hover:bg-[#8B151B] focus-visible:ring-[#6E0D15]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4 shrink-0" />
                  <span>{t.addedToBag}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4 shrink-0" />
                  <span>{t.addToBag}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
