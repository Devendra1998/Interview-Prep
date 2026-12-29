/**
 * Topic: Node Native Test Runner (`node:test`) + Role-Based Query Priority Model
 * Run: node 01-testing-trophy-and-rtl-queries.test.js
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");

// Pure price calculator tested by observable input/output behavior
function calculateDiscountedTotal(items, couponPct = 0) {
  if (couponPct < 0 || couponPct > 100) throw new RangeError("Invalid coupon");
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  return Number((subtotal * (1 - couponPct / 100)).toFixed(2));
}

test("applies valid percentage coupon cleanly", () => {
  const total = calculateDiscountedTotal([{ price: 50, qty: 2 }], 15);
  assert.equal(total, 85);
});

test("rejects out-of-range coupon percentage", () => {
  assert.throws(() => calculateDiscountedTotal([{ price: 10, qty: 1 }], 120), RangeError);
});
