import { useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { PACK_MULTIPLIERS, PackSize, Product } from '../data/products';
import { formatPkr, getPackPrice } from '../utils/cart';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, packSize: PackSize, qty: number) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [packSize, setPackSize] = useState<PackSize>('12-pack');
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const unitPrice = getPackPrice(product.basePricePkr, packSize);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <button
        type="button"
        aria-label="Close product details"
        onClick={onClose}
        className="animate-backdrop-in absolute inset-0 bg-[#2C0C18]/55 backdrop-blur-[2px]"
      />
      <div className="animate-modal-in relative z-10 w-full max-w-4xl bg-[#FCFCFC] text-[#2C0C18] rounded-sm shadow-2xl flex flex-col md:grid md:grid-cols-2 max-h-[90svh] overflow-y-auto md:overflow-hidden">
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-sm bg-[#FCFCFC]/90 flex items-center justify-center hover:bg-[#E8E3DE] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image Stage */}
        <div
          style={{ backgroundColor: product.cardBg }}
          className="p-6 sm:p-8 md:p-12 flex items-center justify-center min-h-[210px] sm:min-h-[260px] shrink-0"
        >
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className={`w-full max-w-[200px] sm:max-w-[260px] md:max-w-[280px] aspect-square object-contain ${
              product.useMultiply
                ? 'mix-blend-multiply'
                : 'drop-shadow-[0_22px_34px_rgba(44,12,24,0.28)]'
            } ${product.imageClass ?? ''}`}
          />
        </div>

        {/* Right Details */}
        <div className="p-5 sm:p-6 md:p-9 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:overflow-y-auto flex flex-col justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#2C0C18]/60">
              {product.category} · {product.volumeLabel}
            </p>
            <h2 className="font-display font-black text-3xl md:text-4xl mt-1 leading-tight">
              {product.name}
            </h2>
            <p className="text-lg font-bold tabular-nums mt-2 text-[#C4061C]">
              {formatPkr(unitPrice)}
            </p>
            <p className="mt-4 text-sm text-[#2C0C18]/75 leading-relaxed">
              {product.description}
            </p>

            {/* Quick Nutrition Strip */}
            <div className="mt-5 grid grid-cols-3 gap-3 py-3 border-y border-[#2C0C18]/12 text-xs">
              <div>
                <span className="block text-[#2C0C18]/55">Calories</span>
                <span className="font-bold tabular-nums">{product.calories}</span>
              </div>
              <div>
                <span className="block text-[#2C0C18]/55">Sugar</span>
                <span className="font-bold tabular-nums">{product.sugar}</span>
              </div>
              <div>
                <span className="block text-[#2C0C18]/55">Caffeine</span>
                <span className="font-bold tabular-nums">{product.caffeine}</span>
              </div>
            </div>

            {/* Pack Size */}
            <div className="mt-5">
              <p className="text-xs font-semibold mb-2">Select Pack Size</p>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(PACK_MULTIPLIERS) as PackSize[]).map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setPackSize(size)}
                    className={`py-2.5 text-xs font-semibold rounded-sm border transition-colors ${
                      packSize === size
                        ? 'bg-[#2C0C18] text-[#FFF3E8] border-[#2C0C18]'
                        : 'border-[#2C0C18]/20 text-[#2C0C18] hover:border-[#2C0C18]'
                    }`}
                  >
                    {PACK_MULTIPLIERS[size].label}
                  </button>
                ))}
              </div>
            </div>

            {/* Ingredients */}
            <div className="mt-5">
              <p className="text-xs font-semibold mb-2">Ingredients</p>
              <ul className="text-xs text-[#2C0C18]/70 space-y-1">
                {product.ingredients.map((ing) => (
                  <li key={ing}>· {ing}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Quantity + Add CTA */}
          <div className="flex items-center gap-3 pt-2">
            <div className="inline-flex items-center border border-[#2C0C18]/20 rounded-sm h-12">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-full flex items-center justify-center hover:bg-[#E8E3DE]"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center text-sm font-semibold tabular-nums">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-full flex items-center justify-center hover:bg-[#E8E3DE]"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, packSize, qty);
                setQty(1);
                onClose();
              }}
              className="flex-1 h-12 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-sm font-semibold hover:bg-[#C4061C] transition-colors tabular-nums"
            >
              Add to Cart — {formatPkr(unitPrice * qty)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
