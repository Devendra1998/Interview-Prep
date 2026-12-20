/**
 * Topic: Objects, Copying, Property Descriptors & Immutability
 * Run: node 10-objects-copy-and-descriptors.js
 */
"use strict";

// Q1: Shallow copy vs JSON copy vs structuredClone
console.log("--- Q1: Copying Comparison ---");
const original = {
  title: "JS",
  nested: { level: 1 },
  createdAt: new Date("2026-01-01T00:00:00.000Z"),
  optional: undefined,
};

const shallow = { ...original };
shallow.nested.level = 99;
console.log("Original nested.level after shallow edit:", original.nested.level); // 99 (mutated!)

const jsonCopy = JSON.parse(JSON.stringify(original));
console.log("JSON copy typeof createdAt:", typeof jsonCopy.createdAt); // "string"
console.log("JSON copy has 'optional' key?:", "optional" in jsonCopy);  // false

const deep = structuredClone(original);
deep.nested.level = 500;
console.log("Original nested.level after structuredClone edit:", original.nested.level); // 99
console.log("structuredClone Date instanceof Date:", deep.createdAt instanceof Date);    // true

// Q2: Object.freeze is shallow
console.log("\n--- Q2: Object.freeze Shallow Behavior ---");
const config = Object.freeze({ env: "prod", flags: { beta: false } });
config.flags.beta = true; // succeeds because nested object isn't frozen
console.log("Frozen object's nested flag:", config.flags.beta); // true
try {
  config.env = "dev"; // throws TypeError in strict mode
} catch (err) {
  console.log("Top-level mutation error:", err.name); // TypeError
}

// Q3: Property Descriptors (`Object.defineProperty`)
console.log("\n--- Q3: Property Descriptors ---");
const account = { id: 101 };
Object.defineProperty(account, "secretPin", {
  value: 1234,
  writable: false,
  enumerable: false,
  configurable: false,
});
console.log("Object.keys(account):", Object.keys(account)); // ["id"]
console.log("Object.getOwnPropertyNames:", Object.getOwnPropertyNames(account)); // ["id", "secretPin"]

// Q4: `structuredClone` DataCloneError (function / symbol value) vs `Object.seal`
console.log("\n--- Q4: structuredClone Limits & Object.seal ---");
try {
  structuredClone({ fn: () => "hi" });
} catch (err) {
  console.log("structuredClone(fn) error:", err.name); // DataCloneError
}
const symKeyObj = { name: "Dev", [Symbol("id")]: 1 };
console.log("structuredClone skips Symbol key:", Object.getOwnPropertySymbols(structuredClone(symKeyObj))); // []

const sealed = Object.seal({ x: 1 });
sealed.x = 2; // allowed on writable existing property!
console.log("Object.seal modified x:", sealed.x); // 2

// Q5: `defineProperty` defaults, `configurable: true` override, & accessor+value TypeError
console.log("\n--- Q5: Descriptor Rules & Conflicts ---");
const roleObj = {};
Object.defineProperty(roleObj, "role", { value: "admin" }); // writable/enumerable/configurable default to false
console.log("Object.keys(roleObj):", Object.keys(roleObj)); // []

const cfgProp = {};
Object.defineProperty(cfgProp, "x", { value: 10, writable: false, configurable: true });
Object.defineProperty(cfgProp, "x", { value: 20 }); // allowed because configurable: true
console.log("Reconfigured x via defineProperty:", cfgProp.x); // 20

try {
  Object.defineProperty({}, "bad", { value: 1, get() { return 2; } });
} catch (err) {
  console.log("value + get conflict:", err.name); // TypeError
}

// Q6: `deepFreeze(obj)` utility
console.log("\n--- Q6: deepFreeze(obj) ---");
function deepFreeze(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  for (const key of Reflect.ownKeys(obj)) {
    deepFreeze(obj[key]);
  }
  return Object.freeze(obj);
}
const deepCfg = deepFreeze({ nested: { mode: "dark" } });
try {
  deepCfg.nested.mode = "light";
} catch (err) {
  console.log("deepFreeze blocks nested edit:", err.name); // TypeError
}
