/**
 * Topic: Object Shape Consistency, Monomorphic Access & Dictionary Trap (Model)
 * Run: node 01-v8-engine-jit-and-hidden-classes.js
 */
"use strict";

// 1. Consistent property initialization order shares ONE Hidden Class (Shape)
class Point {
  constructor(x, y, z = 0) {
    this.x = x;
    this.y = y;
    this.z = z; // always initialize optional fields consistently (avoid adding later!)
  }
}

// 2. Toy Hidden-Class transition tracker showing why order matters
function inferShapeSignature(obj) {
  return Object.keys(obj).join(" -> ");
}

const p1 = new Point(1, 2);
const p2 = new Point(3, 4, 5);
console.log("Consistent class shapes equal?:", inferShapeSignature(p1) === inferShapeSignature(p2)); // true

// Inconsistent ad-hoc order creates distinct Shapes -> polymorphic/megamorphic IC!
const badA = {};
badA.x = 1;
badA.y = 2;

const badB = {};
badB.y = 2;
badB.x = 1;
console.log("Ad-hoc shapes equal?:", inferShapeSignature(badA) === inferShapeSignature(badB)); // false

// 3. Using Map instead of dynamic object keys + `delete`
const dynamicCache = new Map();
dynamicCache.set("tempKey", 42);
dynamicCache.delete("tempKey"); // Map is designed for frequent add/delete without deopting Shapes
console.log("Map size after add/delete:", dynamicCache.size); // 0
