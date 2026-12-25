import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from '../data/siteContent';
import {
  FacebookIcon,
  InstagramIcon,
  OmaniHeritageBackdrop,
  Reveal,
  SnapchatIcon,
  WaveDivider,
  WhatsAppIcon,
} from './BrandGraphics';

export function ContactFooterSection() {
  const [copied, setCopied] = useState(false);

  const directWaUrl = buildWhatsAppUrl(
    'السلام عليكم، أود التواصل مع شركة الضياء الماسية للاستفسار عن خدمات العزل وكشف التسربات.'
  );

  const copyHandle = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.socialHandle);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Contact Section */}
      <section id="contact" className="relative bg-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-sm font-bold text-[#1476C6] mb-2">
              يسعدنا تواصلك معنا
            </p>
            <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.6rem)] text-[#0B3C7A] leading-tight">
              تَوَاصَلْ مَعَنَا
            </h2>
            <div className="w-28 h-[1.5px] gold-hairline mx-auto mt-4" aria-hidden="true" />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* WhatsApp & Phone Card */}
            <Reveal className="h-full">
              <div className="h-full p-6 rounded-[1.5rem] bg-[#F4FAFF] ring-1 ring-[#1476C6]/15 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-[#15803D] text-white flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(21,128,61,0.55)] mb-4">
                  <WhatsAppIcon className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0B3C7A]">
                  واتساب واتصال مباشر
                </h3>
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 font-display font-extrabold text-2xl text-[#1476C6] hover:text-[#0B3C7A] transition-colors tabular-nums"
                  dir="ltr"
                >
                  {COMPANY.phoneDisplay}
                </a>
                <a
                  href={`tel:${COMPANY.phoneIntl}`}
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#4A6585] hover:text-[#0B3C7A] tabular-nums"
                  dir="ltr"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{COMPANY.phoneIntl}</span>
                </a>
              </div>
            </Reveal>

            {/* Email Card */}
            <Reveal delay={70} className="h-full">
              <div className="h-full p-6 rounded-[1.5rem] bg-[#F4FAFF] ring-1 ring-[#1476C6]/15 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#1476C6] to-[#0B3C7A] text-white flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(20,118,198,0.55)] mb-4">
                  <Mail className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0B3C7A]">
                  البريد الإلكتروني
                </h3>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="mt-3 text-sm sm:text-[15px] font-bold text-[#1476C6] hover:text-[#0B3C7A] transition-colors break-all"
                  dir="ltr"
                >
                  {COMPANY.email}
                </a>
                <p className="mt-1 text-xs text-[#4A6585]">
                  للاستفسارات والمراسلات الرسمية
                </p>
              </div>
            </Reveal>

            {/* Location Card */}
            <Reveal delay={140} className="h-full">
              <div className="h-full p-6 rounded-[1.5rem] bg-[#F4FAFF] ring-1 ring-[#1476C6]/15 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#7ED3E8] to-[#1476C6] text-white flex items-center justify-center shadow-[0_10px_22px_-8px_rgba(20,118,198,0.45)] mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#0B3C7A]">
                  الموقع
                </h3>
                <p className="mt-2 font-display font-bold text-xl text-[#0B3C7A]">
                  {COMPANY.country}
                </p>
                <p className="mt-1 text-sm text-[#4A6585]">
                  شركة عُمانية متخصصة في العزل وكشف التسربات
                </p>
              </div>
            </Reveal>
          </div>

          {/* Unified Social Media Strip */}
          <Reveal delay={160} className="mt-10 max-w-2xl mx-auto">
            <div className="rounded-2xl bg-[#EAF6FF]/75 ring-1 ring-[#1476C6]/15 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-right">
                <p className="text-sm font-bold text-[#0B3C7A]">
                  تابعنا على منصات التواصل الاجتماعي
                </p>
                <button
                  type="button"
                  onClick={copyHandle}
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1476C6] hover:text-[#0B3C7A] transition-colors"
                  dir="ltr"
                  aria-label="نسخ اسم المستخدم للسوشيال ميديا"
                >
                  <span>@{COMPANY.socialHandle}</span>
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-[#15803D]" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={COMPANY.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`فيسبوك ${COMPANY.socialHandle}`}
                  className="w-11 h-11 rounded-full bg-white text-[#0B3C7A] hover:bg-[#1476C6] hover:text-white ring-1 ring-[#1476C6]/20 shadow-sm flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <FacebookIcon className="w-5 h-5" />
                </a>
                <a
                  href={COMPANY.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`انستجرام ${COMPANY.socialHandle}`}
                  className="w-11 h-11 rounded-full bg-white text-[#0B3C7A] hover:bg-[#1476C6] hover:text-white ring-1 ring-[#1476C6]/20 shadow-sm flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <InstagramIcon className="w-5 h-5" />
                </a>
                <a
                  href={COMPANY.socialLinks.snapchat}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`سناب شات ${COMPANY.socialHandle}`}
                  className="w-11 h-11 rounded-full bg-white text-[#0B3C7A] hover:bg-[#1476C6] hover:text-white ring-1 ring-[#1476C6]/20 shadow-sm flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
                >
                  <SnapchatIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deep Navy Footer */}
      <footer className="relative bg-[#0B3C7A] text-white overflow-x-clip pb-20 md:pb-8">
        <WaveDivider topColor="#FFFFFF" bottomColor="#0B3C7A" withGoldEdge />

        <OmaniHeritageBackdrop className="absolute bottom-0 inset-x-0 w-full h-40 text-white/[0.04]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
            {/* Brand Summary */}
            <div className="md:col-span-5 flex flex-col items-center md:items-start text-center md:text-right">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden ring-2 ring-[#C9A44C]/80 bg-white shrink-0">
                  <img
                    src={COMPANY.logoSrc}
                    alt={`شعار ${COMPANY.nameAr}`}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <p className="font-display font-extrabold text-2xl text-white">
                    {COMPANY.nameAr}
                  </p>
                  <p className="text-xs tracking-[0.16em] text-[#7ED3E8] uppercase mt-0.5" dir="ltr">
                    {COMPANY.nameEn}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm font-semibold text-[#DFF2FF]">
                {COMPANY.specialtyDiacritics}
              </p>
              <p className="mt-1.5 text-sm text-white/75 leading-relaxed max-w-sm">
                {COMPANY.slogan} — شركة عُمانية في {COMPANY.country}.
              </p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3 text-center md:text-right">
              <h3 className="font-display font-bold text-base text-[#C9A44C] mb-4">
                روابط سريعة
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-[#7ED3E8] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="md:col-span-4 text-center md:text-right">
              <h3 className="font-display font-bold text-base text-[#C9A44C] mb-4">
                معلومات التواصل
              </h3>
              <ul className="space-y-3 text-sm text-white/90">
                <li className="flex items-center justify-center md:justify-start gap-2.5">
                  <WhatsAppIcon className="w-4 h-4 text-[#7ED3E8] shrink-0" />
                  <a
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#7ED3E8] transition-colors tabular-nums font-bold"
                    dir="ltr"
                  >
                    {COMPANY.phoneIntl}
                  </a>
                </li>
                <li className="flex items-center justify-center md:justify-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#7ED3E8] shrink-0" />
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="hover:text-[#7ED3E8] transition-colors break-all"
                    dir="ltr"
                  >
                    {COMPANY.email}
                  </a>
                </li>
                <li className="flex items-center justify-center md:justify-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#7ED3E8] shrink-0" />
                  <span>{COMPANY.country}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
            <p>
              © {new Date().getFullYear()} {COMPANY.nameAr} ({COMPANY.nameEn}) — جميع الحقوق محفوظة.
            </p>
            <p dir="ltr">@{COMPANY.socialHandle}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
