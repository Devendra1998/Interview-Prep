/**
 * Topic: Saga Orchestrator Running Compensating Rollbacks on Failure
 * Run: node 02-transactional-outbox-and-saga-pattern.js
 */
"use strict";

async function runSaga(steps) {
  const completed = [];
  try {
    for (const step of steps) {
      await step.execute();
      completed.push(step);
    }
    return { status: "COMMITTED" };
  } catch (err) {
    // Compensate in reverse order!
    while (completed.length > 0) {
      const done = completed.pop();
      await done.compensate();
    }
    return { status: "ROLLED_BACK", reason: err.message };
  }
}

(async () => {
  const log = [];
  const res = await runSaga([
    { execute: async () => log.push("reserve-inventory"), compensate: async () => log.push("release-inventory") },
    { execute: async () => log.push("charge-card"), compensate: async () => log.push("refund-card") },
    { execute: async () => { throw new Error("Shipping unavailable"); }, compensate: async () => {} },
  ]);
  console.log("Saga status:", res, "trace:", log);
})();
