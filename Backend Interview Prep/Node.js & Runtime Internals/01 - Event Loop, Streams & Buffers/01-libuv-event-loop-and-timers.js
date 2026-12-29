/**
 * Topic: process.nextTick vs Microtask Queue vs setImmediate inside I/O Cycle
 * Run: node 01-libuv-event-loop-and-timers.js
 */
"use strict";

const order = [];

Promise.resolve().then(() => order.push("promise-microtask"));
process.nextTick(() => order.push("nextTick"));

// Inside Poll/Timer phase callback, Check (setImmediate) precedes fresh 0ms Timer
setTimeout(() => {
  setTimeout(() => order.push("nested-setTimeout-0"), 0);
  setImmediate(() => {
    order.push("nested-setImmediate");
    setTimeout(() => console.log("Execution order:", order), 15);
  });
}, 5);
