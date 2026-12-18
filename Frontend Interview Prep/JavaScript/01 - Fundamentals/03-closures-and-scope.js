/**
 * Topic: Scope, Closures & Lexical Environment
 * Run: node 03-closures-and-scope.js
 */

// Q1: Classic loop closure trap (`var` vs `let`)
console.log("--- Q1: var vs let in loops ---");
function createLoopCallbacks() {
  const varCallbacks = [];
  const letCallbacks = [];

  for (var i = 0; i < 3; i++) {
    varCallbacks.push(() => i);
  }
  for (let j = 0; j < 3; j++) {
    letCallbacks.push(() => j);
  }

  console.log("var callbacks:", varCallbacks.map((fn) => fn())); // [3, 3, 3]
  console.log("let callbacks:", letCallbacks.map((fn) => fn())); // [0, 1, 2]
}
createLoopCallbacks();

// Q2: Data encapsulation using closure (Private counter)
console.log("\n--- Q2: Private state with closure ---");
function createCounter(initial = 0) {
  let count = initial;
  return {
    increment: () => ++count,
    decrement: () => --count,
    value: () => count,
  };
}
const counter = createCounter(10);
console.log("increment:", counter.increment()); // 11
console.log("increment:", counter.increment()); // 12
console.log("decrement:", counter.decrement()); // 11
console.log("direct count property:", counter.count); // undefined

// Q3: Practical closure interview problem - `once(fn)`
console.log("\n--- Q3: once(fn) utility ---");
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
const initApp = once((env) => `Initialized in ${env}`);
console.log(initApp("prod")); // "Initialized in prod"
console.log(initApp("dev"));  // "Initialized in prod" (cached, not re-run)
