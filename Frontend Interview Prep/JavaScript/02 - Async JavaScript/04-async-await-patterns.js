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

  // Q4: Concurrent promises started before separate `await`s & `await 42` microtask tick
  console.log("\n--- Q4: Concurrent Start Before await & await 42 Order ---");
  const t2 = Date.now();
  const pA = wait("X", 30);
  const pB = wait("Y", 30);
  console.log("Separate awaits on started promises:", await pA, await pB, `(~${Date.now() - t2}ms)`);

  async function getNum() {
    return 42;
  }
  console.log("1 (sync, unawaited async fn):", getNum()); // Promise { 42 }
  const pWait42 = (async () => {
    console.log("3 (after await 42 microtask):", await 42);
  })();
  console.log("2 (sync end)");
  await pWait42;

  // Q5: `forEach` ignores `async` vs `for...of` sequential await
  console.log("\n--- Q5: forEach vs for...of with async/await ---");
  const ids = [1, 2];
  const forEachLog = [];
  ids.forEach(async (id) => {
    forEachLog.push(await wait(`fe-${id}`, 10));
  });
  forEachLog.push("forEach-loop-finished-early");
  await wait("settle", 20);
  console.log("forEach order:", forEachLog); // ["forEach-loop-finished-early", "fe-1", "fe-2"]

  const forOfLog = [];
  for (const id of ids) {
    forOfLog.push(await wait(`fo-${id}`, 10));
  }
  forOfLog.push("forOf-finished-after-awaits");
  console.log("for...of order:", forOfLog); // ["fo-1", "fo-2", "forOf-finished-after-awaits"]
})();
