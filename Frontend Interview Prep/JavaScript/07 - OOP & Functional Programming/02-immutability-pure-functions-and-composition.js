/**
 * Topic: pipe, compose, pipeAsync & Structural Sharing Immutable Update (setIn)
 * Run: node 02-immutability-pure-functions-and-composition.js
 */
"use strict";

const pipe = (...fns) => (x) => fns.reduce((v, fn) => fn(v), x);
const compose = (...fns) => (x) => fns.reduceRight((v, fn) => fn(v), x);
const pipeAsync = (...fns) => (x) =>
  fns.reduce((p, fn) => p.then(fn), Promise.resolve(x));

// Immutable nested update preserving structural sharing on untouched branches
function setIn(obj, [head, ...tail], value) {
  if (tail.length === 0) return { ...obj, [head]: value };
  return {
    ...obj,
    [head]: setIn(obj?.[head] ?? {}, tail, value),
  };
}

// --- Tests ---
const trim = (s) => s.trim();
const lower = (s) => s.toLowerCase();
const slugify = (s) => s.replace(/\s+/g, "-");

console.log("pipe:", pipe(trim, lower, slugify)("  Hello World  ")); // 'hello-world'
console.log("compose:", compose(slugify, lower, trim)("  Hello World  ")); // 'hello-world'

const prevState = {
  user: { profile: { name: "Dev" }, roles: ["admin"] },
  settings: { dark: true },
};
const nextState = setIn(prevState, ["user", "profile", "name"], "Devendra");
console.log("Updated name:", nextState.user.profile.name); // 'Devendra'
console.log(
  "Structural sharing intact?:",
  nextState.settings === prevState.settings && nextState.user.roles === prevState.user.roles
); // true

pipeAsync(
  async (n) => n + 2,
  (n) => n * 10
)(3).then((res) => console.log("pipeAsync result:", res)); // 50
