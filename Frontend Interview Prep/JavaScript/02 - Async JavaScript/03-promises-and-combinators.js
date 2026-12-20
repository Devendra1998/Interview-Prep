/**
 * Topic: Promises & Combinators
 * Run: node 03-promises-and-combinators.js
 */

const delayVal = (val, ms, shouldReject = false) =>
  new Promise((resolve, reject) =>
    setTimeout(() => (shouldReject ? reject(new Error(String(val))) : resolve(val)), ms)
  );

(async () => {
  // Q1: `.then` / `.catch` recovery & `.finally` passthrough
  console.log("--- Q1: Chaining, Recovery & finally ---");
  const finalVal = await Promise.reject(new Error("Initial failure"))
    .catch((err) => {
      console.log("Recovered from:", err.message);
      return "RecoveredValue"; // recovers the chain!
    })
    .finally(() => {
      console.log("finally ran (receives 0 args)");
    })
    .then((v) => `${v} -> Chained`);
  console.log("Final chained value:", finalVal);

  // Q2: Promise.all vs allSettled vs race vs any
  console.log("\n--- Q2: Combinators Comparison ---");
  const fastFail = delayVal("fastFail", 10, true);
  const slowWin = delayVal("slowWin", 30, false);
  const fastWin = delayVal("fastWin", 20, false);

  try {
    await Promise.all([fastFail, slowWin]);
  } catch (err) {
    console.log("Promise.all failed fast:", err.message);
  }

  const settled = await Promise.allSettled([fastFail, fastWin]);
  console.log("Promise.allSettled:", settled.map((s) => s.status));

  try {
    await Promise.race([fastFail, slowWin]);
  } catch (err) {
    console.log("Promise.race settled with first (rejection):", err.message);
  }

  const anyWinner = await Promise.any([fastFail, fastWin, slowWin]);
  console.log("Promise.any first fulfillment:", anyWinner);
})();
