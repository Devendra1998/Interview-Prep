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
