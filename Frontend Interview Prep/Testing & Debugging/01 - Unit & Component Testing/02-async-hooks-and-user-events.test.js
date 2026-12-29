/**
 * Topic: Deterministic Debounce Testing with Node Mock Timers
 * Run: node 02-async-hooks-and-user-events.test.js
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");

function debounce(fn, waitMs) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), waitMs);
  };
}

test("debounce fires only once after fake timer advances past waitMs", (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const calls = [];
  const onSearch = debounce((q) => calls.push(q), 300);

  onSearch("r");
  onSearch("re");
  onSearch("react");
  t.mock.timers.tick(299);
  assert.deepEqual(calls, []);

  t.mock.timers.tick(1);
  assert.deepEqual(calls, ["react"]);
});
