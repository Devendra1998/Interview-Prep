/**
 * Topic: Classic JS Systems (EventEmitter & LRU Cache)
 * Run: node 06-event-emitter-and-lru-cache.js
 */
"use strict";

class EventEmitter {
  constructor() {
    this.events = new Map();
  }
  on(event, fn) {
    if (!this.events.has(event)) this.events.set(event, []);
    this.events.get(event).push(fn);
    return () => this.off(event, fn);
  }
  off(event, fn) {
    const list = this.events.get(event);
    if (!list) return;
    this.events.set(
      event,
      list.filter((l) => l !== fn && l.original !== fn)
    );
  }
  once(event, fn) {
    const wrapper = (...args) => {
      this.off(event, wrapper);
      fn(...args);
    };
    wrapper.original = fn;
    return this.on(event, wrapper);
  }
  emit(event, ...args) {
    const list = this.events.get(event);
    if (!list) return;
    for (const fn of [...list]) {
      fn(...args);
    }
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }
  get(key) {
    if (!this.cache.has(key)) return -1;
    const val = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }
  put(key, val) {
    if (this.cache.has(key)) this.cache.delete(key);
    this.cache.set(key, val);
    if (this.cache.size > this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
  }
}

// --- Tests ---
const bus = new EventEmitter();
const log = [];
const unsub = bus.on("msg", (m) => log.push(`on:${m}`));
bus.once("msg", (m) => log.push(`once:${m}`));
bus.emit("msg", "hi");
unsub();
bus.emit("msg", "bye");
console.log("EventEmitter log:", log); // ["on:hi", "once:hi"]

const lru = new LRUCache(2);
lru.put("a", 1);
lru.put("b", 2);
console.log("LRU get('a'):", lru.get("a")); // 1 (a becomes MRU)
lru.put("c", 3); // evicts 'b'
console.log("LRU get('b'):", lru.get("b")); // -1
console.log("LRU keys order:", [...lru.cache.keys()]); // ["a", "c"]

// Edge-case 1: EventEmitter once() cancelled via off() before emit & snapshot iteration
const cancelled = [];
const handler = (v) => cancelled.push(v);
bus.once("save", handler);
bus.off("save", handler);
bus.emit("save", 1);
console.log("once + off before emit:", cancelled); // []

// Edge-case 2: LRUCache put() on existing key moves it to MRU (delete before set)
const lruUpdate = new LRUCache(2);
lruUpdate.put("x", 1);
lruUpdate.put("y", 2);
lruUpdate.put("x", 10); // refreshes "x" to MRU -> order ["y", "x"]
lruUpdate.put("z", 3); // evicts "y"
console.log(
  "LRU update MRU:",
  lruUpdate.get("x"),
  lruUpdate.get("y"),
  lruUpdate.get("z")
); // 10 -1 3

// Edge-case 3: LRUCache(0) immediately evicts any inserted key
const zeroLru = new LRUCache(0);
zeroLru.put("a", 1);
console.log("LRU(0) get('a') & size:", zeroLru.get("a"), zeroLru.cache.size); // -1 0
