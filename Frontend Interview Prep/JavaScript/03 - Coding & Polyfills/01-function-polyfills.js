/**
 * Topic: Function Polyfills (call, apply, bind, memoize)
 * Run: node 01-function-polyfills.js
 */
"use strict";

Function.prototype.myCall = function (ctx, ...args) {
  if (typeof this !== "function") {
    throw new TypeError(`${this} is not callable`);
  }
  const target = ctx == null ? globalThis : Object(ctx);
  const sym = Symbol("fn");
  target[sym] = this;
  try {
    return target[sym](...args);
  } finally {
    delete target[sym];
  }
};

Function.prototype.myApply = function (ctx, args = []) {
  if (typeof this !== "function") {
    throw new TypeError(`${this} is not callable`);
  }
  if (args != null && typeof args[Symbol.iterator] !== "function") {
    throw new TypeError("CreateListFromArrayLike called on non-object");
  }
  const target = ctx == null ? globalThis : Object(ctx);
  const sym = Symbol("fn");
  target[sym] = this;
  try {
    return target[sym](...(args ?? []));
  } finally {
    delete target[sym];
  }
};

Function.prototype.myBind = function (ctx, ...presetArgs) {
  if (typeof this !== "function") {
    throw new TypeError(`${this} is not callable`);
  }
  const fn = this;
  function bound(...callArgs) {
    const isNew = this instanceof bound;
    return fn.apply(isNew ? this : ctx, [...presetArgs, ...callArgs]);
  }
  if (fn.prototype) {
    bound.prototype = Object.create(fn.prototype);
  }
  return bound;
};

function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

// --- Tests ---
function intro(role, city) {
  return `${this.name} (${role}, ${city})`;
}
const dev = { name: "Dev" };
console.log("myCall:", intro.myCall(dev, "SDE", "Delhi"));
console.log("myApply:", intro.myApply(dev, ["Lead", "Pune"]));
const boundIntro = intro.myBind(dev, "Architect");
console.log("myBind:", boundIntro("Bengaluru"));

function Person(name, role) {
  this.name = name;
  this.role = role;
}
Person.prototype.tag = function () {
  return `${this.name}:${this.role}`;
};
const BoundPerson = Person.myBind({ name: "Ignored" }, "Aarav");
const p = new BoundPerson("UI");
console.log("myBind with new:", p.tag(), "| instanceof Person:", p instanceof Person);

let computeCount = 0;
const slowSquare = memoize((n) => {
  computeCount++;
  return n * n;
});
console.log("memoize 5:", slowSquare(5), slowSquare(5), "| calls:", computeCount);

// Edge-case tests: `myApply` with `null` args, arrow `.myBind`, non-callable guard
console.log("myApply(dev, null):", (() => intro.myApply(dev, null))());
const arrowBound = (() => 99).myBind(dev);
console.log("arrow .myBind():", arrowBound());
try {
  Function.prototype.myCall.call({}, dev);
} catch (err) {
  console.log("non-callable guard:", err.name, "-", err.message);
}
