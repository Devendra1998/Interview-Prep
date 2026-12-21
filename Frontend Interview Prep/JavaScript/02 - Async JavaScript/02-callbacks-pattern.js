/**
 * Topic: Callbacks & Inversion of Control
 * Run: node 02-callbacks-pattern.js
 */

// Q1: Node-style error-first callback + custom promisify wrapper
console.log("--- Q1: Error-First Callback & promisify ---");

function fetchUserCallback(id, cb) {
  setTimeout(() => {
    if (id <= 0) return cb(new Error("Invalid user id"), null);
    cb(null, { id, name: "Aarav" });
  }, 10);
}

function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      // Use fn.call(this, ...) so object methods keep their `this` context
      fn.call(this, ...args, (err, result) => {
        if (err) return reject(err);
        resolve(result);
      });
    });
  };
}

const fetchUserAsync = promisify(fetchUserCallback);

(async () => {
  const user = await fetchUserAsync(1);
  console.log("Promisified success:", user);

  try {
    await fetchUserAsync(-1);
  } catch (err) {
    console.log("Promisified error:", err.message);
  }

  // Q2: Preserving `this` context in `promisify` on an object method
  console.log("\n--- Q2: promisify Preserving `this` ---");
  const userService = {
    prefix: "USR-",
    getUser(id, cb) {
      setTimeout(() => cb(null, `${this.prefix}${id}`), 10);
    },
  };
  userService.getUserAsync = promisify(userService.getUser);
  console.log("Method promisify result:", await userService.getUserAsync(42)); // "USR-42"

  // Q3: Promise settles AT MOST ONCE (fixes Inversion of Control duplicate-call risk)
  console.log("\n--- Q3: Promise Single-Settlement IoC Guarantee ---");
  const buggyThirdParty = new Promise((resolve) => {
    resolve("charged-once");
    resolve("charged-twice-ignored"); // silently ignored!
  });
  console.log("Promise settled value:", await buggyThirdParty); // "charged-once"
})();
