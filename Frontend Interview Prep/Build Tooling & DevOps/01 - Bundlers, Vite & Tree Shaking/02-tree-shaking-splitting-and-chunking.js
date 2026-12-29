/**
 * Topic: Dead-Export Tree-Shaking Reachability Analyzer
 * Run: node 02-tree-shaking-splitting-and-chunking.js
 */
"use strict";

function treeShakeExports(entryImports, exportsMap) {
  const used = new Set();
  const stack = [...entryImports];
  while (stack.length) {
    const sym = stack.pop();
    if (used.has(sym)) continue;
    used.add(sym);
    for (const dep of exportsMap[sym] || []) stack.push(dep);
  }
  const dropped = Object.keys(exportsMap).filter((k) => !used.has(k));
  return { kept: [...used], dropped };
}

const exportsGraph = {
  formatPrice: ["roundTwo"],
  roundTwo: [],
  unusedLegacyChart: ["heavyMathLib"],
  heavyMathLib: [],
};

console.log("Tree-shaken output:", treeShakeExports(["formatPrice"], exportsGraph));
// kept: ['formatPrice', 'roundTwo'], dropped: ['unusedLegacyChart', 'heavyMathLib']
