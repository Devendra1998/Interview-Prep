/**
 * Topic: Content-Hash Task Caching Model (Turborepo-Style Affected Cache)
 * Run: node 01-monorepos-workspaces-and-caching.js
 */
"use strict";
const crypto = require("node:crypto");

function computeTaskHash({ pkgFiles, envVars, upstreamHashes }) {
  const h = crypto.createHash("sha256");
  h.update(JSON.stringify({ pkgFiles, envVars, upstreamHashes }));
  return h.digest("hex").slice(0, 12);
}

const cache = new Map();
function runCachedBuild(pkg, inputs) {
  const key = computeTaskHash(inputs);
  if (cache.has(key)) return { status: "CACHE_HIT", hash: key };
  cache.set(key, `dist/${pkg}`);
  return { status: "REBUILT", hash: key };
}

console.log(runCachedBuild("ui", { pkgFiles: ["btn.tsx:v1"], envVars: {}, upstreamHashes: [] }));
console.log(runCachedBuild("ui", { pkgFiles: ["btn.tsx:v1"], envVars: {}, upstreamHashes: [] })); // CACHE_HIT!
