/**
 * Topic: Array Polyfills (map, filter, reduce, flat)
 * Run: node 02-array-polyfills.js
 */
"use strict";

Array.prototype.myMap = function (cb, thisArg) {
  if (typeof cb !== "function") throw new TypeError(`${cb} is not a function`);
  const len = this.length;
  const out = new Array(len);
  for (let i = 0; i < len; i++) {
    if (i in this) {
      out[i] = cb.call(thisArg, this[i], i, this);
    }
  }
  return out;
};

Array.prototype.myFilter = function (cb, thisArg) {
  if (typeof cb !== "function") throw new TypeError(`${cb} is not a function`);
  const out = [];
  for (let i = 0; i < this.length; i++) {
    if (i in this && cb.call(thisArg, this[i], i, this)) {
      out.push(this[i]);
    }
  }
  return out;
};

Array.prototype.myReduce = function (cb, initialValue) {
  if (typeof cb !== "function") throw new TypeError(`${cb} is not a function`);
  const len = this.length;
  let hasAcc = arguments.length >= 2;
  let acc = initialValue;
  let startIdx = 0;

  if (!hasAcc) {
    while (startIdx < len && !(startIdx in this)) startIdx++;
    if (startIdx >= len) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    acc = this[startIdx++];
  }

  for (let i = startIdx; i < len; i++) {
    if (i in this) {
      acc = cb(acc, this[i], i, this);
    }
  }
  return acc;
};

Array.prototype.myFlat = function (depth = 1) {
  const out = [];
  for (let i = 0; i < this.length; i++) {
    if (!(i in this)) continue;
    const item = this[i];
    if (Array.isArray(item) && depth > 0) {
      out.push(...item.myFlat(depth - 1));
    } else {
      out.push(item);
    }
  }
  return out;
};

// --- Tests ---
const sparse = [1, , 3];
console.log("myMap (sparse):", sparse.myMap((x) => x * 2));
console.log("myFilter:", [1, 2, 3, 4].myFilter((x) => x % 2 === 0));
console.log("myReduce sum:", [10, 20, 30].myReduce((a, b) => a + b));
console.log("myReduce explicit undefined:", [1, 2].myReduce((a, b) => `${a}-${b}`, undefined));
console.log("myFlat depth=1:", [1, [2, [3]]].myFlat(1));
console.log("myFlat Infinity:", [1, [2, [3, [4]]]].myFlat(Infinity));
