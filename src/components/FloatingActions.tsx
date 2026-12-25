import { Phone } from 'lucide-react';
import { COMPANY, buildWhatsAppUrl } from '../data/siteContent';
import { WhatsAppIcon } from './BrandGraphics';

export function FloatingActions() {
  const waUrl = buildWhatsAppUrl(
    'السلام عليكم، أود الاستفسار عن عزل الأسطح أو معالجة تسريب الحمامات.'
  );

  return (
    <>
      {/* Desktop / Tablet floating WhatsApp button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`تواصل عبر واتساب على الرقم ${COMPANY.phoneDisplay}`}
        className="hidden md:inline-flex fixed bottom-6 left-6 z-40 items-center gap-2.5 pl-5 pr-4 py-3.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white font-bold shadow-[0_14px_30px_-8px_rgba(21,128,61,0.7)] ring-2 ring-white/80 transition-all duration-200 hover:-translate-y-1"
      >
        <WhatsAppIcon className="w-6 h-6 shrink-0" />
        <span className="text-sm tabular-nums" dir="ltr">
          {COMPANY.phoneDisplay}
        </span>
      </a>

      {/* Compact Mobile Fixed Bottom Action Bar (<= 15% viewport height) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#DFF2FF] px-3 py-2 shadow-[0_-8px_24px_-12px_rgba(11,60,122,0.25)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-[#15803D] active:bg-[#166534] text-white font-bold text-sm min-h-[44px]"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>واتساب</span>
          </a>
          <a
            href={`tel:${COMPANY.phoneIntl}`}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-full bg-[#0B3C7A] active:bg-[#1476C6] text-white font-bold text-sm min-h-[44px]"
          >
            <Phone className="w-4 h-4 shrink-0" />
            <span className="tabular-nums" dir="ltr">
              {COMPANY.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </>
  );
}
