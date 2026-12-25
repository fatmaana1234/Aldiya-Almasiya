import { Droplets, Home, ShowerHead } from 'lucide-react';
import { SERVICES, buildWhatsAppUrl } from '../data/siteContent';
import { Reveal, SafeImage, WhatsAppIcon } from './BrandGraphics';

const SERVICE_ICONS = {
  shower: ShowerHead,
  roof: Home,
  droplet: Droplets,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-sm font-bold text-[#1476C6] mb-2">
            خدمات الضياء الماسية
          </p>
          <h2 className="font-display font-extrabold text-[clamp(1.75rem,3.2vw,2.6rem)] text-[#0B3C7A] leading-tight text-balance">
            خَدَمَاتُنَا فِي عَزْلِ الأَسْطُحِ وَكَشْفِ التَّسَرُّبَات
          </h2>
          <div className="w-28 h-[1.5px] gold-hairline mx-auto mt-4 mb-4" aria-hidden="true" />
          <p className="text-base text-[#4A6585] leading-relaxed">
            حلول موثوقة ومباشرة لحماية منزلك في سلطنة عُمان من تسريب المياه والرطوبة والحرارة.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.icon];
            const waUrl = buildWhatsAppUrl(service.whatsappMessage);

            return (
              <Reveal key={service.id} delay={index * 90} className="flex">
                <article className="group flex flex-col w-full rounded-[1.75rem] bg-white ring-1 ring-[#DFF2FF] shadow-[0_14px_40px_-20px_rgba(11,60,122,0.18)] hover:shadow-[0_22px_50px_-20px_rgba(20,118,198,0.28)] transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  {/* Card Photo */}
                  <div className="relative h-52 overflow-hidden bg-[#DFF2FF]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B3C7A]/40 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                    {/* Circular blue brand icon overlapping edge */}
                    <div className="absolute bottom-3 right-5 w-12 h-12 rounded-full bg-gradient-to-br from-[#1476C6] to-[#0B3C7A] text-white flex items-center justify-center ring-[3px] ring-white shadow-lg">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-col flex-1 p-6 sm:p-7">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#C9A44C] mb-2">
                      <span>{service.number}</span>
                      <span className="h-px w-5 bg-[#C9A44C]/60" aria-hidden="true" />
                      <span className="text-[#4A6585] font-medium">سلطنة عُمان</span>
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#0B3C7A] leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-[15px] font-semibold text-[#1476C6] leading-relaxed">
                      {service.description}
                    </p>

                    <p className="mt-2 text-sm text-[#4A6585] leading-relaxed flex-1">
                      {service.detail}
                    </p>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1476C6] hover:bg-[#0B3C7A] text-white font-bold text-sm transition-colors duration-200 shadow-[0_10px_22px_-10px_rgba(20,118,198,0.55)] min-h-[44px]"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>اطلب الخدمة واتساب</span>
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
