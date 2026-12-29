/**
 * Topic: Cleanup Scope / AbortController Registry & WeakMap Leak Prevention
 * Run: node 04-runtime-memory-leaks-and-profiling.js
 */
"use strict";

// 1. Clean resource/listener/timer disposal scope (prevents unmount leaks)
class CleanupScope {
  constructor() {
    this.cleanups = [];
    this.controller = new AbortController();
  }
  get signal() {
    return this.controller.signal;
  }
  addTimer(ms, fn) {
    const id = setInterval(fn, ms);
    this.cleanups.push(() => clearInterval(id));
    return id;
  }
  onCleanup(fn) {
    this.cleanups.push(fn);
  }
  dispose() {
    this.controller.abort();
    while (this.cleanups.length) {
      const fn = this.cleanups.pop();
      fn();
    }
  }
}

// 2. WeakMap vs Map for attaching metadata to temporary DOM/component objects
const safeMeta = new WeakMap();
function attachNodeMeta(node, meta) {
  safeMeta.set(node, meta); // auto-GC'd when `node` has no other references!
}

// --- Tests ---
let ticks = 0;
const scope = new CleanupScope();
scope.addTimer(10, () => ticks++);
let abortFired = false;
scope.signal.addEventListener("abort", () => (abortFired = true));

scope.dispose(); // cleans interval + aborts all listeners in one call!
console.log("Disposed abortFired:", abortFired, "ticks leaked:", ticks); // true 0

let tempNode = { tag: "div" };
attachNodeMeta(tempNode, { renderedAt: 123 });
console.log("WeakMap meta present while alive:", safeMeta.has(tempNode)); // true
tempNode = null; // eligible for GC cleanly
console.log("Temp node cleared without explicit delete needed");
