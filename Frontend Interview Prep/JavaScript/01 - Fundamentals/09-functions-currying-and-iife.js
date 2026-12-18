/**
 * Topic: Functions, Currying, IIFE & Strict Mode
 * Run: node 09-functions-currying-and-iife.js
 */
"use strict";

// Q1: Classic interview question - Infinite Currying: sum(1)(2)(3)(4)()
console.log("--- Q1: Infinite Currying ---");
function sum(a) {
  return function (b) {
    if (b === undefined) return a;
    return sum(a + b);
  };
}
console.log("sum(1)(2)(3)(4)():", sum(1)(2)(3)(4)()); // 10

// Q2: Generic curry(fn) for fixed-arity functions
console.log("\n--- Q2: Generic curry(fn) ---");
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function (...nextArgs) {
      return curried.apply(this, args.concat(nextArgs));
    };
  };
}
const multiply = (a, b, c) => a * b * c;
const curriedMultiply = curry(multiply);
console.log("curriedMultiply(2)(3)(4):", curriedMultiply(2)(3)(4));   // 24
console.log("curriedMultiply(2, 3)(4):", curriedMultiply(2, 3)(4)); // 24

// Q3: IIFE & `arguments` vs arrow function
console.log("\n--- Q3: IIFE & arguments ---");
const moduleResult = (function (prefix) {
  const hidden = "secret-token";
  return `${prefix}:${hidden.length}`;
})("APP");
console.log("IIFE result:", moduleResult); // "APP:12"

function outer() {
  const arrow = () => Array.from(arguments); // borrows `arguments` from `outer`!
  return arrow(99);
}
console.log("Arrow borrows outer arguments:", outer(1, 2, 3)); // [1, 2, 3]
