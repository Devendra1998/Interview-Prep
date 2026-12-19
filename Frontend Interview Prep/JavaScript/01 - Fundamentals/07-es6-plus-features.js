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
console.log("Map lookup with new {id:1} literal:", map.get({ id: 1 })); // undefined (different reference!)

// Q4: Destructuring defaults (`undefined` vs `null`) + shallow spread
console.log("\n--- Q4: Destructuring Defaults & Shallow Spread ---");
const userObj = { a: undefined, b: null, nested: { score: 10 } };
const { a = 1, b = 2 } = userObj;
const spreadCopy = { ...userObj };
spreadCopy.nested.score = 99;
console.log("a, b, userObj.nested.score:", a, b, userObj.nested.score); // 1 null 99

// Q5: Symbol visibility (`Object.keys` / `JSON.stringify` vs `Reflect.ownKeys`)
console.log("\n--- Q5: Symbol Keys Visibility ---");
const s1 = Symbol("id");
const s2 = Symbol("id");
const symObj = { name: "Dev", [s1]: 101 };
console.log("s1 === s2:", s1 === s2);                       // false
console.log("Object.keys:", Object.keys(symObj));             // ["name"]
console.log("JSON.stringify:", JSON.stringify(symObj));       // '{"name":"Dev"}'
console.log("Reflect.ownKeys:", Reflect.ownKeys(symObj));     // ["name", Symbol(id)]

// Q6: Generator lazy execution step-by-step
console.log("\n--- Q6: Generator Lazy Execution ---");
function* stepGen() {
  console.log("Generator started");
  yield 1;
  yield 2;
}
const g = stepGen(); // does not run body yet
console.log("Generator created");
console.log("First next():", g.next()); // { value: 1, done: false }
