/**
 * Topic: Declarative Network Handler Router Pattern (MSW-Style Per-Test Override)
 * Run: node 01-msw-network-mocking-vs-spies.test.js
 */
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");

function createMockNetwork(defaultHandlers) {
  let active = [...defaultHandlers];
  return {
    use: (handler) => active.unshift(handler), // per-test override takes precedence
    reset: () => (active = [...defaultHandlers]),
    fetch: async (url) => {
      const match = active.find((h) => h.url === url);
      if (!match) return new Response(null, { status: 404 });
      return match.resolve();
    },
  };
}

const mockNet = createMockNetwork([
  { url: "/api/profile", resolve: () => Response.json({ name: "Dev" }) },
]);

test.afterEach(() => mockNet.reset());

test("returns default mocked profile JSON", async () => {
  const res = await mockNet.fetch("/api/profile");
  assert.equal(res.ok, true);
  assert.deepEqual(await res.json(), { name: "Dev" });
});

test("supports per-test 500 error override without leaking to next test", async () => {
  mockNet.use({ url: "/api/profile", resolve: () => new Response("Down", { status: 500 }) });
  const res = await mockNet.fetch("/api/profile");
  assert.equal(res.status, 500);
});
