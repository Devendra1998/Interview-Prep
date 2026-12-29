/**
 * Topic: AsyncLocalStorage Correlation Request-ID Structured Logger
 * Run: node 01-microservices-api-gateway-and-logging.js
 */
"use strict";
const { AsyncLocalStorage } = require("node:async_hooks");

const reqContext = new AsyncLocalStorage();

function logInfo(msg, extra = {}) {
  const ctx = reqContext.getStore() || {};
  console.log(JSON.stringify({ level: "info", requestId: ctx.requestId ?? "none", msg, ...extra }));
}

async function serviceLayerWork() {
  await new Promise((r) => setTimeout(r, 5));
  logInfo("Fetched user profile", { cached: false }); // automatically carries requestId!
}

reqContext.run({ requestId: "req-abc-123" }, async () => {
  await serviceLayerWork();
});
