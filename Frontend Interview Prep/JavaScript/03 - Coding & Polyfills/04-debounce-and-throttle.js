/**
 * Topic: Rate Limiting (debounce & throttle)
 * Run: node 04-debounce-and-throttle.js
 */
"use strict";

function debounce(fn, delayMs, { leading = false } = {}) {
  let timerId = null;

  function debounced(...args) {
    const shouldCallNow = leading && timerId === null;
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      timerId = null;
      if (!leading) fn.apply(this, args);
    }, delayMs);
    if (shouldCallNow) fn.apply(this, args);
  }

  debounced.cancel = () => {
    clearTimeout(timerId);
    timerId = null;
  };
  return debounced;
}

function throttle(fn, intervalMs) {
  let inCooldown = false;
  let lastArgs = null;
  let lastThis = null;

  return function throttled(...args) {
    if (!inCooldown) {
      fn.apply(this, args);
      inCooldown = true;
      setTimeout(() => {
        inCooldown = false;
        if (lastArgs !== null) {
          const nextArgs = lastArgs;
          const nextThis = lastThis;
          lastArgs = null;
          lastThis = null;
          throttled.apply(nextThis, nextArgs);
        }
      }, intervalMs);
    } else {
      lastArgs = args;
      lastThis = this;
    }
  };
}

// --- Tests ---
const debouncedCalls = [];
const search = debounce((q) => debouncedCalls.push(q), 25);
search("r");
search("re");
search("react");

const throttledCalls = [];
const onScroll = throttle((y) => throttledCalls.push(y), 30);
onScroll(10); // fires immediately (leading)
onScroll(20); // saved as trailing
onScroll(30); // overwrites trailing -> 30 runs after cooldown

setTimeout(() => {
  console.log("debouncedCalls (only final):", debouncedCalls); // ["react"]
  console.log("throttledCalls (leading + trailing):", throttledCalls); // [10, 30]
}, 80);
