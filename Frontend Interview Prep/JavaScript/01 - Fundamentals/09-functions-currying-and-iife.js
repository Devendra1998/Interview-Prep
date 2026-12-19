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

// Q4: `fn.length` with default/rest params + multi-arg infinite currying
console.log("\n--- Q4: fn.length & Multi-Arg Infinite Currying ---");
function withDefaults(a, b = 10, ...rest) {
  return [a, b, rest];
}
console.log("withDefaults.length:", withDefaults.length); // 1 (counts only before first default/rest)

function sumMulti(...args) {
  const total = args.reduce((acc, n) => acc + n, 0);
  return function (...nextArgs) {
    if (nextArgs.length === 0) return total;
    return sumMulti(total, ...nextArgs);
  };
}
console.log("sumMulti(1)(2, 3)(4)():", sumMulti(1)(2, 3)(4)()); // 10

// Q5: `arguments` aliasing in strict mode vs sloppy mode
console.log("\n--- Q5: arguments Aliasing (Strict vs Sloppy) ---");
function strictArgsTest(a) {
  arguments[0] = 99;
  return a; // unlinked in strict mode -> 10
}
const sloppyArgsTest = new Function("a", "arguments[0] = 99; return a;");
console.log("strictArgsTest(10):", strictArgsTest(10)); // 10
console.log("sloppyArgsTest(10):", sloppyArgsTest(10)); // 99

// Q6: `writable: false` throws TypeError in strict mode (silent in sloppy mode)
console.log("\n--- Q6: Strict Mode Silent-Failure Trap ---");
const locked = {};
Object.defineProperty(locked, "x", { value: 10, writable: false });
try {
  locked.x = 20;
} catch (err) {
  console.log("Strict write to read-only prop:", err.name, "-", err.message); // TypeError
}
const sloppyWrite = new Function(
  "obj",
  "obj.x = 20; return obj.x;"
);
console.log("Sloppy write to read-only prop:", sloppyWrite(locked)); // 10 (silently ignored)
