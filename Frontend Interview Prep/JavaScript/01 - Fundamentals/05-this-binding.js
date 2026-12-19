/**
 * Topic: `this` Keyword & Binding Rules
 * Run: node 05-this-binding.js
 */
"use strict";

// Q1: Implicit binding vs detached method (Default binding)
console.log("--- Q1: Implicit vs Lost `this` ---");
const user = {
  name: "Aarav",
  greet() {
    return `Hello, ${this?.name}`;
  },
  greetArrow: () => `Arrow sees: ${this?.name}`,
};

console.log("Implicit:", user.greet()); // "Hello, Aarav"
const detachedGreet = user.greet;
console.log("Detached (strict mode):", detachedGreet()); // "Hello, undefined"
console.log("Arrow method:", user.greetArrow()); // "Arrow sees: undefined"

// Q2: Explicit binding with call, apply, bind
console.log("\n--- Q2: call / apply / bind ---");
function introduce(role, city) {
  return `${this.name} is a ${role} in ${city}`;
}
const dev = { name: "Meera" };
console.log("call:", introduce.call(dev, "Frontend Engineer", "Bengaluru"));
console.log("apply:", introduce.apply(dev, ["UI Architect", "Pune"]));
const boundIntro = introduce.bind(dev, "Staff Engineer");
console.log("bind:", boundIntro("Delhi"));

// Q3: Precedence - `new` overrides `bind`
console.log("\n--- Q3: `new` vs `bind` Precedence ---");
function Person(name) {
  this.name = name;
}
const BoundPerson = Person.bind({ name: "Ignored" });
const p = new BoundPerson("Constructed");
console.log("new BoundPerson:", p.name); // "Constructed"

// Q4: Inner regular function vs arrow function inside a method
console.log("\n--- Q4: Inner Regular vs Arrow inside Method ---");
const nestedObj = {
  name: "Dev",
  outer() {
    console.log("1 (method):", this.name); // "Dev"
    function inner() {
      console.log("2 (inner regular):", this?.name); // undefined in strict mode
    }
    inner();
    const innerArrow = () => {
      console.log("3 (inner arrow):", this.name); // "Dev" (lexical `this` from `outer`)
    };
    innerArrow();
  },
};
nestedObj.outer();

// Q5: Double `bind` immutability & arrow `.call()` immunity
console.log("\n--- Q5: Double bind & Arrow .call() ---");
function showX() {
  return this.x;
}
const b1 = showX.bind({ x: 10 });
const b2 = b1.bind({ x: 20 });
console.log("b2():", b2());                   // 10 (first bind wins permanently)
console.log("b1.call({x:30}):", b1.call({ x: 30 })); // 10

const arrowSayHi = () => this?.name;
console.log("arrowSayHi.call({name:'Riya'}):", arrowSayHi.call({ name: "Riya" })); // undefined

// Q6: Constructor explicit return rule + setTimeout `this` fix
console.log("\n--- Q6: Constructor Explicit Return & setTimeout Fix ---");
function ReturnObj() {
  this.name = "A";
  return { name: "Custom" };
}
function ReturnPrimitive() {
  this.name = "B";
  return 42;
}
console.log("new ReturnObj().name:", new ReturnObj().name);             // "Custom"
console.log("new ReturnPrimitive().name:", new ReturnPrimitive().name); // "B"

const timerObj = {
  msg: "Done!",
  start() {
    setTimeout(() => console.log("setTimeout arrow fix:", this.msg), 0);
    setTimeout(
      function () {
        console.log("setTimeout bind fix:", this.msg);
      }.bind(this),
      0
    );
  },
};
timerObj.start();
