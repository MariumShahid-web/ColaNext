import { TESTIMONIALS } from '../data/products';
import { ScrollReveal } from './ScrollReveal';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-label="Testimonials"
      className="bg-[#E4DFDB] text-[#2C0C18] py-20 md:py-28 px-5 md:px-10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Giant Stacked Display Wordmark matching template's "GOOD GUT SODA" */}
        <ScrollReveal variant="left" className="lg:col-span-6 select-none">
          <h2 className="font-display font-black uppercase text-[#2C0C18] tracking-[-0.03em] leading-[0.86] text-[clamp(2.9rem,9.8vw,8.5rem)]">
            <span className="block">BOLD</span>
            <span className="block">LOCAL</span>
            <span className="block">FIZZ.</span>
          </h2>
          <p className="mt-6 text-base md:text-lg text-[#2C0C18]/75 max-w-sm leading-relaxed">
            Loved at family dinners, studio fridges, and busy cafés across the country.
          </p>
        </ScrollReveal>

        {/* Right Customer Quotes Column */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <ScrollReveal variant="up">
            <p className="font-display font-black uppercase text-xl md:text-2xl tracking-tight text-[#2C0C18]/90 mb-1">
              They can confirm.
            </p>
          </ScrollReveal>
          {TESTIMONIALS.map((item, idx) => (
            <ScrollReveal key={item.id} variant="up" delayMs={idx * 100}>
              <blockquote className="bg-[#FCFCFC] rounded-sm p-6 md:p-8 flex flex-col justify-between gap-5 shadow-[0_6px_24px_rgba(44,12,24,0.04)] hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(44,12,24,0.08)] transition-all duration-300">
                <p className="text-base md:text-lg leading-relaxed text-[#2C0C18] font-medium">
                  “{item.quote}”
                </p>
                <footer className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#2C0C18]/65 pt-4 border-t border-[#2C0C18]/10">
                  <div className="flex items-center gap-2">
                    <cite className="not-italic font-bold text-[#2C0C18]">{item.author}</cite>
                    <span aria-hidden="true">·</span>
                    <span>{item.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.city}</span>
                  </div>
                  <span className="font-semibold text-[#C4061C]">{item.flavor}</span>
                </footer>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
