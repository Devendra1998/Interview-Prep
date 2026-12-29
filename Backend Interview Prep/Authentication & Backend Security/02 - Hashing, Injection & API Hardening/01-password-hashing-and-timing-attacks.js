/**
 * Topic: Salted Password Hashing with Node `crypto.scrypt` + `timingSafeEqual`
 * Run: node 01-password-hashing-and-timing-attacks.js
 */
"use strict";
const crypto = require("node:crypto");
const { promisify } = require("node:util");
const scryptAsync = promisify(crypto.scrypt);

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const key = await scryptAsync(password, salt, 64);
  return `${salt}:${key.toString("hex")}`;
}

async function verifyPassword(password, stored) {
  const [salt, keyHex] = stored.split(":");
  const expected = Buffer.from(keyHex, "hex");
  const derived = await scryptAsync(password, salt, 64);
  return expected.length === derived.length && crypto.timingSafeEqual(expected, derived);
}

(async () => {
  const hash = await hashPassword("MyS3cret!");
  console.log("Correct pw:", await verifyPassword("MyS3cret!", hash)); // true
  console.log("Wrong pw:", await verifyPassword("wrong", hash)); // false
})();
