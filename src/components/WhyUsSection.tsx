import { Award, DropletOff, Sun, Target } from 'lucide-react';
import { ASSETS, COMPANY, WHY_US_ITEMS } from '../data/siteContent';
import { OmaniHeritageBackdrop, Reveal, SafeImage, WaveDivider } from './BrandGraphics';

const WHY_ICONS = {
  target: Target,
  dropletOff: DropletOff,
  sunShield: Sun,
  award: Award,
};

export function WhyUsSection() {
  return (
    <section id="why-us" className="relative bg-[#EAF6FF] overflow-x-clip">
      <WaveDivider topColor="#FFFFFF" bottomColor="#EAF6FF" />

      <OmaniHeritageBackdrop className="absolute bottom-6 inset-x-0 w-full h-44 text-[#1476C6]/10" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Right Column in RTL: Heading & Points */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-sm font-bold text-[#1476C6] mb-2">
                قيمنا وجودة عملنا
              </p>
              <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.6rem)] text-[#0B3C7A] leading-tight text-balance">
                لِمَاذَا الضِّيَاءُ المَاسِيَّةُ؟
              </h2>
              <div className="w-28 h-[1.5px] gold-hairline mt-4 mb-4" aria-hidden="true" />
              <p className="text-base text-[#102A49]/80 leading-relaxed max-w-2xl mb-8">
                شركة عُمانية تركز على حماية منزلك بحلول واضحة ومدروسة، باستخدام مادة الواتر بروف السعودي المعروفة بمتانتها، دون تعقيد أو معالجات مؤقتة.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {WHY_US_ITEMS.map((item, idx) => {
                const Icon = WHY_ICONS[item.icon];
                return (
                  <Reveal key={item.id} delay={idx * 70}>
                    <div className="h-full p-5 sm:p-6 rounded-2xl bg-white/95 ring-1 ring-[#1476C6]/12 shadow-[0_12px_30px_-18px_rgba(11,60,122,0.18)] flex flex-col gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7ED3E8] to-[#1476C6] text-white flex items-center justify-center shadow-[0_8px_18px_-8px_rgba(20,118,198,0.5)]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-[#0B3C7A]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#4A6585] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Left Column in RTL: Hydrophobic Macro Visual Card */}
          <div className="lg:col-span-5">
            <Reveal delay={120}>
              <div className="relative rounded-[2rem] overflow-hidden bg-white ring-1 ring-white shadow-[0_24px_56px_-22px_rgba(11,60,122,0.28)]">
                <div className="absolute top-0 inset-x-0 h-[3px] gold-hairline z-10" aria-hidden="true" />
                <SafeImage
                  src={ASSETS.waterproofDroplets}
                  alt="قطرات ماء تنزلق عن سطح معزول بطبقة حماية مائية"
                  fallbackTitle="حماية مائية متينة"
                  className="w-full h-[320px] sm:h-[380px] object-cover"
                />
                <div className="p-6 bg-white">
                  <p className="font-display font-bold text-lg text-[#0B3C7A]">
                    {COMPANY.slogan}
                  </p>
                  <p className="mt-1.5 text-sm text-[#4A6585] leading-relaxed">
                    طبقة العزل تمنع نفاذ قطرات المياه وتساعد على بقاء السطح جافاً ومحمياً طوال العام في أجواء {COMPANY.country}.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <WaveDivider topColor="#EAF6FF" bottomColor="#FFFFFF" withGoldEdge />
    </section>
  );
}
