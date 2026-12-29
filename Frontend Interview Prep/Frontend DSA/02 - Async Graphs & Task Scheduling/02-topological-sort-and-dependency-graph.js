/**
 * Topic: Kahn's Topological Sort for Frontend Task / Module Dependency Graph
 * Run: node 02-topological-sort-and-dependency-graph.js
 */
"use strict";

function topoSort(depsMap) {
  // depsMap: { task: [prerequisites...] }
  const inDegree = new Map();
  const adj = new Map();

  for (const [node, prereqs] of Object.entries(depsMap)) {
    if (!inDegree.has(node)) inDegree.set(node, 0);
    if (!adj.has(node)) adj.set(node, []);
    for (const pre of prereqs) {
      if (!adj.has(pre)) adj.set(pre, []);
      if (!inDegree.has(pre)) inDegree.set(pre, 0);
      adj.get(pre).push(node);
      inDegree.set(node, inDegree.get(node) + 1);
    }
  }

  const queue = [];
  for (const [node, deg] of inDegree) if (deg === 0) queue.push(node);

  const order = [];
  while (queue.length) {
    const cur = queue.shift();
    order.push(cur);
    for (const next of adj.get(cur) || []) {
      const d = inDegree.get(next) - 1;
      inDegree.set(next, d);
      if (d === 0) queue.push(next);
    }
  }

  if (order.length !== inDegree.size) throw new Error("Circular dependency detected");
  return order;
}

console.log(
  "Execution order:",
  topoSort({
    renderDashboard: ["fetchUser", "fetchChartData"],
    fetchChartData: ["fetchUser"],
    fetchUser: ["initAuth"],
    initAuth: [],
  })
); // ['initAuth', 'fetchUser', 'fetchChartData', 'renderDashboard']
