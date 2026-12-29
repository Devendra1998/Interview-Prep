/**
 * Topic: Find Corresponding Node in Cloned DOM Tree & getElementsByTagName
 * Run: node 01-dom-tree-traversal-and-node-matching.js
 */
"use strict";

function makeNode(tag, children = [], id = null) {
  const node = { tag, id, children, parent: null };
  for (const ch of children) ch.parent = node;
  return node;
}

// 1. O(depth) path-replay solution (no full tree scan needed!)
function findCorrespondingNode(rootA, rootB, targetA) {
  const path = [];
  let cur = targetA;
  while (cur !== rootA && cur.parent) {
    path.push(cur.parent.children.indexOf(cur));
    cur = cur.parent;
  }
  let match = rootB;
  for (let i = path.length - 1; i >= 0; i--) {
    match = match.children[path[i]];
  }
  return match;
}

// 2. DFS pre-order getElementsByTagName
function getElementsByTag(root, tag) {
  const target = tag.toUpperCase();
  const out = [];
  (function walk(node) {
    if (node.tag.toUpperCase() === target) out.push(node);
    for (const ch of node.children) walk(ch);
  })(root);
  return out;
}

// --- Tests ---
const targetA = makeNode("span", [], "target");
const rootA = makeNode("div", [makeNode("p"), makeNode("section", [targetA])]);
const rootB = makeNode("div", [makeNode("p"), makeNode("section", [makeNode("span", [], "mirror")])]);

console.log("Mirror node id:", findCorrespondingNode(rootA, rootB, targetA).id); // 'mirror'
console.log("Tag count 'span':", getElementsByTag(rootA, "span").length); // 1
