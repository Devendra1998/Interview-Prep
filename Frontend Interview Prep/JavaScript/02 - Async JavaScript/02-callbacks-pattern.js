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
      fn(...args, (err, result) => {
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
})();
