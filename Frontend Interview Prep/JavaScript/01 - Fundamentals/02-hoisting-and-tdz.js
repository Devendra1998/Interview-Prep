/**
 * Topic: Hoisting & Temporal Dead Zone (TDZ)
 * Run: node 02-hoisting-and-tdz.js
 */

// Q1: Predict output - var hoisting vs function declaration vs shadowing
console.log("--- Q1: var hoisting & local shadowing ---");
var x = 1;
function testHoist() {
  // Local `var x` is hoisted to the top of `testHoist` as `undefined`,
  // shadowing the outer `x = 1`.
  console.log("Before assignment:", x); // undefined
  var x = 2;
  console.log("After assignment:", x); // 2
}
testHoist();

// Q2: Function declaration vs function expression hoisting
console.log("\n--- Q2: Function declaration vs expression ---");
console.log(declaredFn()); // "I am hoisted completely"

try {
  exprFn();
} catch (err) {
  console.log("exprFn error:", err.name, "-", err.message); // TypeError: exprFn is not a function
}

function declaredFn() {
  return "I am hoisted completely";
}
var exprFn = function () {
  return "Only my var name was hoisted";
};

// Q3: Temporal Dead Zone (TDZ) with let / const
console.log("\n--- Q3: TDZ with let/const ---");
{
  // typeof on an undeclared variable is safe ("undefined"),
  // but typeof on a let/const in TDZ throws ReferenceError!
  console.log("typeof undeclaredVar:", typeof undeclaredVar); // "undefined"
  try {
    console.log(typeof tdzVar);
  } catch (err) {
    console.log("typeof tdzVar error:", err.name, "-", err.message); // ReferenceError
  }
  let tdzVar = 42;
}

// Q4: Block TDZ shadowing proves `let` IS hoisted
console.log("\n--- Q4: Block TDZ shadowing outer variable ---");
let outerVal = 10;
{
  try {
    // Inner `let outerVal` is hoisted into the block's TDZ, shadowing the outer 10
    console.log(outerVal);
  } catch (err) {
    console.log("Inner block TDZ error:", err.name, "-", err.message); // ReferenceError
  }
  let outerVal = 20;
}

// Q5: Function parameters are evaluated left-to-right (TDZ applies!)
console.log("\n--- Q5: Parameter default value TDZ ---");
function trickyParams(a = b, b = 2) {
  return [a, b];
}
try {
  console.log(trickyParams());
} catch (err) {
  console.log("Param TDZ error:", err.name, "-", err.message); // ReferenceError
}

// Q6: `var` inside an unreachable `if (false)` still hoists in Creation Phase
console.log("\n--- Q6: var hoisting inside if (false) ---");
console.log("typeof deadBranchVar:", typeof deadBranchVar); // "undefined"
if (false) {
  var deadBranchVar = 1;
}
console.log("deadBranchVar value:", deadBranchVar); // undefined
