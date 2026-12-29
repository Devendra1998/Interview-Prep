/**
 * Topic: Breaking Long Tasks for INP (>50ms budget) & CLS Layout Shift Math
 * Run: node 02-core-web-vitals-lcp-inp-cls.js
 */
"use strict";

// 1. Chunked task runner keeping each slice under frame budget (protects INP!)
const yieldToMain = () => new Promise((resolve) => setTimeout(resolve, 0));

async function processInChunks(items, workerFn, { chunkSize = 1000 } = {}) {
  let slices = 0;
  for (let i = 0; i < items.length; i += chunkSize) {
    const end = Math.min(i + chunkSize, items.length);
    for (let j = i; j < end; j++) workerFn(items[j]);
    slices++;
    if (end < items.length) await yieldToMain(); // let browser paint / handle user input!
  }
  return slices;
}

// 2. Simplified CLS single-shift formula: impactFraction * distanceFraction
function computeLayoutShiftScore(impactFraction, distanceFraction) {
  return Number((impactFraction * distanceFraction).toFixed(4));
}

// --- Tests ---
(async () => {
  let sum = 0;
  const items = Array.from({ length: 3500 }, (_, i) => i + 1);
  const slices = await processInChunks(items, (n) => (sum += n), { chunkSize: 1000 });
  console.log("Chunked sum:", sum, "yield slices:", slices); // 6126750, 4
  console.log("Banner jump CLS (50% area moved 20%):", computeLayoutShiftScore(0.5, 0.2)); // 0.1
})();
