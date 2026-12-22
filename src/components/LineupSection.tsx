import { useState } from 'react';
import { Plus } from 'lucide-react';
import { PackSize, Product } from '../data/products';
import { formatPkr } from '../utils/cart';
import { ScrollReveal } from './ScrollReveal';

interface LineupSectionProps {
  products: Product[];
  onAddToCart: (product: Product, packSize: PackSize) => void;
  onOpenProduct: (product: Product) => void;
}

type FilterKey = 'All' | 'Classic' | 'Fruit' | 'Lime' | 'Zero' | 'Bundle';

const FILTERS: Array<{ key: FilterKey; label: string }> = [
  { key: 'All', label: 'All' },
  { key: 'Classic', label: 'Classics' },
  { key: 'Fruit', label: 'Fruit' },
  { key: 'Lime', label: 'Citrus' },
  { key: 'Zero', label: 'Zero Sugar' },
  { key: 'Bundle', label: 'Bundles' },
];

export function LineupSection({
  products,
  onAddToCart,
  onOpenProduct,
}: LineupSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('All');

  const visibleProducts =
    activeFilter === 'All'
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <section
      id="shop"
      aria-label="Shop Flavours"
      className="bg-[#FCFCFC] text-[#2C0C18] scroll-mt-16 py-20 md:py-28 px-4 sm:px-5 md:px-10"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Section Heading matching template proportion */}
        <ScrollReveal
          variant="up"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 md:mb-12 items-end"
        >
          <div className="lg:col-span-4 text-xs font-semibold tracking-wide text-[#2C0C18]/65">
            {products.length} Official Flavours & Bundles
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-display font-black text-[clamp(2.1rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.02em] text-balance">
              Fresh fizz delivered monthly. Your fridge, fully ColaNext.
            </h2>
          </div>
        </ScrollReveal>

        {/* Clean Category Filter Bar */}
        <div
          className="flex flex-wrap items-center gap-2 mb-10"
          role="tablist"
          aria-label="Filter flavors by category"
        >
          {FILTERS.map((f) => {
            const isSelected = activeFilter === f.key;
            return (
              <button
                key={f.key}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(f.key)}
                className={`px-4 py-2 text-xs font-semibold rounded-sm transition-all whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-[#2C0C18] text-[#FFF3E8]'
                    : 'bg-[#F0ECE8] text-[#2C0C18]/80 hover:bg-[#E4DFDB]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-7">
          {visibleProducts.map((product, index) => (
            <ScrollReveal key={product.id} variant="up" delayMs={index * 70}>
              <article className="group flex flex-col h-full">
                {/* Pastel Backdrop Studio Card */}
                <div
                  style={{ backgroundColor: product.cardBg }}
                  className="relative aspect-[4/3.6] sm:aspect-[4/4.5] w-full rounded-sm overflow-hidden flex items-center justify-center px-6 pt-9 pb-7 transition-transform duration-300 group-hover:-translate-y-1"
                >
                  {product.badge && (
                    <span className="absolute top-3.5 left-3.5 text-[11px] font-semibold tracking-wide text-[#2C0C18]/75">
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    aria-label={`View details for ${product.name}`}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <img
                      src={product.image}
                      alt={`${product.name} ${product.volumeLabel}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1 ${
                        product.useMultiply
                          ? 'mix-blend-multiply'
                          : 'drop-shadow-[0_18px_28px_rgba(44,12,24,0.22)]'
                      } ${product.imageClass ?? ''}`}
                    />
                  </button>

                  {/* Quick Add button */}
                  <button
                    type="button"
                    onClick={() => onAddToCart(product, '12-pack')}
                    aria-label={`Add ${product.name} to cart`}
                    className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-xs font-semibold hover:bg-[#C4061C] transition-colors shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add
                  </button>
                </div>

                {/* Clean unboxed metadata row */}
                <div className="pt-4 flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="text-base font-bold text-[#2C0C18] hover:text-[#C4061C] text-left transition-colors"
                    >
                      {product.name}
                    </button>
                    <span className="text-xs text-[#2C0C18]/60 whitespace-nowrap shrink-0">
                      {product.volumeLabel}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="font-semibold tabular-nums text-[#2C0C18]">
                      {formatPkr(product.basePricePkr)}
                    </span>
                    <span className="text-xs text-[#2C0C18]/55">
                      {product.defaultPackLabel ?? '12 pack'}
                    </span>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
