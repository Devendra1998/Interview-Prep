/**
 * Topic: Event Loop, Microtasks & Macrotasks
 * Run: node 01-event-loop-order.js
 */

// Q1: Classic Sync vs Microtask vs Macrotask output order
console.log("--- Q1: Event Loop Order ---");
console.log("1: sync start");

setTimeout(() => {
  console.log("6: macrotask setTimeout 1");
  Promise.resolve().then(() => console.log("7: microtask inside setTimeout 1"));
}, 0);

Promise.resolve()
  .then(() => {
    console.log("3: microtask 1");
    queueMicrotask(() => console.log("4: nested queueMicrotask (queued before chained .then)"));
  })
  .then(() => {
    console.log("5: microtask 2 (chained .then)");
  });

setTimeout(() => {
  console.log("8: macrotask setTimeout 2");
}, 0);

console.log("2: sync end");

// Q2: Promise executor is SYNCHRONOUS; only `.then` is a microtask
setTimeout(() => {
  console.log("\n--- Q2: Promise Executor Synchrony ---");
  console.log("1");
  const p = new Promise((resolve) => {
    console.log("2 (executor sync)");
    resolve("5 (microtask .then)");
    console.log("3 (executor sync after resolve)");
  });
  p.then((val) => console.log(val));
  console.log("4");
}, 20);

// Q3: `async` function runs synchronously up to the first `await`
setTimeout(() => {
  console.log("\n--- Q3: async/await Sync vs Microtask Order ---");
  async function demo() {
    console.log("2: inside async (before await - sync)");
    await Promise.resolve();
    console.log("4: inside async (after await - microtask 1)");
  }
  console.log("1: Start");
  setTimeout(() => console.log("6: Timeout (macrotask)"), 0);
  demo();
  Promise.resolve().then(() => console.log("5: Promise.then (microtask 2)"));
  console.log("3: End");
}, 40);

// Q4: Node.js `process.nextTick` runs BEFORE Promise microtasks
setTimeout(() => {
  console.log("\n--- Q4: Node process.nextTick vs Promise.then ---");
  Promise.resolve().then(() => console.log("2: Promise.then"));
  if (typeof process !== "undefined" && process.nextTick) {
    process.nextTick(() => console.log("1: process.nextTick (runs before Promise microtasks)"));
  }
}, 60);
