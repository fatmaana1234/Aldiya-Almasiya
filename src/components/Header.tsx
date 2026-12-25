import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY, NAV_LINKS, buildWhatsAppUrl } from '../data/siteContent';
import { WhatsAppIcon } from './BrandGraphics';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerWaUrl = buildWhatsAppUrl(
    'السلام عليكم، أود الاستفسار عن خدمات عزل الأسطح وكشف التسربات في سلطنة عُمان.'
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_28px_-12px_rgba(11,60,122,0.18)] border-b border-[#DFF2FF]'
          : 'bg-white/85 backdrop-blur-sm border-b border-[#DFF2FF]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Logo & Single-Line Brand Wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label="الضياء الماسية - العودة إلى الرئيسية"
        >
          <div className="w-11 h-11 rounded-full overflow-hidden ring-1 ring-[#C9A44C]/55 shadow-sm logo-gleam-wrap shrink-0 bg-white">
            <img
              src={COMPANY.logoSrc}
              alt={`شعار ${COMPANY.nameAr}`}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-display font-extrabold text-lg sm:text-xl text-[#0B3C7A] tracking-tight whitespace-nowrap">
            {COMPANY.nameAr}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          className="hidden lg:flex items-center gap-6 xl:gap-7 text-[15px] font-medium text-[#102A49]"
          aria-label="التنقل الرئيسي"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 hover:text-[#1476C6] transition-colors after:content-[''] after:absolute after:bottom-0 after:right-0 after:h-[2px] after:w-0 after:bg-[#1476C6] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Clear Primary WhatsApp Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={headerWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold shadow-[0_6px_18px_-6px_rgba(21,128,61,0.55)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>واتساب</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl text-[#0B3C7A] hover:bg-[#DFF2FF] transition-colors"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          className="lg:hidden bg-white/98 backdrop-blur-md border-t border-[#DFF2FF] shadow-lg px-4 py-4"
          aria-label="قائمة الموبايل"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-medium text-[#0B3C7A] hover:bg-[#DFF2FF]/70 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
