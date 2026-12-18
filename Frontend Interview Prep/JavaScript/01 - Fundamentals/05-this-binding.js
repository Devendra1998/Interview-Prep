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
