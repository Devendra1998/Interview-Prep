/**
 * Topic: Testing Liveness (/healthz) vs Readiness (/readyz) Probes (`node:test`)
 * Run: node 02-healthchecks-metrics-and-testing.test.js
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");

function createHealthHandlers({ isShuttingDown, pingDb }) {
  return {
    healthz: () => ({ status: 200, body: { ok: true } }), // never fail on external DB outage!
    readyz: async () => {
      if (isShuttingDown() || !(await pingDb())) {
        return { status: 503, body: { ready: false } };
      }
      return { status: 200, body: { ready: true } };
    },
  };
}

test("/healthz stays 200 even if DB is temporarily unreachable", async () => {
  const probes = createHealthHandlers({ isShuttingDown: () => false, pingDb: async () => false });
  assert.equal(probes.healthz().status, 200);
  assert.equal((await probes.readyz()).status, 503);
});
