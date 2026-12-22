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
