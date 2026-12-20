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
