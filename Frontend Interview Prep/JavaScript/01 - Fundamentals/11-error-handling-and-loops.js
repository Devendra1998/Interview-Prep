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
