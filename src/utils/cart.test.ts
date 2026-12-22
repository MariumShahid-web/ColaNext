import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addOrIncrementItem,
  updateItemQuantity,
  countCartItems,
  calculateTotals,
  getPackPrice,
  validateEmail,
  validateCheckoutForm,
  FREE_DELIVERY_THRESHOLD_PKR,
  STANDARD_DELIVERY_FEE_PKR,
} from './cart';

const sampleItem = {
  productId: 'cola-next',
  name: 'Cola Next',
  volumeLabel: '330ml',
  image: '/assets/aistudio/image_f978ab92.png',
  cardBg: '#F4DFDF',
  packSize: '12-pack' as const,
  unitPricePkr: 1320,
};

test('getPackPrice computes rounded pack prices', () => {
  assert.equal(getPackPrice(1320, '12-pack'), 1320);
  assert.equal(getPackPrice(1320, '6-pack'), 730);
  assert.equal(getPackPrice(1320, '24-pack'), 2440);
});

test('addOrIncrementItem merges identical product+pack entries', () => {
  const once = addOrIncrementItem([], sampleItem, 1);
  assert.equal(once.length, 1);
  assert.equal(once[0].quantity, 1);

  const twice = addOrIncrementItem(once, sampleItem, 2);
  assert.equal(twice.length, 1);
  assert.equal(twice[0].quantity, 3);
  assert.equal(countCartItems(twice), 3);

  const diffPack = addOrIncrementItem(twice, { ...sampleItem, packSize: '6-pack', unitPricePkr: 730 }, 1);
  assert.equal(diffPack.length, 2);
  assert.equal(countCartItems(diffPack), 4);
});

test('updateItemQuantity removes item at zero', () => {
  const items = addOrIncrementItem([], sampleItem, 2);
  const dec = updateItemQuantity(items, 'cola-next:12-pack', 1);
  assert.equal(dec[0].quantity, 1);
  const removed = updateItemQuantity(dec, 'cola-next:12-pack', 0);
  assert.equal(removed.length, 0);
});

test('calculateTotals handles subscription discount and free delivery threshold', () => {
  const one = addOrIncrementItem([], sampleItem, 1);
  const tOne = calculateTotals(one, false);
  assert.equal(tOne.subtotalPkr, 1320);
  assert.equal(tOne.discountPkr, 0);
  assert.equal(tOne.deliveryFeePkr, STANDARD_DELIVERY_FEE_PKR);
  assert.equal(tOne.remainingForFreeDeliveryPkr, FREE_DELIVERY_THRESHOLD_PKR - 1320);
  assert.equal(tOne.totalPkr, 1570);

  const two = addOrIncrementItem([], sampleItem, 2);
  const tTwo = calculateTotals(two, false);
  assert.equal(tTwo.subtotalPkr, 2640);
  assert.equal(tTwo.deliveryFeePkr, 0);
  assert.equal(tTwo.totalPkr, 2640);

  const tSub = calculateTotals(two, true);
  assert.equal(tSub.discountPkr, Math.round(2640 * 0.15));
  assert.equal(tSub.discountedSubtotalPkr, 2640 - Math.round(2640 * 0.15));
  assert.equal(tSub.deliveryFeePkr, STANDARD_DELIVERY_FEE_PKR);
});

test('validateEmail rejects blank and malformed addresses', () => {
  assert.ok(validateEmail(''));
  assert.ok(validateEmail('not-an-email'));
  assert.equal(validateEmail('hello@colanext.com'), null);
});

test('validateCheckoutForm catches missing fields and accepts valid input', () => {
  const bad = validateCheckoutForm({ customerName: 'A', phone: '123', address: 'Hi', city: '' });
  assert.ok(bad.customerName);
  assert.ok(bad.phone);
  assert.ok(bad.address);
  assert.ok(bad.city);

  const good = validateCheckoutForm({
    customerName: 'Ayesha Khan',
    phone: '0300-1234567',
    address: '42 Clifton Block 5',
    city: 'Karachi',
  });
  assert.equal(Object.keys(good).length, 0);
});
