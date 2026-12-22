import { INGREDIENTS_LIST } from '../data/products';
import { ScrollReveal } from './ScrollReveal';

export function IngredientsSection() {
  return (
    <section
      id="ingredients"
      aria-label="Real Ingredients. Real Good Fizz."
      className="bg-[#C4061C] text-[#FFF3E8] w-full scroll-mt-16 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
        {/* Left Square Campaign Picture with Seamless Looping Motion (zero text cropping on any screen) */}
        <div className="lg:col-span-6 w-full flex items-center justify-center p-4 sm:p-6 lg:p-10 overflow-hidden">
          <div className="w-full max-w-[640px] aspect-square flex items-center justify-center">
            <img
              src="/assets/colanext/cola_next_fizz_poster.jpg"
              alt="Cola Next — Unlock the Power of Fizz"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain rounded-sm shadow-[0_24px_56px_rgba(44,12,24,0.38)] animate-poster-loop"
            />
          </div>
        </div>

        {/* Right Bold Ingredient Breakdown */}
        <div className="lg:col-span-6 px-5 sm:px-6 md:px-12 lg:px-16 py-12 sm:py-16 md:py-20 flex flex-col justify-center">
          <ScrollReveal variant="right" className="mb-6 sm:mb-8">
            <p className="text-xs font-semibold tracking-wide text-[#FFF3E8]/80 mb-2 sm:mb-3">
              Inside Every Bottle & Can
            </p>
            <h2 className="font-display font-black uppercase text-[clamp(2rem,4vw,3.3rem)] leading-[0.95] tracking-[-0.02em] text-[#FFF3E8] text-balance">
              Real Ingredients. Real Good Fizz.
            </h2>
          </ScrollReveal>
          <div className="divide-y divide-[#FFF3E8]/25 border-y border-[#FFF3E8]/25">
            {INGREDIENTS_LIST.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                variant="right"
                delayMs={idx * 90}
                className="py-6 sm:py-7 md:py-8"
              >
                <h3 className="font-display font-black text-[clamp(1.5rem,2.8vw,2.25rem)] leading-[1.05] tracking-[-0.02em] text-[#FFF3E8]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-[#FFF3E8]/85 leading-relaxed max-w-lg">
                  {item.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
