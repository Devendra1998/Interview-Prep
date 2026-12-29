/**
 * Topic: Keyed List Reconciliation & Interruptible Fiber Work-Loop Simulation
 * Run: node 03-virtual-dom-reconciliation-and-fiber.js
 */
"use strict";

// 1. Keyed vs Index reconciliation comparison
function reconcileKeyed(oldItems, newItems) {
  const oldByKey = new Map(oldItems.map((item, idx) => [item.key, { ...item, oldIdx: idx }]));
  const ops = [];
  newItems.forEach((next, newIdx) => {
    const match = oldByKey.get(next.key);
    if (!match) ops.push(`MOUNT ${next.key} at ${newIdx}`);
    else if (match.oldIdx !== newIdx) ops.push(`REUSE+MOVE ${next.key} (${match.oldIdx} -> ${newIdx})`);
    else ops.push(`KEEP ${next.key} at ${newIdx}`);
  });
  return ops;
}

// 2. Interruptible Fiber-style linked-list traversal (child -> sibling -> return)
function createFiberTree() {
  const root = { name: "App", child: null, sibling: null, return: null };
  const header = { name: "Header", child: null, sibling: null, return: root };
  const main = { name: "Main", child: null, sibling: null, return: root };
  const item = { name: "ListItem", child: null, sibling: null, return: main };
  root.child = header;
  header.sibling = main;
  main.child = item;
  return root;
}

function performUnitOfWork(fiber, visited) {
  visited.push(fiber.name);
  if (fiber.child) return fiber.child;
  let next = fiber;
  while (next) {
    if (next.sibling) return next.sibling;
    next = next.return;
  }
  return null;
}

// --- Tests ---
const oldList = [{ key: "id-a" }, { key: "id-b" }];
const prepended = [{ key: "id-new" }, { key: "id-a" }, { key: "id-b" }];
console.log("Keyed prepend ops:", reconcileKeyed(oldList, prepended));
// Notice id-a and id-b are REUSED (state preserved!), only id-new is MOUNTED!

// Simulate time-sliced Fiber walk yielding every 2 units of work
let wip = createFiberTree();
const visited = [];
let slices = 0;
while (wip) {
  slices++;
  for (let budget = 2; budget > 0 && wip; budget--) {
    wip = performUnitOfWork(wip, visited);
  }
}
console.log("Fiber DFS order:", visited, "in", slices, "time slices");
