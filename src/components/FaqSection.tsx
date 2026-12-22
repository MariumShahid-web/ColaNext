import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQS } from '../data/products';
import { ScrollReveal } from './ScrollReveal';

interface FaqSectionProps {
  onOpenContact: () => void;
}

export function FaqSection({ onOpenContact }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className="bg-[#FCFCFC] text-[#2C0C18] scroll-mt-16 py-20 md:py-28 px-4 sm:px-5 md:px-10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Sticky Left Column */}
        <ScrollReveal variant="up" className="lg:col-span-4 lg:sticky lg:top-24">
          <h2 className="font-display font-black uppercase text-[clamp(2.25rem,3.6vw,3.1rem)] leading-[0.98] tracking-[-0.02em] text-[#2C0C18]">
            Some Answers
          </h2>
          <p className="mt-4 text-sm md:text-base text-[#2C0C18]/70 max-w-xs leading-relaxed">
            Everything you need to know about flavors, subscriptions, crates, and fast doorstep delivery.
          </p>
          <button
            type="button"
            onClick={onOpenContact}
            className="mt-7 inline-flex items-center justify-center px-7 py-3.5 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-sm font-semibold hover:bg-[#C4061C] hover:-translate-y-0.5 transition-all whitespace-nowrap"
          >
            Get in touch
          </button>
        </ScrollReveal>

        {/* Right Accordion Stack */}
        <div className="lg:col-span-8 divide-y divide-[#2C0C18]/15 border-y border-[#2C0C18]/15">
          {FAQS.map((faq, idx) => {
            const isOpen = openId === faq.id;
            return (
              <ScrollReveal key={faq.id} variant="up" delayMs={idx * 45} className="py-6 md:py-7">
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="w-full flex items-center justify-between gap-4 sm:gap-6 text-left group"
                >
                  <h3 className="font-display font-black text-[clamp(1.15rem,2.4vw,2rem)] leading-[1.14] tracking-[-0.015em] text-[#2C0C18] group-hover:text-[#C4061C] transition-colors">
                    {faq.question}
                  </h3>
                  <span
                    aria-hidden="true"
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-sm border border-[#2C0C18]/20 shrink-0 flex items-center justify-center text-[#2C0C18] group-hover:border-[#C4061C] group-hover:text-[#C4061C] transition-colors"
                  >
                    <Plus
                      className={`w-5 h-5 transition-transform duration-300 ease-out ${
                        isOpen ? 'rotate-45' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>
                <div
                  id={`faq-panel-${faq.id}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100 mt-4' : 'grid-rows-[0fr] opacity-0 mt-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-0 md:pr-16 text-base text-[#2C0C18]/75 leading-relaxed max-w-2xl">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
