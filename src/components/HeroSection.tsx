import { ArrowDownLeft, MapPin } from 'lucide-react';
import { ASSETS, COMPANY, buildWhatsAppUrl } from '../data/siteContent';
import { OmaniHeritageBackdrop, SafeImage, WaveDivider, WhatsAppIcon } from './BrandGraphics';

export function HeroSection() {
  const heroWaUrl = buildWhatsAppUrl(
    'السلام عليكم، أود الاستفسار عن عزل الأسطح أو كشف التسربات وطلب استشارة مجانية.'
  );

  return (
    <section
      id="home"
      className="relative pt-[68px] water-hero-bg overflow-x-clip"
    >
      {/* Subtle floating water bubbles */}
      <div className="pointer-events-none select-none overflow-hidden absolute inset-0" aria-hidden="true">
        <div className="animate-bubble-1 absolute top-24 right-[8%] w-24 h-24 rounded-full bg-white/45 blur-[1px] ring-1 ring-white/70" />
        <div className="animate-bubble-2 absolute top-44 left-[12%] w-14 h-14 rounded-full bg-[#7ED3E8]/25 ring-1 ring-white/60" />
        <div className="animate-bubble-3 absolute bottom-32 right-[42%] w-10 h-10 rounded-full bg-white/50 ring-1 ring-[#7ED3E8]/40" />
      </div>

      {/* Faint Omani fort & palm silhouette along bottom behind wave */}
      <OmaniHeritageBackdrop className="absolute bottom-8 sm:bottom-12 inset-x-0 w-full h-44 sm:h-56 text-[#1476C6]/12" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-10 sm:pb-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Content Column (Right side in RTL) */}
          <div className="lg:col-span-6 text-center lg:text-right flex flex-col items-center lg:items-start">
            {/* Emblem + Arabic/English Brand Identity */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-5">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-2 ring-[#C9A44C]/65 shadow-[0_14px_34px_-10px_rgba(11,60,122,0.28)] bg-white logo-gleam-wrap shrink-0">
                <img
                  src={COMPANY.logoSrc}
                  alt={`شعار ${COMPANY.nameAr} - ${COMPANY.nameEn}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col items-center sm:items-start">
                <p className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B3C7A] leading-tight">
                  {COMPANY.nameArDiacritics}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="h-px w-6 bg-[#C9A44C]/80" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-semibold tracking-[0.16em] text-[#0B3C7A]/85 uppercase" dir="ltr">
                    {COMPANY.nameEn}
                  </span>
                  <span className="h-px w-6 bg-[#C9A44C]/80" aria-hidden="true" />
                </div>
                <p className="mt-2 font-display font-semibold text-base sm:text-lg text-[#1476C6]">
                  {COMPANY.specialtyDiacritics}
                </p>
              </div>
            </div>

            {/* Thin gold accent rule */}
            <div className="w-40 h-[1.5px] gold-hairline mb-5" aria-hidden="true" />

            {/* Dominant Hook Headline */}
            <h1 className="font-display font-extrabold text-[clamp(2.2rem,4.6vw,3.75rem)] leading-[1.22] text-[#0B3C7A] text-balance">
              {COMPANY.heroHook}
            </h1>

            {/* Supporting & Slogan copy */}
            <p className="mt-4 text-lg sm:text-xl font-bold text-[#1476C6]">
              {COMPANY.slogan}
            </p>
            <p className="mt-2 text-base sm:text-lg text-[#102A49]/85 max-w-xl leading-relaxed">
              {COMPANY.heroSupport}
            </p>

            {/* Location inline text (no pills) */}
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#0B3C7A]/80">
              <MapPin className="w-4 h-4 text-[#C9A44C]" />
              <span>شركة عُمانية في {COMPANY.country}</span>
              <span aria-hidden="true">·</span>
              <span>واتر بروف سعودي متين</span>
            </p>

            {/* Actions */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold text-base shadow-[0_12px_26px_-10px_rgba(21,128,61,0.65)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[48px]"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>تواصل واتساب</span>
                <span className="tabular-nums font-extrabold tracking-wide" dir="ltr">
                  {COMPANY.phoneDisplay}
                </span>
              </a>

              <a
                href="#consultation"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-[#F5FBFF] text-[#0B3C7A] font-bold text-base shadow-[0_10px_24px_-10px_rgba(11,60,122,0.2)] ring-1 ring-[#1476C6]/25 hover:ring-[#1476C6]/50 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap min-h-[48px]"
              >
                <span>استشارة مجانية</span>
                <ArrowDownLeft className="w-4 h-4 text-[#1476C6]" />
              </a>
            </div>
          </div>

          {/* Visual Showcase Column (Left side in RTL) */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2rem] overflow-hidden shadow-[0_24px_60px_-20px_rgba(11,60,122,0.3)] ring-1 ring-white/90 bg-white">
              {/* Thin gold inner top highlight */}
              <div className="absolute top-0 inset-x-0 h-[3px] gold-hairline z-10" aria-hidden="true" />
              <SafeImage
                src={ASSETS.heroVilla}
                alt="فيلا عُمانية بيضاء حديثة بسطح نظيف ومعزول تحت سماء صافية"
                fallbackTitle="فيلا عُمانية بيضاء وسطح محمي"
                loading="eager"
                className="w-full h-[300px] sm:h-[400px] lg:h-[460px] object-cover"
              />
              {/* Subtle soft scrim at very bottom for clean visual framing */}
              <div
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B3C7A]/35 to-transparent pointer-events-none"
                aria-hidden="true"
              />
            </div>

            {/* Subtle secondary circular droplet preview accent on desktop */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden ring-4 ring-white shadow-[0_14px_30px_-8px_rgba(11,60,122,0.32)] bg-[#DFF2FF]">
              <SafeImage
                src={ASSETS.waterproofDroplets}
                alt="قطرات ماء تنزلق عن سطح معزول بالواتر بروف"
                fallbackTitle="عزل مائي"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Animated water wave transitioning cleanly to pure white canvas */}
      <WaveDivider topColor="transparent" bottomColor="#FFFFFF" withGoldEdge />
    </section>
  );
}
