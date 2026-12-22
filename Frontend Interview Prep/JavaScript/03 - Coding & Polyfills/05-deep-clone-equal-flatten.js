/**
 * Topic: Deep Utilities (deepClone, deepEqual, flattenObject)
 * Run: node 05-deep-clone-equal-flatten.js
 */
"use strict";

function deepClone(val, seen = new WeakMap()) {
  if (val === null || typeof val !== "object") return val;
  if (seen.has(val)) return seen.get(val);
  if (val instanceof Date) return new Date(val.getTime());
  if (val instanceof RegExp) return new RegExp(val.source, val.flags);

  const clone = Array.isArray(val) ? [] : {};
  seen.set(val, clone);
  for (const key of Reflect.ownKeys(val)) {
    clone[key] = deepClone(val[key], seen);
  }
  return clone;
}

function deepEqual(a, b, seen = new WeakMap()) {
  if (Object.is(a, b)) return true;
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  if (seen.get(a) === b) return true;
  seen.set(a, b);

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => Object.hasOwn(b, k) && deepEqual(a[k], b[k], seen));
}

function flattenObject(obj, prefix = "", out = {}) {
  for (const key of Object.keys(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    const val = obj[key];
    if (val !== null && typeof val === "object" && Object.keys(val).length > 0) {
      flattenObject(val, path, out);
    } else {
      out[path] = val;
    }
  }
  return out;
}

// --- Tests ---
const node = { name: "root", created: new Date("2026-01-01T00:00:00Z") };
node.self = node; // circular!
const cloned = deepClone(node);
console.log("deepClone circular preserved:", cloned !== node && cloned.self === cloned);
console.log("deepEqual(node, cloned):", deepEqual(node, cloned));
console.log("deepEqual NaN:", deepEqual({ x: NaN }, { x: NaN }));
console.log("flattenObject:", flattenObject({ a: { b: [10, 20], c: null } }));
