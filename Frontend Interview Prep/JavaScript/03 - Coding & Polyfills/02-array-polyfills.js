/**
 * Topic: Array Polyfills (map, filter, reduce, flat)
 * Run: node 02-array-polyfills.js
 */
"use strict";

Array.prototype.myMap = function (cb, thisArg) {
  if (typeof cb !== "function") throw new TypeError(`${cb} is not a function`);
  const obj = Object(this);
  const len = obj.length >>> 0;
  const out = new Array(len);
  for (let i = 0; i < len; i++) {
    if (i in obj) {
      out[i] = cb.call(thisArg, obj[i], i, obj);
    }
  }
  return out;
};

Array.prototype.myFilter = function (cb, thisArg) {
  if (typeof cb !== "function") throw new TypeError(`${cb} is not a function`);
  const obj = Object(this);
  const len = obj.length >>> 0;
  const out = [];
  for (let i = 0; i < len; i++) {
    if (i in obj && cb.call(thisArg, obj[i], i, obj)) {
      out.push(obj[i]);
    }
  }
  return out;
};

Array.prototype.myReduce = function (cb, initialValue) {
  if (typeof cb !== "function") throw new TypeError(`${cb} is not a function`);
  const obj = Object(this);
  const len = obj.length >>> 0;
  let hasAcc = arguments.length >= 2;
  let acc = initialValue;
  let startIdx = 0;

  if (!hasAcc) {
    while (startIdx < len && !(startIdx in obj)) startIdx++;
    if (startIdx >= len) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    acc = obj[startIdx++];
  }

  for (let i = startIdx; i < len; i++) {
    if (i in obj) {
      acc = cb(acc, obj[i], i, obj);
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

// Edge-case tests: strict-mode string call, sparse reduce, sparse flat, push during map
console.log("myMap on string:", Array.prototype.myMap.call("abc", (c) => c.toUpperCase()));
console.log("myReduce leading holes:", [, , 10, 20].myReduce((a, b) => a + b));
try {
  new Array(3).myReduce((a, b) => a + b);
} catch (err) {
  console.log("myReduce all-empty error:", err.name, "-", err.message);
}
console.log("myFlat sparse:", [1, , [2, , 3]].myFlat(1));
const mutatingArr = [1, 2, 3];
console.log(
  "myMap ignores push during loop:",
  mutatingArr.myMap((x, _i, a) => {
    a.push(99);
    return x * 2;
  })
);
