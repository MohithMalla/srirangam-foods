import React, { useState } from 'react';
import {
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  UserCheck,
} from 'lucide-react';
import brandVisitingCardImg from '../assets/images/brand-visiting-card.jpg';
import { BRAND } from '../data/brand';
import type { TranslationStrings } from '../data/translations';
import type { BulkEnquiryForm, Language } from '../types';
import {
  buildBulkEnquiryWhatsAppMessage,
  getWhatsAppShareUrl,
} from '../utils/whatsapp';
import { GopuramDivider } from './HeritageMotifs';

interface ContactSectionProps {
  lang: Language;
  tVisit: TranslationStrings['visit'];
  tBulk: TranslationStrings['bulkEnquiry'];
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  tVisit,
  tBulk,
}) => {
  const [form, setForm] = useState<BulkEnquiryForm>({
    fullName: '',
    phoneNumber: '',
    email: '',
    occasion: '',
    requiredProducts: '',
    approximateQuantity: '',
    fulfillmentType: 'Store Pickup',
    message: '',
  });
  const [error, setError] = useState<string>('');

  const handleSubmitBulk = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.fullName.trim() ||
      !form.phoneNumber.trim() ||
      !form.occasion.trim() ||
      !form.requiredProducts.trim() ||
      !form.approximateQuantity.trim()
    ) {
      setError(tBulk.validationRequired);
      return;
    }
    const digits = form.phoneNumber.replace(/\D/g, '');
    if (digits.length < 10) {
      setError(tBulk.validationPhone);
      return;
    }
    setError('');
    const message = buildBulkEnquiryWhatsAppMessage(form);
    window.open(getWhatsAppShareUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      {/* SECTION 10: VISIT OUR STORE */}
      <section
        id="contact"
        className="py-16 sm:py-22 bg-[#FDF8EE] scroll-mt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B151B]">
              {tVisit.eyebrow}
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#30231F]">
              {tVisit.title}
            </h2>
            <GopuramDivider className="my-4" />
            <p className="text-sm sm:text-base text-[#786B60] leading-relaxed">
              {tVisit.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Store Info Card */}
            <div className="lg:col-span-5 rounded-3xl border border-[#D4AF37]/45 bg-[#FFFCF5] p-6 sm:p-8 shadow-sm flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div>
                  <h3 className="font-editorial text-2xl font-bold text-[#6E0D15]">
                    {BRAND.nameEn}
                  </h3>
                  <p className="font-telugu text-base font-semibold text-[#8B151B]">
                    {BRAND.nameTe}
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <UserCheck className="h-5 w-5 text-[#6E0D15] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#786B60]">
                        {tVisit.proprietorLabel}
                      </p>
                      <p className="mt-0.5 font-semibold text-[#30231F]">
                        {BRAND.proprietor}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-[#6E0D15] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#786B60]">
                        {tVisit.addressLabel}
                      </p>
                      <p className="mt-0.5 text-[#30231F] leading-relaxed">
                        {lang === 'te' ? BRAND.addressTe : BRAND.addressEn}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-[#6E0D15] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#786B60]">
                        {tVisit.phoneLabel}
                      </p>
                      <a
                        href={BRAND.phoneHref}
                        className="mt-0.5 inline-block text-base font-bold text-[#6E0D15] hover:underline"
                      >
                        {BRAND.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-[#6E0D15] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#786B60]">
                        {tVisit.timingsLabel}
                      </p>
                      <p className="mt-0.5 text-[#786B60]">
                        {lang === 'te' ? BRAND.timingsTe : BRAND.timingsEn}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-2.5 pt-2">
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6E0D15] px-4 py-3 text-xs sm:text-sm font-semibold text-[#FDF8EE] shadow-xs transition hover:bg-[#8B151B]"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{tVisit.callNow}</span>
                </a>

                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2E6F40] px-4 py-3 text-xs sm:text-sm font-semibold text-white shadow-xs transition hover:bg-[#245832]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>{tVisit.whatsappUs}</span>
                </a>

                <a
                  href={BRAND.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37] bg-[#FDF8EE] px-4 py-3 text-xs sm:text-sm font-semibold text-[#30231F] transition hover:border-[#6E0D15] hover:text-[#6E0D15]"
                >
                  <Navigation className="h-4 w-4 shrink-0" />
                  <span>{tVisit.getDirections}</span>
                </a>
              </div>
            </div>

            {/* Map Embed Preview & Official Store Card */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="relative z-0 isolate overflow-hidden rounded-3xl border border-[#D4AF37]/45 bg-[#FFFCF5] shadow-sm flex flex-col flex-1">
                <div className="relative z-0 flex-1 min-h-[280px] sm:min-h-[340px]">
                  <iframe
                    title="Srirangam Home Foods Location — KPHB Temple Bus Stop, Kukatpally, Hyderabad"
                    src={BRAND.mapsEmbedUrl}
                    loading="lazy"
                    className="relative z-0 h-full w-full min-h-[280px] sm:min-h-[340px] border-0"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D4AF37]/30 bg-[#FFFCF5] px-5 py-3 text-xs text-[#786B60]">
                  <span>KPHB Temple Bus Stop • KPHB Colony, Hyderabad</span>
                  <a
                    href={BRAND.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#6E0D15] hover:underline"
                  >
                    <span>{tVisit.getDirections}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-[#D4AF37]/50 bg-[#FFFCF5] p-2.5 shadow-sm">
                <img
                  src={brandVisitingCardImg}
                  alt="Srirangam Home Foods official store card — Proprietor S. Dhanraj Gupta, KPHB Colony, Hyderabad, +91 8142798716"
                  loading="lazy"
                  className="w-full h-auto rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: BULK ORDER & FESTIVAL ENQUIRY */}
      <section
        id="bulk-enquiry"
        className="py-16 sm:py-22 bg-[#FFFCF5] border-t border-[#D4AF37]/35 scroll-mt-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B151B]">
              {tBulk.eyebrow}
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#30231F]">
              {tBulk.title}
            </h2>
            <GopuramDivider className="my-4" />
            <p className="text-sm sm:text-base text-[#786B60] leading-relaxed">
              {tBulk.subtitle}
            </p>
          </div>

          <form
            onSubmit={handleSubmitBulk}
            noValidate
            className="mt-10 rounded-3xl border border-[#D4AF37]/50 bg-[#FDF8EE] p-6 sm:p-8 lg:p-10 shadow-sm space-y-5"
          >
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#8B151B]/40 bg-[#8B151B]/10 px-4 py-3 text-sm font-medium text-[#8B151B]"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="bulk-name"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#30231F] mb-1.5"
                >
                  {tBulk.fullNameLabel}
                </label>
                <input
                  id="bulk-name"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, fullName: e.target.value }))
                  }
                  placeholder={tBulk.fullNamePlaceholder}
                  className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FFFCF5] px-4 py-3 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="bulk-phone"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#30231F] mb-1.5"
                >
                  {tBulk.phoneLabel}
                </label>
                <input
                  id="bulk-phone"
                  type="tel"
                  required
                  value={form.phoneNumber}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phoneNumber: e.target.value }))
                  }
                  placeholder={tBulk.phonePlaceholder}
                  className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FFFCF5] px-4 py-3 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="bulk-email"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#30231F] mb-1.5"
                >
                  {tBulk.emailLabel}
                </label>
                <input
                  id="bulk-email"
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  placeholder={tBulk.emailPlaceholder}
                  className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FFFCF5] px-4 py-3 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="bulk-occasion"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#30231F] mb-1.5"
                >
                  {tBulk.occasionLabel}
                </label>
                <select
                  id="bulk-occasion"
                  required
                  value={form.occasion}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, occasion: e.target.value }))
                  }
                  className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FFFCF5] px-4 py-3 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
                >
                  <option value="">{tBulk.occasionPlaceholder}</option>
                  {tBulk.occasionOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="bulk-products"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#30231F] mb-1.5"
                >
                  {tBulk.productsLabel}
                </label>
                <input
                  id="bulk-products"
                  type="text"
                  required
                  value={form.requiredProducts}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, requiredProducts: e.target.value }))
                  }
                  placeholder={tBulk.productsPlaceholder}
                  className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FFFCF5] px-4 py-3 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="bulk-quantity"
                  className="block text-xs font-semibold uppercase tracking-wide text-[#30231F] mb-1.5"
                >
                  {tBulk.quantityLabel}
                </label>
                <input
                  id="bulk-quantity"
                  type="text"
                  required
                  value={form.approximateQuantity}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      approximateQuantity: e.target.value,
                    }))
                  }
                  placeholder={tBulk.quantityPlaceholder}
                  className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FFFCF5] px-4 py-3 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wide text-[#30231F] mb-1.5">
                {tBulk.fulfillmentLabel}
              </span>
              <div className="grid grid-cols-2 gap-3 max-w-sm">
                {(['Store Pickup', 'Delivery'] as const).map((option) => {
                  const active = form.fulfillmentType === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setForm((f) => ({ ...f, fulfillmentType: option }))
                      }
                      aria-pressed={active}
                      className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                        active
                          ? 'bg-[#6E0D15] text-[#FDF8EE] border-[#6E0D15]'
                          : 'bg-[#FFFCF5] text-[#30231F] border-[#D4AF37]/55 hover:border-[#6E0D15]/50'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="bulk-message"
                className="block text-xs font-semibold uppercase tracking-wide text-[#30231F] mb-1.5"
              >
                {tBulk.messageLabel}
              </label>
              <textarea
                id="bulk-message"
                rows={3}
                value={form.message}
                onChange={(e) =>
                  setForm((f) => ({ ...f, message: e.target.value }))
                }
                placeholder={tBulk.messagePlaceholder}
                className="w-full rounded-xl border border-[#D4AF37]/55 bg-[#FFFCF5] px-4 py-3 text-sm text-[#30231F] focus:border-[#6E0D15] focus:outline-none focus:ring-2 focus:ring-[#6E0D15]/20"
              />
            </div>

            <div className="pt-2 text-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2E6F40] px-8 py-4 text-base font-bold text-white shadow-md transition hover:bg-[#245832] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6F40] focus-visible:ring-offset-2"
              >
                <Send className="h-4 w-4" />
                <span>{tBulk.submitCta}</span>
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
};
