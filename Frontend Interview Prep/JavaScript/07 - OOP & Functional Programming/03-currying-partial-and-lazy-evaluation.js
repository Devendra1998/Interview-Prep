/**
 * Topic: Generic Arity Curry, Partial Application & Lazy Generator Pipeline
 * Run: node 03-currying-partial-and-lazy-evaluation.js
 */
"use strict";

function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args);
    return (...more) => curried.apply(this, [...args, ...more]);
  };
}

function partial(fn, ...preset) {
  return function (...rest) {
    return fn.apply(this, [...preset, ...rest]);
  };
}

// Lazy generator sequence avoiding intermediate array allocations
function* lazyFilter(iterable, pred) {
  for (const x of iterable) if (pred(x)) yield x;
}
function* lazyMap(iterable, fn) {
  for (const x of iterable) yield fn(x);
}
function take(iterable, limit) {
  const out = [];
  for (const x of iterable) {
    out.push(x);
    if (out.length === limit) break;
  }
  return out;
}

// --- Tests ---
const sum3 = (a, b, c) => a + b + c;
const cSum = curry(sum3);
console.log("Curry variants:", cSum(1)(2)(3), cSum(1, 2)(3)); // 6 6

const logWithPrefix = (prefix, msg) => `${prefix}: ${msg}`;
const warn = partial(logWithPrefix, "[WARN]");
console.log(warn("Low disk")); // '[WARN]: Low disk'

let stepsRun = 0;
function* range(n) {
  for (let i = 1; i <= n; i++) {
    stepsRun++;
    yield i;
  }
}
const firstThreeEvensSquared = take(
  lazyMap(
    lazyFilter(range(1_000_000), (x) => x % 2 === 0),
    (x) => x * x
  ),
  3
);
console.log("Lazy result:", firstThreeEvensSquared, "steps pulled out of 1M:", stepsRun); // [4, 16, 36], 6
