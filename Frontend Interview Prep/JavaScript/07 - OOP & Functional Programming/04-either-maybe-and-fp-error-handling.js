/**
 * Topic: Result (Ok/Err) & Option (Some/None) Railway Error Handling
 * Run: node 04-either-maybe-and-fp-error-handling.js
 */
"use strict";

const Ok = (value) => ({
  ok: true,
  value,
  map: (fn) => Ok(fn(value)),
  flatMap: (fn) => fn(value),
  unwrapOr: () => value,
  match: ({ ok }) => ok(value),
});

const Err = (error) => ({
  ok: false,
  error,
  map: () => Err(error),
  flatMap: () => Err(error),
  unwrapOr: (fallback) => fallback,
  match: ({ err }) => err(error),
});

const safeParseJson = (raw) => {
  try {
    return Ok(JSON.parse(raw));
  } catch (e) {
    return Err(`Invalid JSON: ${e.message}`);
  }
};

const requirePositiveAge = (obj) =>
  typeof obj?.age === "number" && obj.age > 0
    ? Ok(obj)
    : Err("Missing or invalid positive age");

// --- Tests ---
const processPayload = (raw) =>
  safeParseJson(raw)
    .flatMap(requirePositiveAge)
    .map((u) => `User age verified: ${u.age}`)
    .match({
      ok: (msg) => `SUCCESS -> ${msg}`,
      err: (reason) => `ERROR -> ${reason}`,
    });

console.log(processPayload('{"age": 26}')); // SUCCESS -> User age verified: 26
console.log(processPayload('{"age": -5}')); // ERROR -> Missing or invalid positive age
console.log(processPayload("{broken")); // ERROR -> Invalid JSON: ...
