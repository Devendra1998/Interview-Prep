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
