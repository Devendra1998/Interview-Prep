/**
 * Topic: Bounded Retry Queue + Dead-Letter Queue (DLQ) Poison-Pill Router
 * Run: node 01-kafka-rabbitmq-dlq-and-retries.js
 */
"use strict";

async function processQueueWithDLQ(messages, handler, maxAttempts = 3) {
  const processed = [];
  const dlq = [];

  for (const msg of messages) {
    let done = false;
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
      try {
        await handler(msg, attempt);
        processed.push(msg.id);
        done = true;
        break;
      } catch (err) {
        if (attempt === maxAttempts) {
          dlq.push({ id: msg.id, reason: err.message, attempts: attempt });
        }
      }
    }
    if (!done) continue;
  }
  return { processed, dlq };
}

(async () => {
  const out = await processQueueWithDLQ(
    [{ id: "m1" }, { id: "m2-flaky" }, { id: "m3-poison" }],
    async (msg, attempt) => {
      if (msg.id === "m2-flaky" && attempt < 2) throw new Error("Transient timeout");
      if (msg.id === "m3-poison") throw new Error("Malformed payload");
    }
  );
  console.log("Queue outcome:", out); // processed: ['m1', 'm2-flaky'], dlq: [{ id: 'm3-poison', ... }]
})();
