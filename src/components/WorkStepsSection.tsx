import { Hammer, PhoneCall, SearchCheck, ShieldCheck } from 'lucide-react';
import { WORK_STEPS } from '../data/siteContent';
import { Reveal, WaveDivider, WhatsAppIcon } from './BrandGraphics';

const STEP_ICONS = {
  message: WhatsAppIcon,
  phone: PhoneCall,
  search: SearchCheck,
  hammer: Hammer,
  check: ShieldCheck,
};

export function WorkStepsSection() {
  return (
    <section className="relative bg-[#F4FAFF] overflow-x-clip">
      <WaveDivider topColor="#FFFFFF" bottomColor="#F4FAFF" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-sm font-bold text-[#1476C6] mb-2">
            رحلة بسيطة وواضحة
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.6rem)] text-[#0B3C7A] leading-tight text-balance">
            خُطُوَاتُ العَمَلِ مَعَنَا
          </h2>
          <div className="w-28 h-[1.5px] gold-hairline mx-auto mt-4" aria-hidden="true" />
        </Reveal>

        <div className="relative grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {/* Subtle connecting horizontal line on desktop */}
          <div
            className="hidden lg:block absolute top-8 right-[10%] left-[10%] h-[2px] bg-gradient-to-l from-[#1476C6]/25 via-[#C9A44C]/55 to-[#1476C6]/25 pointer-events-none"
            aria-hidden="true"
          />

          {WORK_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[step.icon];
            return (
              <Reveal key={step.number} delay={index * 75} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 w-16 h-16 rounded-full bg-white ring-2 ring-[#1476C6]/25 shadow-[0_12px_28px_-10px_rgba(11,60,122,0.2)] flex items-center justify-center text-[#1476C6] mb-4">
                  <Icon className="w-6 h-6" />
                  <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#0B3C7A] text-white text-xs font-bold flex items-center justify-center ring-2 ring-white tabular-nums">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-[#0B3C7A] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[#4A6585] leading-relaxed max-w-[230px]">
                  {step.description}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>

      <WaveDivider topColor="#F4FAFF" bottomColor="#FFFFFF" />
    </section>
  );
}
