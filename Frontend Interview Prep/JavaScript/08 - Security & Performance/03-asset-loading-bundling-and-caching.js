/**
 * Topic: Script Execution Timeline Simulator & Responsive srcset Width Picker
 * Run: node 03-asset-loading-bundling-and-caching.js
 */
"use strict";

function simulateScriptOrder(scripts) {
  // scripts: [{ name, mode: 'sync' | 'async' | 'defer', downloadMs }]
  const syncAndDefer = [];
  const asyncReady = [...scripts]
    .filter((s) => s.mode === "async")
    .sort((a, b) => a.downloadMs - b.downloadMs)
    .map((s) => `${s.name}(async@${s.downloadMs}ms)`);

  for (const s of scripts) {
    if (s.mode === "sync") syncAndDefer.push(`${s.name}(sync)`);
  }
  for (const s of scripts) {
    if (s.mode === "defer") syncAndDefer.push(`${s.name}(defer)`);
  }
  return { asyncReadyOrder: asyncReady, orderedBeforeDCL: syncAndDefer };
}

function pickSrcsetCandidate(candidates, viewportPx, dpr = 1) {
  const neededWidth = viewportPx * dpr;
  const sorted = [...candidates].sort((a, b) => a.width - b.width);
  return sorted.find((c) => c.width >= neededWidth) || sorted[sorted.length - 1];
}

// --- Tests ---
console.log(
  "Script order:",
  simulateScriptOrder([
    { name: "vendor.js", mode: "defer", downloadMs: 80 },
    { name: "analytics.js", mode: "async", downloadMs: 20 },
    { name: "app.js", mode: "defer", downloadMs: 30 }, // waits for vendor.js!
  ])
);

const imgPool = [
  { url: "hero-400.avif", width: 400 },
  { url: "hero-800.avif", width: 800 },
  { url: "hero-1600.avif", width: 1600 },
];
console.log("Retina mobile (375px @2x):", pickSrcsetCandidate(imgPool, 375, 2)); // hero-800.avif
