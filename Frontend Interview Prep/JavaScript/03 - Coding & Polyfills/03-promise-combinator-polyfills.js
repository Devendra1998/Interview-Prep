/**
 * Topic: Promise Combinator Polyfills (all, allSettled, race, any)
 * Run: node 03-promise-combinator-polyfills.js
 */
"use strict";

function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    const items = Array.from(iterable);
    if (items.length === 0) return resolve([]);
    const results = new Array(items.length);
    let remaining = items.length;

    items.forEach((item, i) => {
      Promise.resolve(item).then((val) => {
        results[i] = val;
        if (--remaining === 0) resolve(results);
      }, reject);
    });
  });
}

function promiseAllSettled(iterable) {
  return new Promise((resolve) => {
    const items = Array.from(iterable);
    if (items.length === 0) return resolve([]);
    const results = new Array(items.length);
    let remaining = items.length;

    items.forEach((item, i) => {
      Promise.resolve(item).then(
        (value) => {
          results[i] = { status: "fulfilled", value };
          if (--remaining === 0) resolve(results);
        },
        (reason) => {
          results[i] = { status: "rejected", reason };
          if (--remaining === 0) resolve(results);
        }
      );
    });
  });
}

function promiseRace(iterable) {
  return new Promise((resolve, reject) => {
    for (const item of iterable) {
      Promise.resolve(item).then(resolve, reject);
    }
  });
}

function promiseAny(iterable) {
  return new Promise((resolve, reject) => {
    const items = Array.from(iterable);
    if (items.length === 0) {
      return reject(new AggregateError([], "All promises were rejected"));
    }
    const errors = new Array(items.length);
    let remaining = items.length;

    items.forEach((item, i) => {
      Promise.resolve(item).then(resolve, (err) => {
        errors[i] = err;
        if (--remaining === 0) {
          reject(new AggregateError(errors, "All promises were rejected"));
        }
      });
    });
  });
}

// --- Tests ---
const delay = (v, ms, fail = false) =>
  new Promise((res, rej) => setTimeout(() => (fail ? rej(v) : res(v)), ms));

(async () => {
  console.log("promiseAll:", await promiseAll([delay("A", 20), 42, delay("C", 5)]));
  console.log("promiseAllSettled:", await promiseAllSettled([delay("ok", 5), delay("err", 10, true)]));
  console.log("promiseRace:", await promiseRace([delay("slow", 30), delay("fast", 5)]));
  console.log("promiseAny:", await promiseAny([delay("e1", 5, true), delay("win", 15)]));
  try {
    await promiseAny([Promise.reject("e1"), Promise.reject("e2")]);
  } catch (err) {
    console.log("promiseAny all fail:", err.name, err.errors);
  }
})();
