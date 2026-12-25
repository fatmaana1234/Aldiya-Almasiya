import { CheckCircle2, Headset, Layers, ShieldCheck } from 'lucide-react';
import { TRUST_ITEMS } from '../data/siteContent';
import { Reveal } from './BrandGraphics';

const ICONS = {
  headset: Headset,
  shield: ShieldCheck,
  check: CheckCircle2,
  layers: Layers,
};

export function TrustBar() {
  return (
    <section
      aria-label="مزايا الضياء الماسية"
      className="relative bg-white py-8 sm:py-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {TRUST_ITEMS.map((item) => {
              const Icon = ICONS[item.icon];
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-4 sm:p-5 rounded-2xl bg-[#F4FAFF] hover:bg-[#EAF6FF] transition-colors duration-200 ring-1 ring-[#1476C6]/12 shadow-[0_6px_20px_-12px_rgba(11,60,122,0.12)]"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1476C6] to-[#0B3C7A] text-white flex items-center justify-center shrink-0 shadow-[0_8px_18px_-6px_rgba(20,118,198,0.55)] ring-2 ring-[#7ED3E8]/55">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display font-bold text-base text-[#0B3C7A] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#4A6585] mt-0.5 leading-snug">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
