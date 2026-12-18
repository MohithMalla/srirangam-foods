import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import brandLogoImg from '../assets/images/brand-logo.png';
import { BRAND } from '../data/brand';
import type { TranslationStrings } from '../data/translations';
import type { Language } from '../types';

interface FooterProps {
  lang: Language;
  tNav: TranslationStrings['nav'];
  tFooter: TranslationStrings['footer'];
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  tNav,
  tFooter,
  onNavigate,
}) => {
  const quickLinks = [
    { label: tNav.home, target: 'home' },
    { label: tNav.products, target: 'catalog' },
    { label: tNav.story, target: 'story' },
    { label: tNav.contact, target: 'contact' },
    { label: tFooter.bulkOrdersLink, target: 'bulk-enquiry' },
  ];

  return (
    <footer className="bg-[#30231F] text-[#FDF8EE] border-t-4 border-[#D4AF37]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <img
                src={brandLogoImg}
                alt="Srirangam Home Foods (శ్రీరంగం హోమ్ ఫుడ్స్)"
                className="h-14 sm:h-16 w-auto self-start object-contain"
              />
              <div>
                <h2 className="font-editorial text-xl font-bold text-[#FDF8EE]">
                  {BRAND.nameEn}
                </h2>
                <p className="font-telugu text-sm font-semibold text-[#D4AF37]">
                  {BRAND.nameTe}
                </p>
              </div>
            </div>

            <p className="font-telugu text-base font-medium text-[#D4AF37]">
              {BRAND.taglineTe}
            </p>
            <p className="text-sm text-[#FDF8EE]/75">
              {BRAND.taglineEn} • {BRAND.statementEn}
            </p>
            <p className="text-xs text-[#FDF8EE]/60 leading-relaxed">
              {tFooter.placeholderNote}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-editorial text-base font-bold text-[#D4AF37]">
              {tFooter.quickLinksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.target}>
                  <a
                    href={`#${link.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.target);
                    }}
                    className="text-[#FDF8EE]/80 hover:text-[#D4AF37] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-editorial text-base font-bold text-[#D4AF37]">
              {tFooter.contactTitle}
            </h3>
            <div className="space-y-3 text-sm text-[#FDF8EE]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0 mt-1" />
                <p className="leading-relaxed">
                  {lang === 'te' ? BRAND.addressTe : BRAND.addressEn}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <a
                  href={BRAND.phoneHref}
                  className="hover:text-[#D4AF37] transition-colors font-medium"
                >
                  {BRAND.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 text-[#D4AF37] shrink-0" />
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors font-medium"
                >
                  WhatsApp: {BRAND.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-[#FDF8EE]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FDF8EE]/75">
          <p>{tFooter.rights}</p>
          <p className="font-telugu text-sm font-semibold text-[#D4AF37]">
            {BRAND.closingTe}
          </p>
        </div>
      </div>
    </footer>
  );
};
