/**
 * Topic: Error Handling, Operators & Loop Gotchas
 * Run: node 11-error-handling-and-loops.js
 */

// Q1: Classic `try / catch / finally` return override trap
console.log("--- Q1: try / catch / finally return precedence ---");
function finallyWins() {
  try {
    return "from try";
  } catch {
    return "from catch";
  } finally {
    return "from finally"; // overrides try's return!
  }
}
console.log("finallyWins():", finallyWins()); // "from finally"

// Q2: `for...in` vs `for...of` vs `forEach` on arrays
console.log("\n--- Q2: Array Iteration Traps ---");
const arr = ["a", "b"];
arr.customTag = "extra";

const forInKeys = [];
for (const k in arr) forInKeys.push(k);
console.log("for...in keys:", forInKeys); // ["0", "1", "customTag"]

const forOfVals = [];
for (const v of arr) forOfVals.push(v);
console.log("for...of values:", forOfVals); // ["a", "b"]

// `return` inside forEach only skips the current iteration, not the function!
function findInForEach(nums) {
  nums.forEach((n) => {
    if (n === 2) return; // acts like `continue`, NOT `break` or function return
  });
  return "forEach finished all iterations";
}
console.log(findInForEach([1, 2, 3]));

// Q3: `delete` on array creates sparse hole
console.log("\n--- Q3: delete on Array ---");
const items = [10, 20, 30];
delete items[1];
console.log("After delete items[1]:", items, "| length:", items.length, "| 1 in items:", 1 in items);

// Q4: `try / finally` return snapshot vs `finally` swallowing thrown errors
console.log("\n--- Q4: try/finally Snapshot & Error Swallowing ---");
function getCountSnapshot() {
  let count = 0;
  try {
    return count; // evaluates & saves 0 before finally runs
  } finally {
    count++;
  }
}
console.log("getCountSnapshot():", getCountSnapshot()); // 0

function finallySwallowsError() {
  try {
    throw new Error("Boom!");
  } finally {
    return "Recovered"; // suppresses the thrown error!
  }
}
console.log("finallySwallowsError():", finallySwallowsError()); // "Recovered"

// Q5: `??` mixed with `||` (SyntaxError) & Comma operator
console.log("\n--- Q5: ?? Precedence Trap & Comma Operator ---");
try {
  new Function('return null || undefined ?? "fallback";');
} catch (err) {
  console.log("Unparenthesized || with ?? error:", err.name); // SyntaxError
}
console.log("Parenthesized (null || undefined) ?? 'fallback':", (null || undefined) ?? "fallback"); // "fallback"
const commaVal = (1, 2, 3);
console.log("Comma operator (1, 2, 3):", commaVal); // 3

// Q6: Sparse array in `forEach` vs `for...of`
console.log("\n--- Q6: Sparse Array (forEach vs for...of) ---");
const sparse = [10, , 30];
const seenForEach = [];
sparse.forEach((v) => seenForEach.push(v));
const seenForOf = [];
for (const v of sparse) seenForOf.push(v);
console.log("forEach skips holes:", seenForEach); // [10, 30]
console.log("for...of visits holes as undefined:", seenForOf); // [10, undefined, 30]
