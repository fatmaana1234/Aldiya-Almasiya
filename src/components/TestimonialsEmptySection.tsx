import { Reveal } from './BrandGraphics';

export function TestimonialsEmptySection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="bg-white py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-xl mx-auto">
          <h2
            id="testimonials-heading"
            className="font-display font-extrabold text-[clamp(1.65rem,3vw,2.35rem)] text-[#0B3C7A] leading-tight"
          >
            آرَاءُ العُمَلَاء
          </h2>
          <div className="w-24 h-[1.5px] gold-hairline mx-auto mt-4" aria-hidden="true" />
        </Reveal>
      </div>
    </section>
  );
}
