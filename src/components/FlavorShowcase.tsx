import { MouseEvent, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { PACK_MULTIPLIERS, PackSize, Product, SHOWCASE_FLAVORS } from '../data/products';
import { formatPkr, getPackPrice } from '../utils/cart';

interface FlavorShowcaseProps {
  onAddToCart: (product: Product, packSize: PackSize) => void;
  onOpenProduct: (product: Product) => void;
}

export function FlavorShowcase({ onAddToCart, onOpenProduct }: FlavorShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [packSize, setPackSize] = useState<PackSize>('12-pack');
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const active = SHOWCASE_FLAVORS[activeIndex];
  const price = getPackPrice(active.basePricePkr, packSize);

  const prev = () =>
    setActiveIndex((i) => (i - 1 + SHOWCASE_FLAVORS.length) % SHOWCASE_FLAVORS.length);
  const next = () => setActiveIndex((i) => (i + 1) % SHOWCASE_FLAVORS.length);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMouse({ x: nx, y: ny });
  };

  return (
    <section
      id="flavors"
      aria-label={active.name}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMouse({ x: 0, y: 0 })}
      style={{ backgroundColor: active.showcaseBg, color: active.showcaseText }}
      className="relative min-h-[100svh] w-full scroll-mt-16 transition-colors duration-700 flex flex-col justify-between overflow-hidden py-16 sm:py-24 md:py-28 px-4 sm:px-5 md:px-10"
    >
      {/* Crossfading Official Full-Bleed Splash Backgrounds */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {SHOWCASE_FLAVORS.map((flavor, idx) =>
          flavor.showcaseBgImage ? (
            <img
              key={flavor.id}
              src={flavor.showcaseBgImage}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                idx === activeIndex ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
              style={{ transitionProperty: 'opacity, transform' }}
            />
          ) : null
        )}
        {/* Special radiating splash behind Cola Next flagship */}
        {!active.showcaseBgImage && (
          <img
            src="/assets/colanext/water_splash.webp"
            alt=""
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] max-w-[95vw] opacity-25 mix-blend-screen"
          />
        )}
        {/* Contrast scrim so cream typography stays crisp & legible over bright splash photography */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            active.scrimClass ?? 'bg-black/35'
          }`}
        />
      </div>

      {/* Floating Official Cutout Ice, Fruit & Leaf Props (Mouse-Reactive, hidden on narrow phones so text & tabs stay unobstructed) */}
      <div aria-hidden="true" className="hidden sm:block pointer-events-none absolute inset-0 overflow-hidden z-[5]">
        {active.floatingProps?.map((prop, i) => (
          <div
            key={`${active.id}-${i}`}
            style={{
              transform: `translate3d(${mouse.x * prop.parallaxFactor}px, ${
                mouse.y * (prop.parallaxFactor * 0.7)
              }px, 0)`,
            }}
            className={`absolute transition-transform duration-300 ease-out ${prop.className}`}
          >
            <img
              src={prop.src}
              alt={prop.alt}
              style={{
                ['--float-duration' as string]: prop.duration,
                ['--float-delay' as string]: prop.delay,
              }}
              className={`w-full h-auto object-contain ${prop.animClass}`}
            />
          </div>
        ))}
      </div>

      {/* Top Flavor Switcher Tabs */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <div
          className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
          role="tablist"
          aria-label="Choose a flavor"
        >
          {SHOWCASE_FLAVORS.map((flavor, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={flavor.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(idx)}
                className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold rounded-sm transition-all whitespace-nowrap shrink-0 backdrop-blur-sm ${
                  isSelected
                    ? 'bg-[#FFF3E8] text-[#2C0C18] shadow-md'
                    : 'bg-black/25 text-[#FFF3E8]/95 hover:bg-black/40 border border-white/15'
                }`}
              >
                {flavor.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous flavor"
            className="w-10 h-10 rounded-sm bg-black/20 backdrop-blur-sm border border-[#FFF3E8]/35 flex items-center justify-center hover:bg-[#FFF3E8] hover:text-[#2C0C18] transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next flavor"
            className="w-10 h-10 rounded-sm bg-black/20 backdrop-blur-sm border border-[#FFF3E8]/35 flex items-center justify-center hover:bg-[#FFF3E8] hover:text-[#2C0C18] transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Center Stage: Story + Tall Official Chilled Bottle + Nutrition Facts */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 my-8">
        {/* Left Flavor Story */}
        <div
          key={`story-${active.id}`}
          className="lg:col-span-4 flex flex-col gap-5 order-2 lg:order-1 animate-fade-slide-up"
        >
          <p className="text-xs font-semibold tracking-wide" style={{ color: active.showcaseMuted }}>
            {active.category} · {active.volumeLabel}
          </p>
          <h2 className="font-display font-black text-[clamp(2.6rem,5.2vw,4.6rem)] leading-[0.95] tracking-[-0.02em] text-balance drop-shadow-sm">
            {active.name}
          </h2>
          <p
            className="text-base md:text-lg leading-relaxed max-w-sm font-medium"
            style={{ color: active.showcaseMuted }}
          >
            {active.description}
          </p>

          {/* Tasting Notes */}
          <div
            className="flex flex-wrap items-center gap-2 text-xs font-semibold pt-1"
            style={{ color: active.showcaseMuted }}
          >
            {active.notes.map((note, idx) => (
              <span key={note} className="inline-flex items-center gap-2">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{note}</span>
              </span>
            ))}
          </div>

          {/* Pack size selector */}
          <div className="flex items-center gap-2 pt-2">
            {(Object.keys(PACK_MULTIPLIERS) as PackSize[]).map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setPackSize(size)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-all whitespace-nowrap shrink-0 backdrop-blur-sm ${
                  packSize === size
                    ? 'bg-[#FFF3E8] text-[#2C0C18] scale-[1.03]'
                    : 'bg-black/20 border border-[#FFF3E8]/35 text-[#FFF3E8] hover:bg-white/15'
                }`}
              >
                {PACK_MULTIPLIERS[size].label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onAddToCart(active, packSize)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-sm bg-[#FFF3E8] text-[#2C0C18] text-sm font-bold hover:bg-white hover:-translate-y-0.5 active:translate-y-0 transition-all whitespace-nowrap tabular-nums shadow-lg"
            >
              <Plus className="w-4 h-4" />
              Add to Cart — {formatPkr(price)}
            </button>
            <button
              type="button"
              onClick={() => onOpenProduct(active)}
              className="text-sm font-semibold underline underline-offset-4 hover:opacity-80 transition-opacity whitespace-nowrap"
            >
              Full details
            </button>
          </div>
        </div>

        {/* Center Dramatic Product Stage: Tall official transparent bottle with liftFromTop */}
        <div className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2">
          <div
            key={`stage-${active.id}`}
            style={{
              transform: `translate3d(${mouse.x * 12}px, ${mouse.y * 8}px, 0)`,
            }}
            className="relative w-full max-w-[320px] sm:max-w-[360px] h-[300px] sm:h-[430px] lg:h-[510px] flex items-center justify-center transition-transform duration-300 ease-out"
          >
            {/* Subtle backlit halo behind the chilled bottle */}
            <div
              aria-hidden="true"
              className="absolute w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-white/18 blur-3xl"
            />
            <div className="animate-lift-from-top h-full flex items-center justify-center">
              <img
                src={active.bottleImage ?? active.image}
                alt={`${active.name} ${active.volumeLabel}`}
                className="relative z-10 h-full w-auto object-contain animate-bob-soft drop-shadow-[0_32px_48px_rgba(0,0,0,0.45)]"
              />
            </div>
          </div>
        </div>

        {/* Right Nutrition Facts Column */}
        <div
          key={`stats-${active.id}`}
          className="lg:col-span-3 order-3 grid grid-cols-3 lg:flex lg:flex-col justify-between gap-3 sm:gap-6 border-t lg:border-t-0 lg:border-l border-[#FFF3E8]/30 pt-5 lg:pt-0 lg:pl-8 animate-fade-in-right"
        >
          <div>
            <p className="text-[11px] sm:text-xs font-medium" style={{ color: active.showcaseMuted }}>
              Energy
            </p>
            <p className="font-display font-black text-2xl sm:text-3xl md:text-4xl mt-1 tabular-nums">
              {active.calories}
            </p>
          </div>
          <div>
            <p className="text-[11px] sm:text-xs font-medium" style={{ color: active.showcaseMuted }}>
              Sugar
            </p>
            <p className="font-display font-black text-2xl sm:text-3xl md:text-4xl mt-1 tabular-nums">
              {active.sugar}
            </p>
          </div>
          <div>
            <p className="text-[11px] sm:text-xs font-medium" style={{ color: active.showcaseMuted }}>
              Caffeine
            </p>
            <p className="font-display font-black text-2xl sm:text-3xl md:text-4xl mt-1 tabular-nums">
              {active.caffeine}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom counter */}
      <div
        className="relative z-20 max-w-[1440px] w-full mx-auto flex items-center justify-between text-xs font-semibold tabular-nums"
        style={{ color: active.showcaseMuted }}
      >
        <span>
          0{activeIndex + 1} / 0{SHOWCASE_FLAVORS.length}
        </span>
        <span>{active.tagline}</span>
      </div>
    </section>
  );
}
