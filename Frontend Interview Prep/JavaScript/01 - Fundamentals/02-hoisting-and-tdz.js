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
