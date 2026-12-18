import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { TranslationStrings } from '../data/translations';
import type { CartItem, CustomerOrderDetails, Language } from '../types';
import {
  buildOrderBagWhatsAppMessage,
  getWhatsAppShareUrl,
} from '../utils/whatsapp';

interface OrderBagProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  t: TranslationStrings['orderBag'];
  items: CartItem[];
  totalUnits: number;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearBag: () => void;
  onBrowseProducts: () => void;
}

export const OrderBag: React.FC<OrderBagProps> = ({
  isOpen,
  onClose,
  lang,
  t,
  items,
  totalUnits,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onBrowseProducts,
}) => {
  const [details, setDetails] = useState<CustomerOrderDetails>({
    customerName: '',
    phoneNumber: '',
    orderType: 'Delivery',
    deliveryAddress: '',
    specialInstructions: '',
  });
  const [errors, setErrors] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  if (!isOpen) return null;

  const validateDetails = (): boolean => {
    const nextErrors: string[] = [];
    if (!details.customerName.trim()) {
      nextErrors.push(t.validationName);
    }
    const digits = details.phoneNumber.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.push(t.validationPhone);
    }
    if (details.orderType === 'Delivery' && !details.deliveryAddress.trim()) {
      nextErrors.push(t.validationAddress);
    }
    setErrors(nextErrors);
    return nextErrors.length === 0;
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    if (!validateDetails()) return;
    const message = buildOrderBagWhatsAppMessage(items, details);
    const url = getWhatsAppShareUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    if (items.length === 0) return;
    if (!validateDetails()) return;
    const message = buildOrderBagWhatsAppMessage(items, details);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      // Fallback copy method
      const textarea = document.createElement('textarea');
      textarea.value = message;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-bag-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#30231F]/55 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 w-full max-w-lg bg-[#FDF8EE] border-l border-[#D4AF37]/50 shadow-2xl flex flex-col">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#D4AF37]/35 bg-[#FFFCF5] px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6E0D15] text-[#D4AF37]">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="order-bag-title"
                className="font-editorial text-lg font-bold text-[#30231F]"
              >
                {t.title}
              </h2>
              <p className="text-xs text-[#786B60]">{t.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order bag"
            className="rounded-lg p-2 text-[#786B60] hover:bg-[#6E0D15]/10 hover:text-[#6E0D15]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF37]/20 text-[#6E0D15] mb-4">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <h3 className="font-editorial text-2xl font-bold text-[#30231F]">
              {t.emptyTitle}
            </h3>
            <p className="mt-2 max-w-sm text-sm text-[#786B60] leading-relaxed">
              {t.emptyDesc}
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBrowseProducts();
              }}
              className="mt-6 rounded-full bg-[#6E0D15] px-6 py-3 text-sm font-semibold text-[#FDF8EE] shadow-sm hover:bg-[#8B151B]"
            >
              {t.browseProducts}
            </button>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
            {/* Summary bar */}
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="rounded-full bg-[#2E6F40]/12 border border-[#2E6F40]/25 px-3 py-1 text-[#2E6F40]">
                {t.itemsCount(totalUnits)}
              </span>
              <button
                type="button"
                onClick={onClearBag}
                className="text-[#8B151B] hover:underline"
              >
                {t.clearBag}
              </button>
            </div>

            {/* Item list */}
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3.5 rounded-2xl border border-[#D4AF37]/40 bg-[#FFFCF5] p-3 shadow-xs"
                >
                  <img
                    src={item.image}
                    alt={`${item.nameEn} (${item.nameTe})`}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover border border-[#D4AF37]/30"
                  />
                  <div className="flex flex-1 flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-editorial text-sm font-bold text-[#30231F] truncate">
                          {lang === 'te' ? item.nameTe : item.nameEn}
                        </p>
                        <p className="font-telugu text-xs font-medium text-[#6E0D15] truncate">
                          {lang === 'te' ? item.nameEn : item.nameTe}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`${t.remove} ${item.nameEn}`}
                        className="p-1 text-[#786B60] hover:text-[#8B151B] rounded"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#FDF8EE] border border-[#D4AF37]/45 px-2 py-0.5 text-xs font-semibold text-[#30231F]">
                          {item.pack}
                        </span>
                        {typeof item.unitPrice === 'number' ? (
                          <span className="text-xs font-bold text-[#2E6F40] tabular-nums">
                            ₹{item.unitPrice} × {item.quantity} = ₹
                            {item.unitPrice * item.quantity}
                          </span>
                        ) : (
                          <span className="text-[11px] font-medium text-[#2E6F40]">
                            {t.priceNote}
                          </span>
                        )}
                      </div>

                      <div className="inline-flex items-center rounded-lg border border-[#D4AF37]/50 bg-[#FDF8EE]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`Decrease ${item.nameEn} quantity`}
                          className="p-1.5 text-[#6E0D15] hover:bg-[#6E0D15]/10 rounded-l-lg"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[1.6rem] text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`Increase ${item.nameEn} quantity`}
                          className="p-1.5 text-[#6E0D15] hover:bg-[#6E0D15]/10 rounded-r-lg"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            {/* Estimated Total Bar when priced items are in bag */}
            {(() => {
              const pricedTotal = items.reduce(
                (sum, item) =>
                  sum +
                  (typeof item.unitPrice === 'number'
                    ? item.unitPrice * item.quantity
                    : 0),
                0
              );
              const hasUnpriced = items.some(
                (item) => typeof item.unitPrice !== 'number'
              );
              if (pricedTotal <= 0) return null;
              return (
                <div className="flex items-center justify-between rounded-2xl border border-[#2E6F40]/30 bg-[#2E6F40]/8 px-4 py-3 text-sm">
                  <div>
                    <p className="font-semibold text-[#30231F]">
                      {t.estimatedTotal}
                    </p>
                    {hasUnpriced && (
                      <p className="text-[11px] text-[#786B60]">
                        {t.plusUnpriced}
                      </p>
                    )}
                  </div>
                  <span className="text-lg font-bold text-[#2E6F40] tabular-nums">
                    ₹{pricedTotal}
                  </span>
                </div>
              );
            })()}

            {/* Customer Details Form */}
            <form
              id="order-bag-form"
              onSubmit={handleSendWhatsApp}
              noValidate
              className="rounded-2xl border border-[#D4AF37]/45 bg-[#FFFCF5] p-4 sm:p-5 space-y-4"
            >
              <h3 className="font-editorial text-base font-bold text-[#6E0D15]">
                {t.formTitle}
              </h3>

              {errors.length > 0 && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#8B151B]/40 bg-[#8B151B]/8 px-3.5 py-2.5 text-xs text-[#8B151B] space-y-1"
                >
                  {errors.map((err) => (
                    <p key={err}>{err}</p>
                  ))}
                </div>
              )}

              <div>
                <label
                  htmlFor="bag-customer-name"
                  className="block text-xs font-semibold text-[#30231F] mb-1"
                >
                  {t.nameLabel}
                </label>
                <input
                  id="bag-customer-name"
                  type="text"
                  required
                  value={details.customerName}
                  onChange={(e) =>
                    setDetails((d) => ({ ...d, customerName: e.target.value }))
                  }
                  placeholder={t.namePlaceholder}
                  className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FDF8EE] px-3.5 py-2.5 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="bag-phone"
                  className="block text-xs font-semibold text-[#30231F] mb-1"
                >
                  {t.phoneLabel}
                </label>
                <input
                  id="bag-phone"
                  type="tel"
                  required
                  value={details.phoneNumber}
                  onChange={(e) =>
                    setDetails((d) => ({ ...d, phoneNumber: e.target.value }))
                  }
                  placeholder={t.phonePlaceholder}
                  className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FDF8EE] px-3.5 py-2.5 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#30231F] mb-1.5">
                  {t.orderTypeLabel}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['Delivery', 'Store Pickup'] as const).map((type) => {
                    const active = details.orderType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() =>
                          setDetails((d) => ({ ...d, orderType: type }))
                        }
                        aria-pressed={active}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                          active
                            ? 'bg-[#6E0D15] text-[#FDF8EE] border-[#6E0D15]'
                            : 'bg-[#FDF8EE] text-[#30231F] border-[#D4AF37]/50 hover:border-[#6E0D15]/50'
                        }`}
                      >
                        {type === 'Delivery'
                          ? t.deliveryOption
                          : t.pickupOption}
                      </button>
                    );
                  })}
                </div>
              </div>

              {details.orderType === 'Delivery' && (
                <div>
                  <label
                    htmlFor="bag-address"
                    className="block text-xs font-semibold text-[#30231F] mb-1"
                  >
                    {t.addressLabel}
                  </label>
                  <textarea
                    id="bag-address"
                    rows={2}
                    required
                    value={details.deliveryAddress}
                    onChange={(e) =>
                      setDetails((d) => ({
                        ...d,
                        deliveryAddress: e.target.value,
                      }))
                    }
                    placeholder={t.addressPlaceholder}
                    className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FDF8EE] px-3.5 py-2 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="bag-instructions"
                  className="block text-xs font-semibold text-[#30231F] mb-1"
                >
                  {t.instructionsLabel}
                </label>
                <textarea
                  id="bag-instructions"
                  rows={2}
                  value={details.specialInstructions}
                  onChange={(e) =>
                    setDetails((d) => ({
                      ...d,
                      specialInstructions: e.target.value,
                    }))
                  }
                  placeholder={t.instructionsPlaceholder}
                  className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FDF8EE] px-3.5 py-2 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
                />
              </div>

              <p className="text-[11px] text-[#786B60] leading-relaxed">
                {t.disclaimer}
              </p>

              <div className="space-y-2.5 pt-1">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#2E6F40] px-5 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#245832] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6F40] focus-visible:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.sendWhatsApp}</span>
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D4AF37]/60 bg-[#FDF8EE] px-3 py-2.5 text-xs font-semibold text-[#30231F] hover:border-[#6E0D15] hover:text-[#6E0D15]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2E6F40]" />
                        <span className="text-[#2E6F40]">{t.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.copySummary}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center justify-center rounded-full border border-[#6E0D15]/30 bg-[#FDF8EE] px-3 py-2.5 text-xs font-semibold text-[#6E0D15] hover:bg-[#6E0D15]/5"
                  >
                    {t.continueShopping}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
