import { PACK_MULTIPLIERS, PackSize } from '../data/products';

export const FREE_DELIVERY_THRESHOLD_PKR = 2500;
export const STANDARD_DELIVERY_FEE_PKR = 250;
export const SUBSCRIPTION_DISCOUNT_RATE = 0.15;

export interface CartItem {
  key: string; // `${productId}:${packSize}`
  productId: string;
  name: string;
  volumeLabel: string;
  image: string;
  cardBg: string;
  packSize: PackSize;
  unitPricePkr: number;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  items: CartItem[];
  isSubscription: boolean;
  totalPkr: number;
  paymentMethod: 'Cash on Delivery';
}

export interface CheckoutFormInput {
  customerName: string;
  phone: string;
  address: string;
  city: string;
}

export function getPackPrice(basePricePkr: number, packSize: PackSize): number {
  const factor = PACK_MULTIPLIERS[packSize].factor;
  return Math.round((basePricePkr * factor) / 10) * 10;
}

export function formatPkr(amount: number): string {
  return `Rs. ${Math.round(amount).toLocaleString('en-US')}`;
}

export function addOrIncrementItem(
  items: CartItem[],
  incoming: Omit<CartItem, 'key' | 'quantity'>,
  addQty = 1
): CartItem[] {
  if (addQty <= 0) return items;
  const key = `${incoming.productId}:${incoming.packSize}`;
  const existing = items.find((i) => i.key === key);
  if (existing) {
    return items.map((i) =>
      i.key === key ? { ...i, quantity: i.quantity + addQty } : i
    );
  }
  return [...items, { ...incoming, key, quantity: addQty }];
}

export function updateItemQuantity(
  items: CartItem[],
  key: string,
  nextQty: number
): CartItem[] {
  if (nextQty <= 0) {
    return items.filter((i) => i.key !== key);
  }
  return items.map((i) => (i.key === key ? { ...i, quantity: nextQty } : i));
}

export function countCartItems(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}

export function calculateTotals(items: CartItem[], isSubscription: boolean) {
  const subtotalPkr = items.reduce((sum, i) => sum + i.unitPricePkr * i.quantity, 0);
  const discountPkr = isSubscription
    ? Math.round(subtotalPkr * SUBSCRIPTION_DISCOUNT_RATE)
    : 0;
  const discountedSubtotalPkr = subtotalPkr - discountPkr;
  const deliveryFeePkr =
    items.length === 0 || discountedSubtotalPkr >= FREE_DELIVERY_THRESHOLD_PKR
      ? 0
      : STANDARD_DELIVERY_FEE_PKR;
  const remainingForFreeDeliveryPkr = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD_PKR - discountedSubtotalPkr
  );
  const totalPkr = discountedSubtotalPkr + deliveryFeePkr;
  return {
    subtotalPkr,
    discountPkr,
    discountedSubtotalPkr,
    deliveryFeePkr,
    remainingForFreeDeliveryPkr,
    totalPkr,
  };
}

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return 'Please enter your email address.';
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
  if (!ok) return 'Please enter a valid email address.';
  return null;
}

export function validateCheckoutForm(input: CheckoutFormInput): Record<string, string> {
  const errors: Record<string, string> = {};
  if (input.customerName.trim().length < 2) {
    errors.customerName = 'Please enter your full name.';
  }
  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10) {
    errors.phone = 'Enter a valid phone number (at least 10 digits).';
  }
  if (input.address.trim().length < 6) {
    errors.address = 'Please enter a complete delivery street address.';
  }
  if (input.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }
  return errors;
}

export function generateOrderId(seedNumber = 1042): string {
  return `CN-${seedNumber}`;
}
