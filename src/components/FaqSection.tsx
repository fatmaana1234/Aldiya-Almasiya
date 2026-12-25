import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';
import { Reveal } from './BrandGraphics';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative bg-white py-16 sm:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-sm font-bold text-[#1476C6] mb-2">
            إجابات واضحة ومباشرة
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.6rem)] text-[#0B3C7A] leading-tight text-balance">
            الأَسْئِلَةُ الشَّائِعَة
          </h2>
          <div className="w-28 h-[1.5px] gold-hairline mx-auto mt-4" aria-hidden="true" />
        </Reveal>

        <div className="flex flex-col gap-3.5">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl transition-all duration-200 ring-1 ${
                  isOpen
                    ? 'bg-[#F4FAFF] ring-[#1476C6]/30 shadow-[0_12px_30px_-18px_rgba(11,60,122,0.18)]'
                    : 'bg-white ring-[#DFF2FF] hover:ring-[#7ED3E8]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-right min-h-[56px]"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-[#0B3C7A] leading-snug">
                    {item.question}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'bg-[#1476C6] text-white rotate-180'
                        : 'bg-[#EAF6FF] text-[#1476C6]'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-6 pb-5 pt-0 text-[15px] text-[#102A49]/85 leading-relaxed"
                  >
                    <div className="h-px w-full bg-[#DFF2FF] mb-4" aria-hidden="true" />
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
