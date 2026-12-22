import { FormEvent, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { validateEmail } from '../utils/cart';
import { ScrollReveal } from './ScrollReveal';

interface SubscribeAndFooterProps {
  onOpenTeams: () => void;
  onOpenContact: () => void;
}

const BUBBLES = [
  { left: '4%', size: 12, duration: '6.5s', delay: '0s' },
  { left: '11%', size: 8, duration: '5.2s', delay: '1.2s' },
  { left: '19%', size: 18, duration: '7.4s', delay: '0.6s' },
  { left: '28%', size: 10, duration: '6.1s', delay: '2.1s' },
  { left: '37%', size: 14, duration: '5.8s', delay: '0.3s' },
  { left: '45%', size: 9, duration: '7.1s', delay: '1.7s' },
  { left: '54%', size: 16, duration: '6.6s', delay: '0.9s' },
  { left: '63%', size: 11, duration: '5.5s', delay: '2.4s' },
  { left: '72%', size: 15, duration: '6.8s', delay: '0.5s' },
  { left: '81%', size: 8, duration: '5.3s', delay: '1.9s' },
  { left: '89%', size: 17, duration: '7.2s', delay: '1.1s' },
  { left: '95%', size: 10, duration: '6.0s', delay: '2.8s' },
];

export function SubscribeAndFooter({
  onOpenTeams,
  onOpenContact,
}: SubscribeAndFooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Subscribe and Save Band */}
      <section
        aria-label="Subscribe"
        className="bg-[#F2F2F2] text-[#2C0C18] py-16 md:py-20 px-5 md:px-10 border-t border-[#2C0C18]/10"
      >
        <ScrollReveal variant="up" className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <h2 className="font-display font-black text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.02] tracking-[-0.02em]">
              Subscribe and save
            </h2>
            <p className="mt-2.5 text-sm md:text-base text-[#2C0C18]/70 max-w-md">
              Get 15% off monthly chilled packs plus first access to seasonal drops.
            </p>
          </div>
          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="animate-fade-slide-up bg-[#FCFCFC] rounded-sm px-5 py-4 text-sm font-semibold text-[#0E7F3A] border border-[#0E7F3A]/25">
                Thanks for joining ColaNext. Use code NEXT15 on your first monthly pack.
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="you@example.com"
                    className="flex-1 bg-[#FCFCFC] border border-[#2C0C18]/20 rounded-sm px-4 py-3.5 text-sm text-[#2C0C18] placeholder:text-[#2C0C18]/45 focus:outline-none focus:border-[#C4061C] transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-7 py-3.5 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-sm font-semibold hover:bg-[#C4061C] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                  >
                    Subscribe
                  </button>
                </div>
                {error && (
                  <p className="text-xs text-[#C4061C] font-medium">{error}</p>
                )}
              </form>
            )}
          </div>
        </ScrollReveal>
      </section>

      {/* Signature Crimson Footer with Giant Cream Wordmark & Fizz Bubbles */}
      <footer
        aria-label="Footer"
        className="relative bg-gradient-to-b from-[#6F0511] via-[#B20619] to-[#C4061C] text-[#FFF3E8] pt-16 sm:pt-20 pb-[max(2rem,env(safe-area-inset-bottom))] px-4 sm:px-5 md:px-10 overflow-hidden min-h-[540px] sm:min-h-[620px] flex flex-col justify-between"
      >
        {/* Subtle rising fizz bubbles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-80 overflow-hidden">
          {BUBBLES.map((b, idx) => (
            <span
              key={idx}
              style={{
                left: b.left,
                width: `${b.size}px`,
                height: `${b.size}px`,
                ['--bubble-duration' as string]: b.duration,
                ['--bubble-delay' as string]: b.delay,
              }}
              className="animate-bubble absolute bottom-2 rounded-full border border-[#FFF3E8]/55 bg-white/[0.08]"
            />
          ))}
        </div>

        {/* Top Directory */}
        <ScrollReveal variant="up" className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-12 gap-10">
          <div className="col-span-2 sm:col-span-3 lg:col-span-5 flex flex-col items-start gap-4">
            <img
              src="/assets/colanext/logo.png"
              alt="ColaNext Official Logo"
              loading="lazy"
              decoding="async"
              className="w-28 md:w-32 h-auto object-contain drop-shadow-lg"
            />
            <p className="text-sm text-[#FFF3E8]/80 max-w-xs leading-relaxed">
              Proudly local, unapologetically fizzy. Bold refreshment poured ice-cold across Pakistan.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display font-black text-xl mb-4">Shop</h3>
            <ul className="space-y-2.5 text-sm text-[#FFF3E8]/85">
              <li>
                <a href="#shop" className="hover:text-white transition-colors">
                  All products
                </a>
              </li>
              <li>
                <a href="#flavors" className="hover:text-white transition-colors">
                  Flavor showcase
                </a>
              </li>
              <li>
                <a href="#shop" className="hover:text-white transition-colors">
                  Trio bundles
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display font-black text-xl mb-4">Company</h3>
            <ul className="space-y-2.5 text-sm text-[#FFF3E8]/85">
              <li>
                <a href="#ingredients" className="hover:text-white transition-colors">
                  Ingredients
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTeams}
                  className="hover:text-white transition-colors"
                >
                  Wholesale
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="hover:text-white transition-colors"
                >
                  Support
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display font-black text-xl mb-4">Stay in touch</h3>
            <ul className="space-y-2.5 text-sm text-[#FFF3E8]/85">
              {['Instagram', 'TikTok', 'Facebook', 'YouTube'].map((network) => (
                <li key={network}>
                  <a
                    href="#top"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenContact();
                    }}
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    {network}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-75" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        {/* Colossal Wordmark + Copyright */}
        <ScrollReveal variant="scale" delayMs={100} className="relative z-10 max-w-[1440px] w-full mx-auto pt-12 sm:pt-16 md:pt-24">
          <div className="font-display font-black text-[#FFF3E8] tracking-[-0.04em] leading-[0.84] text-[clamp(3rem,16.5vw,18rem)] select-none text-center whitespace-nowrap">
            ColaNext
            <sup className="text-[0.22em] font-sans font-bold align-super ml-0.5 sm:ml-1 opacity-90">®</sup>
          </div>
          <p className="mt-7 sm:mt-8 text-center text-xs text-[#FFF3E8]/85">
            Crafted bold · Served ice-cold
          </p>
          <p className="mt-4 pt-4 border-t border-[#FFF3E8]/15 text-center text-xs font-medium tracking-wide text-[#FFF3E8]/85">
            Created by MetaSync Digital
          </p>
        </ScrollReveal>
      </footer>
    </>
  );
}
