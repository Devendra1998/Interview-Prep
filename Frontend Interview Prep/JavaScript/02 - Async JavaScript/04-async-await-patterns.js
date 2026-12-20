/**
 * Topic: async / await & Error Handling
 * Run: node 04-async-await-patterns.js
 */

const wait = (val, ms, fail = false) =>
  new Promise((res, rej) => setTimeout(() => (fail ? rej(new Error(val)) : res(val)), ms));

// Q1: `return promise` vs `return await promise` inside try/catch
console.log("--- Q1: return vs return await inside try/catch ---");
async function withoutReturnAwait() {
  try {
    return wait("Uncaught locally!", 10, true); // skips local catch!
  } catch (err) {
    return `Caught locally: ${err.message}`;
  }
}

async function withReturnAwait() {
  try {
    return await wait("Caught locally!", 10, true); // caught by local catch!
  } catch (err) {
    return `Caught locally: ${err.message}`;
  }
}

(async () => {
  try {
    await withoutReturnAwait();
  } catch (err) {
    console.log("withoutReturnAwait escaped to caller:", err.message);
  }

  console.log("withReturnAwait:", await withReturnAwait());

  // Q2: Concurrent Promise.all vs Sequential
  console.log("\n--- Q2: Concurrent vs Sequential ---");
  const t1 = Date.now();
  const [a, b] = await Promise.all([wait("A", 30), wait("B", 30)]);
  console.log("Concurrent Promise.all:", a, b, `(~${Date.now() - t1}ms)`);

  // Q3: `for await...of`
  console.log("\n--- Q3: for await...of ---");
  const asyncTasks = [wait(1, 10), wait(2, 5)];
  const results = [];
  for await (const item of asyncTasks) {
    results.push(item);
  }
  console.log("for await...of preserves order:", results);
})();
