/**
 * Topic: Prototypes & Inheritance
 * Run: node 06-prototypes-inheritance.js
 */

// Q1: Constructor function & prototype chain
console.log("--- Q1: Prototype Chain ---");
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  return `${this.name} makes a sound`;
};

function Dog(name, breed) {
  Animal.call(this, name); // inherit own properties
  this.breed = breed;
}
// Link Dog.prototype -> Animal.prototype
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.bark = function () {
  return `${this.name} (${this.breed}) barks!`;
};

const dog = new Dog("Bruno", "Labrador");
console.log(dog.speak()); // "Bruno makes a sound"
console.log(dog.bark());  // "Bruno (Labrador) barks!"
console.log("dog instanceof Dog:", dog instanceof Dog);       // true
console.log("dog instanceof Animal:", dog instanceof Animal); // true

// Q2: Own vs Inherited properties (`Object.hasOwn` vs `in`)
console.log("\n--- Q2: Own vs Prototype Properties ---");
console.log("'name' in dog:", "name" in dog);                 // true
console.log("'speak' in dog:", "speak" in dog);               // true (inherited)
console.log("Object.hasOwn(dog, 'name'):", Object.hasOwn(dog, "name"));   // true
console.log("Object.hasOwn(dog, 'speak'):", Object.hasOwn(dog, "speak")); // false

// Q3: Prototype-less dictionary via Object.create(null)
console.log("\n--- Q3: Object.create(null) ---");
const dict = Object.create(null);
dict.key = "value";
console.log("Prototype of dict:", Object.getPrototypeOf(dict)); // null
console.log("Has toString?:", "toString" in dict);              // false
try {
  console.log(dict.hasOwnProperty("key"));
} catch (err) {
  console.log("dict.hasOwnProperty error:", err.name, "-", err.message); // TypeError
}
console.log("Object.hasOwn(dict, 'key'):", Object.hasOwn(dict, "key")); // true

// Q4: `.prototype` on constructor vs `Object.getPrototypeOf` on instance
console.log("\n--- Q4: .prototype vs Object.getPrototypeOf ---");
console.log("dog.prototype:", dog.prototype); // undefined (instances don't have .prototype)
console.log(
  "Object.getPrototypeOf(dog) === Dog.prototype:",
  Object.getPrototypeOf(dog) === Dog.prototype
); // true
console.log(
  "Object.getPrototypeOf(Dog) === Function.prototype:",
  Object.getPrototypeOf(Dog) === Function.prototype
); // true

// Q5: Property shadowing & `delete` fallback to prototype
console.log("\n--- Q5: Property Shadowing & delete ---");
function Car() {}
Car.prototype.wheels = 4;
const c1 = new Car();
const c2 = new Car();
c1.wheels = 6; // creates own property on c1; does NOT mutate Car.prototype
console.log("c1.wheels, c2.wheels:", c1.wheels, c2.wheels); // 6 4
delete c1.wheels;
console.log("c1.wheels after delete:", c1.wheels); // 4 (falls back to prototype)

// Q6: ES6 `class` non-enumerable methods & static inheritance
console.log("\n--- Q6: ES6 class differences ---");
class Parent {
  static info() {
    return "Static from Parent";
  }
  greet() {}
}
class Child extends Parent {}
console.log("Child.info():", Child.info()); // "Static from Parent"
console.log("Object.keys(Parent.prototype):", Object.keys(Parent.prototype)); // [] (non-enumerable)
