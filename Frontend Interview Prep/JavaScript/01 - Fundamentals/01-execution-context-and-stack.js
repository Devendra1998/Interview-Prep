/**
 * Topic: Execution Context & Call Stack
 * Run: node 01-execution-context-and-stack.js
 */

// Q1: Call Stack LIFO execution order
console.log("--- Q1: Call Stack LIFO Order ---");
function first() {
  console.log("Enter first");
  second();
  console.log("Exit first");
}
function second() {
  console.log("Enter second");
  third();
  console.log("Exit second");
}
function third() {
  console.log("Inside third");
}
first();

// Q2: Creation phase - function declaration vs var initialization precedence
console.log("\n--- Q2: Function vs var precedence in Creation Phase ---");
function precedenceCheck() {
  console.log("typeof item before assignment:", typeof item); // "function"
  var item = "now a string";
  function item() {}
  console.log("typeof item after assignment:", typeof item); // "string"
}
precedenceCheck();

// Q3: Catching Stack Overflow (RangeError)
console.log("\n--- Q3: Stack Overflow (RangeError) ---");
function recurseForever(depth = 0) {
  return recurseForever(depth + 1);
}
try {
  recurseForever();
} catch (err) {
  console.log("Caught:", err.name, "-", err.message); // RangeError: Maximum call stack size exceeded
}

// Q4: Parse-time SyntaxError when `let`/`const` and `function` share the same name in a scope
console.log("\n--- Q4: let + function redeclaration (Parse-time SyntaxError) ---");
try {
  // Using `new Function` to demonstrate parse-time SyntaxError without crashing this file
  new Function('let item = "str"; function item() {}');
} catch (err) {
  console.log("Parse error:", err.name, "-", err.message); // SyntaxError: Identifier 'item' has already been declared
}

// Q5: Function Expression (`var`) vs `typeof fn` === "function"
console.log("\n--- Q5: var function expression & typeof ---");
function exprPrecedenceCheck() {
  console.log("1:", typeof item); // "undefined" (no function declaration hoisted)
  var item = "now a string";
  var item = function () {};
  console.log("2:", typeof item); // "function" (NOT "object")
}
exprPrecedenceCheck();

// Q6: `try / catch` only catches synchronous errors in the same Call Stack
console.log("\n--- Q6: Sync try/catch vs Async setTimeout ---");
try {
  setTimeout(() => {
    // Outer `try/catch` has already popped off the Call Stack when this runs,
    // so errors here must be caught inside the async callback itself.
    try {
      throw new Error("Boom inside async callback");
    } catch (asyncErr) {
      console.log("Caught inside callback:", asyncErr.message);
    }
  }, 0);
  console.log("try block finished synchronously");
} catch (err) {
  console.log("Outer catch (never runs for setTimeout):", err.message);
}
