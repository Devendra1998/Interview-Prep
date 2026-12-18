/**
 * Topic: ES6+ Modern Features
 * Run: node 07-es6-plus-features.js
 */

// Q1: Nullish Coalescing (??) vs Logical OR (||)
console.log("--- Q1: ?? vs || ---");
const count = 0;
const emptyStr = "";
console.log("0 || 10:", count || 10);       // 10 (0 is falsy)
console.log("0 ?? 10:", count ?? 10);       // 0  (0 is not null/undefined)
console.log('"" ?? "fallback":', emptyStr ?? "fallback"); // ""
console.log("null ?? 'default':", null ?? "default");     // "default"

// Q2: Custom Iterable using Symbol.iterator & Generator
console.log("\n--- Q2: Symbol.iterator & Generator ---");
const range = {
  from: 1,
  to: 4,
  *[Symbol.iterator]() {
    for (let v = this.from; v <= this.to; v++) {
      yield v;
    }
  },
};
console.log("Spread custom iterable:", [...range]); // [1, 2, 3, 4]

// Q3: Map vs Object & Set deduplication
console.log("\n--- Q3: Map & Set ---");
const objKey = { id: 1 };
const map = new Map();
map.set(objKey, "metadata");
console.log("Map lookup with object key:", map.get(objKey), "| size:", map.size);

const uniqueNums = [...new Set([1, 2, 2, 3, NaN, NaN])];
console.log("Set deduplication (handles NaN):", uniqueNums); // [1, 2, 3, NaN]
