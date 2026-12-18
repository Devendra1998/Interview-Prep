/**
 * Topic: Data Types, Coercion & Equality Traps
 * Run: node 04-coercion-and-equality.js
 */

// Q1: Loose equality (==) vs Strict equality (===) vs Object.is
console.log("--- Q1: Equality Comparisons ---");
console.log("[] == ![]:", [] == ![]); // true ([] -> "" -> 0, ![] -> false -> 0)
console.log("null == undefined:", null == undefined); // true
console.log("null == 0:", null == 0); // false
console.log("NaN === NaN:", NaN === NaN); // false
console.log("Object.is(NaN, NaN):", Object.is(NaN, NaN)); // true
console.log("+0 === -0:", +0 === -0); // true
console.log("Object.is(+0, -0):", Object.is(+0, -0)); // false

// Q2: `+` vs `-` coercion
console.log("\n--- Q2: Operator Coercion ---");
console.log('"5" + 3:', "5" + 3); // "53" (string concatenation)
console.log('"5" - 3:', "5" - 3); // 2 (numeric subtraction)
console.log("true + true:", true + true); // 2
console.log("[] + {}:", [] + {}); // "[object Object]"

// Q3: Pass-by-value of object references
console.log("\n--- Q3: Reference Mutation vs Reassignment ---");
function mutateAndReassign(user) {
  user.name = "Updated"; // mutates shared heap object
  user = { name: "Reassigned" }; // reassigns local parameter only
}
const person = { name: "Original" };
mutateAndReassign(person);
console.log("person.name:", person.name); // "Updated"
