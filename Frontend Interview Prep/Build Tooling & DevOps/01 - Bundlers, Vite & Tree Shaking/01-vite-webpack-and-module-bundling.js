/**
 * Topic: Mini Module Dependency Graph Traversal (How Bundlers Resolve Chunks)
 * Run: node 01-vite-webpack-and-module-bundling.js
 */
"use strict";

function buildDependencyOrder(entry, graph) {
  const visited = new Set();
  const order = [];

  function dfs(mod) {
    if (visited.has(mod)) return;
    visited.add(mod);
    for (const dep of graph[mod] || []) dfs(dep);
    order.push(mod); // dependencies come before module importing them
  }

  dfs(entry);
  return order;
}

const moduleGraph = {
  "index.js": ["app.js", "utils.js"],
  "app.js": ["button.js", "utils.js"],
  "button.js": [],
  "utils.js": [],
};

console.log("Bundle execution order:", buildDependencyOrder("index.js", moduleGraph));
// ['button.js', 'utils.js', 'app.js', 'index.js']
