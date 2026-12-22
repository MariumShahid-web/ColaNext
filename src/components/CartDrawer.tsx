import { FormEvent, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X, CheckCircle2 } from 'lucide-react';
import { PACK_MULTIPLIERS } from '../data/products';
import {
  CartItem,
  FREE_DELIVERY_THRESHOLD_PKR,
  OrderRecord,
  calculateTotals,
  formatPkr,
  generateOrderId,
  validateCheckoutForm,
} from '../utils/cart';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  isSubscription: boolean;
  nextOrderSeed: number;
  onClose: () => void;
  onToggleSubscription: () => void;
  onUpdateQty: (key: string, nextQty: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
}

export function CartDrawer({
  isOpen,
  items,
  isSubscription,
  nextOrderSeed,
  onClose,
  onToggleSubscription,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (!isOpen) return null;

  const totals = calculateTotals(items, isSubscription);
  const progressPct = Math.min(
    100,
    Math.round((totals.discountedSubtotalPkr / FREE_DELIVERY_THRESHOLD_PKR) * 100)
  );

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
    }
    onClose();
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm({ customerName, phone, address, city });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const order: OrderRecord = {
      id: generateOrderId(nextOrderSeed),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      items: [...items],
      isSubscription,
      totalPkr: totals.totalPkr,
      paymentMethod: 'Cash on Delivery',
    };
    setConfirmedOrder(order);
    onPlaceOrder(order);
    setStep('confirmed');
    setCustomerName('');
    setPhone('');
    setAddress('');
    setCity('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart"
        onClick={handleClose}
        className="animate-backdrop-in absolute inset-0 bg-[#2C0C18]/50 backdrop-blur-[2px]"
      />

      {/* Slide-over Panel */}
      <div className="animate-drawer-in relative z-10 w-full max-w-[440px] bg-[#FCFCFC] text-[#2C0C18] h-full shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#2C0C18]/12 flex items-center justify-between">
          <h2 className="font-display font-black text-2xl">
            {step === 'bag' && 'Your Bag'}
            {step === 'checkout' && 'Checkout'}
            {step === 'confirmed' && 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping cart"
            className="w-9 h-9 rounded-sm flex items-center justify-center hover:bg-[#E8E3DE] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="flex flex-col items-start gap-5 py-6">
              <div className="w-12 h-12 rounded-full bg-[#D8F0DE] text-[#0E7F3A] flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0E7F3A] mb-1">
                  Order #{confirmedOrder.id} Confirmed — Preparing Shipment
                </p>
                <h3 className="font-display font-black text-3xl leading-tight">
                  Thanks, {confirmedOrder.customerName.split(' ')[0]}.
                </h3>
                <p className="mt-2 text-sm text-[#2C0C18]/75 leading-relaxed">
                  We will deliver your chilled ColaNext order to {confirmedOrder.address}, {confirmedOrder.city}. Payment method: Cash on Delivery.
                </p>
              </div>
              <div className="w-full bg-[#F4F2F0] rounded-sm p-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between text-xs text-[#2C0C18]/60 pb-2 border-b border-[#2C0C18]/10">
                  <span>Receipt Summary</span>
                  <span>{confirmedOrder.createdAt}</span>
                </div>
                {confirmedOrder.items.map((item) => (
                  <div key={item.key} className="flex items-center justify-between gap-2">
                    <span className="truncate">
                      {item.quantity}× {item.name} ({PACK_MULTIPLIERS[item.packSize].label})
                    </span>
                    <span className="tabular-nums font-medium shrink-0">
                      {formatPkr(item.unitPricePkr * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between font-bold pt-2 border-t border-[#2C0C18]/10">
                  <span>Total Due (COD)</span>
                  <span className="tabular-nums">{formatPkr(confirmedOrder.totalPkr)}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3.5 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-sm font-semibold hover:bg-[#C4061C] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} noValidate className="space-y-4">
              <p className="text-xs text-[#2C0C18]/65 mb-2">
                Cash on Delivery · Orders dispatch within 24 hours.
              </p>

              <div>
                <label htmlFor="co-name" className="block text-xs font-semibold mb-1.5">
                  Full Name
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ayesha Khan"
                  className="w-full border border-[#2C0C18]/20 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C4061C]"
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-[#C4061C]">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label htmlFor="co-phone" className="block text-xs font-semibold mb-1.5">
                  Phone Number
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300-1234567"
                  className="w-full border border-[#2C0C18]/20 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C4061C]"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#C4061C]">{errors.phone}</p>
                )}
              </div>

              <div>
                <label htmlFor="co-address" className="block text-xs font-semibold mb-1.5">
                  Delivery Address
                </label>
                <textarea
                  id="co-address"
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House 14, Street 6, Gulberg III"
                  className="w-full border border-[#2C0C18]/20 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C4061C]"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-[#C4061C]">{errors.address}</p>
                )}
              </div>

              <div>
                <label htmlFor="co-city" className="block text-xs font-semibold mb-1.5">
                  City
                </label>
                <input
                  id="co-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Lahore"
                  className="w-full border border-[#2C0C18]/20 rounded-sm px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C4061C]"
                />
                {errors.city && (
                  <p className="mt-1 text-xs text-[#C4061C]">{errors.city}</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setStep('bag')}
                className="text-xs font-semibold underline underline-offset-4 text-[#2C0C18]/75 hover:text-[#2C0C18]"
              >
                Back to bag
              </button>
            </form>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16 gap-4">
              <div className="w-14 h-14 rounded-full bg-[#E8E3DE] flex items-center justify-center text-[#2C0C18]/65">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <p className="font-display font-bold text-xl">Your bag is empty</p>
                <p className="text-sm text-[#2C0C18]/65 mt-1 max-w-xs">
                  Add Cola Next, Fizup Next, Fizup Zero, or our Trio Pack to get started.
                </p>
              </div>
              <a
                href="#shop"
                onClick={handleClose}
                className="mt-2 px-6 py-3 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-sm font-semibold hover:bg-[#C4061C] transition-colors"
              >
                Browse Flavors
              </a>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Free Delivery Progress */}
              <div className="bg-[#F4F2F0] rounded-sm p-3.5">
                <p className="text-xs font-medium text-[#2C0C18]">
                  {totals.remainingForFreeDeliveryPkr === 0
                    ? 'You unlocked free chilled delivery.'
                    : `Add ${formatPkr(totals.remainingForFreeDeliveryPkr)} more for free delivery.`}
                </p>
                <div className="mt-2 h-1.5 w-full bg-[#2C0C18]/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#C4061C] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>

              {/* Subscribe & Save Toggle */}
              <div className="flex items-center justify-between gap-4 border border-[#2C0C18]/15 rounded-sm p-3.5">
                <div>
                  <p className="text-xs font-bold">Subscribe & Save 15%</p>
                  <p className="text-[11px] text-[#2C0C18]/65">
                    Monthly chilled restock. Cancel anytime.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={isSubscription}
                  aria-label="Toggle Subscribe and Save 15% discount"
                  onClick={onToggleSubscription}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                    isSubscription ? 'bg-[#0E7F3A]' : 'bg-[#2C0C18]/20'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                      isSubscription ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Item Rows */}
              <div className="divide-y divide-[#2C0C18]/12">
                {items.map((item) => (
                  <div key={item.key} className="py-4 flex gap-4">
                    <div
                      style={{ backgroundColor: item.cardBg }}
                      className="w-20 h-20 rounded-sm shrink-0 flex items-center justify-center p-2"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-contain ${
                          item.productId === 'variety-trio' ? 'mix-blend-multiply' : 'drop-shadow-sm'
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold truncate">{item.name}</h3>
                          <p className="text-xs text-[#2C0C18]/60">
                            {PACK_MULTIPLIERS[item.packSize].label} · {item.volumeLabel}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="text-[#2C0C18]/45 hover:text-[#C4061C] transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2">
                        <div className="inline-flex items-center border border-[#2C0C18]/20 rounded-sm">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, item.quantity - 1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#E8E3DE] transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.key, item.quantity + 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 flex items-center justify-center hover:bg-[#E8E3DE] transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-bold tabular-nums">
                          {formatPkr(item.unitPricePkr * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Totals & Primary CTA */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="px-5 sm:px-6 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] border-t border-[#2C0C18]/12 bg-[#FCFCFC] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#2C0C18]/75">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPkr(totals.subtotalPkr)}</span>
              </div>
              {totals.discountPkr > 0 && (
                <div className="flex justify-between text-[#0E7F3A] font-medium">
                  <span>Subscribe & Save (15%)</span>
                  <span className="tabular-nums">−{formatPkr(totals.discountPkr)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#2C0C18]/75">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {totals.deliveryFeePkr === 0 ? 'Free' : formatPkr(totals.deliveryFeePkr)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base pt-2 border-t border-[#2C0C18]/10">
                <span>Total</span>
                <span className="tabular-nums">{formatPkr(totals.totalPkr)}</span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3.5 rounded-sm bg-[#2C0C18] text-[#FFF3E8] text-sm font-semibold hover:bg-[#C4061C] transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="w-full py-3.5 rounded-sm bg-[#C4061C] text-[#FFF3E8] text-sm font-semibold hover:bg-[#2C0C18] transition-colors"
              >
                Place Order (Cash on Delivery)
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
