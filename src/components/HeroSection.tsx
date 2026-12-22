import { FormEvent, MouseEvent, useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Product } from '../data/products';
import { formatPkr, validateEmail } from '../utils/cart';
import { ParallaxParticles } from './ParallaxParticles';

interface HeroSectionProps {
  varietyPack: Product;
  introDone: boolean;
  onQuickBuyVariety: () => void;
  onSelectVariety: () => void;
}

export function HeroSection({
  varietyPack,
  introDone,
  onQuickBuyVariety,
  onSelectVariety,
}: HeroSectionProps) {
  const [promoOpen, setPromoOpen] = useState(true);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) return;

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 900));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouse({ x: nx, y: ny });
  };

  const handleJoin = (e: FormEvent) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setJoined(true);
    setEmail('');
  };

  const headlineOffset = scrollY * 0.14;
  const discOffset = scrollY * -0.1;

  return (
    <section
      id="top"
      aria-label="Sip bold. Stay Next."
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      className="relative min-h-[100svh] w-full bg-[#E8E3DE] overflow-hidden flex flex-col justify-between pt-20 pb-8 md:pb-10"
    >
      {/* Floating ambient orbs and soda droplets */}
      <ParallaxParticles />

      {/* Main Hero Display Canvas */}
      <div className="relative flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-5 md:px-10 flex flex-col lg:flex-row items-center lg:items-center justify-center lg:justify-between gap-6 sm:gap-8 py-4 sm:py-6">
        {/* Giant Fraunces Display Headline with subtle scroll parallax */}
        <div
          style={{ transform: `translate3d(0, ${headlineOffset}px, 0)` }}
          className="relative z-10 w-full lg:w-[60%] select-none will-change-transform"
        >
          <h1 className="font-display font-black uppercase text-[#2C0C18] tracking-[-0.03em] leading-[0.88] text-[clamp(2.85rem,11.2vw,9.6rem)] text-balance">
            <span className={`block ${introDone ? 'animate-hero-line-1' : 'opacity-0'}`}>
              SIP BOLD.
            </span>
            <span className={`block ${introDone ? 'animate-hero-line-2' : 'opacity-0'}`}>
              STAY NEXT.
            </span>
          </h1>
          <div className={introDone ? 'animate-hero-copy' : 'opacity-0'}>
            <p className="mt-4 sm:mt-6 max-w-md text-sm sm:text-base md:text-lg text-[#2C0C18]/75 font-medium leading-relaxed">
              Classic cola bite, crisp lemon-lime fizz, juicy orange, ruby anaar, and chilled lychee — crafted locally and delivered ice-cold.
            </p>
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#shop"
                className="inline-flex items-center justify-center px-5 sm:px-7 py-3 sm:py-3.5 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#C4061C] hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                Shop All Flavors
              </a>
              <a
                href="#flavors"
                className="inline-flex items-center justify-center px-2 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-[#2C0C18] border-b border-[#2C0C18]/40 hover:border-[#C4061C] hover:text-[#C4061C] transition-colors whitespace-nowrap"
              >
                Explore the Lineup
              </a>
            </div>
          </div>
        </div>

        {/* Hero Product Stage: Official transparent ColaNext bottles + floating ice/fruit + splash */}
        <div
          style={{ transform: `translate3d(0, ${discOffset}px, 0)` }}
          className="relative w-full max-w-[460px] lg:max-w-[520px] lg:w-[40%] aspect-square flex items-center justify-center will-change-transform"
        >
          {/* Soft warm studio disc behind the bottles */}
          <div
            aria-hidden="true"
            className="absolute inset-6 md:inset-8 rounded-full bg-gradient-to-b from-[#F5EFEA] to-[#D9CFC6] shadow-[0_28px_70px_rgba(44,12,24,0.1)]"
          />

          {/* Official crisp water splash radiating behind bottles */}
          <img
            src="/assets/colanext/water_splash.webp"
            alt=""
            aria-hidden="true"
            style={{
              transform: `translate3d(${mouse.x * -10}px, ${mouse.y * -8}px, 0)`,
            }}
            className="pointer-events-none absolute w-[104%] sm:w-[115%] max-w-none opacity-70 transition-transform duration-300 ease-out"
          />

          {/* Ground contact shadow */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 inset-x-14 h-8 rounded-full bg-[#2C0C18]/22 blur-xl"
          />

          {/* Floating official ice cubes & fruit cutouts (colanext.com mouse parallax feel) */}
          <div
            style={{ transform: `translate3d(${mouse.x * -24}px, ${mouse.y * -18}px, 0)` }}
            className="pointer-events-none absolute top-[10%] left-[2%] z-20 transition-transform duration-300 ease-out"
          >
            <img
              src="/assets/colanext/ice1.png"
              alt=""
              aria-hidden="true"
              className="w-11 sm:w-16 md:w-20 animate-float-ice-lemon drop-shadow-lg"
            />
          </div>

          <div
            style={{ transform: `translate3d(${mouse.x * 28}px, ${mouse.y * -22}px, 0)` }}
            className="pointer-events-none absolute top-[14%] right-[0%] z-20 transition-transform duration-300 ease-out"
          >
            <img
              src="/assets/colanext/lemon_slice.png"
              alt=""
              aria-hidden="true"
              className="w-14 sm:w-20 md:w-24 animate-float-up-rotate drop-shadow-xl"
            />
          </div>

          <div
            style={{ transform: `translate3d(${mouse.x * 22}px, ${mouse.y * 20}px, 0)` }}
            className="pointer-events-none absolute bottom-[12%] right-[3%] z-20 transition-transform duration-300 ease-out"
          >
            <img
              src="/assets/colanext/ice2.png"
              alt=""
              aria-hidden="true"
              className="w-11 sm:w-16 md:w-20 animate-float-up drop-shadow-lg"
            />
          </div>

          <div
            style={{ transform: `translate3d(${mouse.x * -18}px, ${mouse.y * 16}px, 0)` }}
            className="pointer-events-none absolute bottom-[22%] left-[4%] z-20 transition-transform duration-300 ease-out"
          >
            <img
              src="/assets/colanext/orange_leaf.png"
              alt=""
              aria-hidden="true"
              className="w-8 sm:w-10 md:w-12 animate-float-ice-lemon drop-shadow-md"
            />
          </div>

          {/* Left bottle: Fizup Next */}
          <div
            style={{ transform: `translate3d(${mouse.x * -8}px, ${mouse.y * -5}px, 0)` }}
            className={`absolute left-[10%] bottom-[8%] h-[76%] z-[5] transition-transform duration-300 ease-out ${
              introDone ? 'animate-chill-from-right' : 'opacity-0'
            }`}
          >
            <img
              src="/assets/colanext/fizz_bottle.webp"
              alt="Fizup Next Lemon-Lime Bottle"
              className="h-full w-auto object-contain -rotate-8 drop-shadow-[0_18px_28px_rgba(14,127,58,0.28)]"
            />
          </div>

          {/* Right bottle: Rango Next */}
          <div
            style={{ transform: `translate3d(${mouse.x * 8}px, ${mouse.y * -5}px, 0)` }}
            className={`absolute right-[10%] bottom-[8%] h-[76%] z-[5] transition-transform duration-300 ease-out ${
              introDone ? 'animate-chill-from-right' : 'opacity-0'
            }`}
          >
            <img
              src="/assets/colanext/rango_bottle.webp"
              alt="Rango Next Orange Bottle"
              className="h-full w-auto object-contain rotate-8 drop-shadow-[0_18px_28px_rgba(216,94,0,0.3)]"
            />
          </div>

          {/* Center flagship bottle: Cola Next */}
          <div
            style={{ transform: `translate3d(${mouse.x * 12}px, ${mouse.y * 8}px, 0)` }}
            className={`relative z-10 h-[92%] mb-2 transition-transform duration-300 ease-out ${
              introDone ? 'animate-lift-from-top' : 'opacity-0'
            }`}
          >
            <img
              src="/assets/colanext/cola_bottle.webp"
              alt="Cola Next Classic Chilled Bottle"
              fetchPriority="high"
              decoding="async"
              className="h-full w-auto object-contain animate-bob-soft drop-shadow-[0_26px_42px_rgba(44,12,24,0.38)]"
            />
          </div>
        </div>
      </div>

      {/* Bottom bar: Animated Scroll Cue + Floating Quick-Buy & Promo Stack */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-5 md:px-10 flex items-end justify-between gap-4">
        <a
          href="#flavors"
          aria-label="Scroll down to flavors"
          className="hidden md:inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#2C0C18]/70 hover:text-[#C4061C] transition-colors mb-2"
        >
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#2C0C18]/25">
            <ChevronDown className="w-4 h-4 animate-scroll-down" />
          </span>
          <span>Scroll to explore</span>
        </a>

        <div className="w-full sm:w-[320px] flex flex-col gap-2 ml-auto">
          {/* Quick-Buy Variety Pack Card */}
          <div className="bg-[#F4F2F0] rounded-sm p-2.5 flex items-stretch gap-3 shadow-[0_10px_30px_rgba(44,12,24,0.08)]">
            <button
              type="button"
              onClick={onSelectVariety}
              aria-label="Inspect Next Trio Pack details"
              className="w-20 h-20 rounded-sm bg-[#FCE8D8] shrink-0 overflow-hidden flex items-center justify-center p-1"
            >
              <img
                src={varietyPack.image}
                alt="Cola Next, Fizup Next, and Rango Next Trio Bottles"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </button>
            <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
              <div className="flex items-start justify-between gap-2 text-xs">
                <button
                  type="button"
                  onClick={onSelectVariety}
                  className="font-semibold text-[#2C0C18] hover:text-[#C4061C] text-left truncate transition-colors"
                >
                  {varietyPack.name}
                </button>
                <span className="text-[#2C0C18]/60 whitespace-nowrap shrink-0">3 bottles</span>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold tabular-nums text-[#2C0C18]">
                  {formatPkr(varietyPack.basePricePkr)}
                </span>
                <button
                  type="button"
                  onClick={onQuickBuyVariety}
                  className="font-semibold text-[#2C0C18] hover:text-[#C4061C] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible 10% Off First Order Box */}
          {promoOpen && (
            <div className="bg-[#DFDAD5]/95 rounded-sm p-3.5 text-xs text-[#2C0C18]">
              <div className="flex items-start justify-between gap-3">
                <p className="font-medium leading-snug">
                  {joined
                    ? 'You are in. Check your inbox for 10% off code NEXT10.'
                    : 'Join ColaNext and enjoy 10% off your first order'}
                </p>
                <button
                  type="button"
                  onClick={() => setPromoOpen(false)}
                  className="text-[#2C0C18]/65 hover:text-[#2C0C18] shrink-0 font-medium"
                >
                  Close
                </button>
              </div>
              {!joined && (
                <form onSubmit={handleJoin} noValidate className="mt-4">
                  <div className="flex items-center justify-between gap-2 border-b border-[#2C0C18]/25 pb-1.5">
                    <label htmlFor="hero-promo-email" className="sr-only">
                      Your email address
                    </label>
                    <input
                      id="hero-promo-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="YOUR EMAIL ADDRESS"
                      className="bg-transparent w-full text-[11px] tracking-wide placeholder:text-[#2C0C18]/50 focus:outline-none text-[#2C0C18]"
                    />
                    <button
                      type="submit"
                      className="text-[11px] font-semibold text-[#2C0C18] hover:text-[#C4061C] shrink-0 transition-colors"
                    >
                      Submit
                    </button>
                  </div>
                  {error && (
                    <p className="mt-1.5 text-[11px] text-[#C4061C] font-medium">{error}</p>
                  )}
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
