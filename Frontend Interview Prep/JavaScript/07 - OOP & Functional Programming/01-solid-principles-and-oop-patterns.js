/**
 * Topic: Hard #Private Encapsulation, Composition Mixins & Strategy Pattern (OCP/DIP)
 * Run: node 01-solid-principles-and-oop-patterns.js
 */
"use strict";

// 1. Hard #private field encapsulation
class BankAccount {
  #balance = 0;
  constructor(initial = 0) {
    this.#balance = initial;
  }
  deposit(amount) {
    if (amount <= 0) throw new Error("Amount must be positive");
    this.#balance += amount;
  }
  get balance() {
    return this.#balance;
  }
}

// 2. Open/Closed + Strategy Pattern (no if/else modification needed for new tiers)
const DISCOUNT_STRATEGIES = {
  none: (price) => price,
  silver: (price) => price * 0.9,
  gold: (price) => price * 0.8,
};

function createCheckout(pricingStrategy = DISCOUNT_STRATEGIES.none) {
  return (items) => {
    const subtotal = items.reduce((sum, x) => sum + x, 0);
    return Number(pricingStrategy(subtotal).toFixed(2));
  };
}

// 3. Composition over deep inheritance
const withTimestamp = (state) => ({ ...state, createdAt: "2026-12-29" });
const withId = (state, id) => ({ ...state, id });
const createAuditEvent = (id, msg) => withTimestamp(withId({ msg }, id));

// --- Tests ---
const acc = new BankAccount(100);
acc.deposit(50);
console.log("Private balance:", acc.balance, "keys:", Object.keys(acc)); // 150 []

const goldCheckout = createCheckout(DISCOUNT_STRATEGIES.gold);
console.log("Gold total:", goldCheckout([50, 50])); // 80
console.log("Composed event:", createAuditEvent(1, "Login"));
