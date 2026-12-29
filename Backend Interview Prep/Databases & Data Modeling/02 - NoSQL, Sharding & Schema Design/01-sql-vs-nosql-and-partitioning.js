/**
 * Topic: Consistent Hashing Ring with Virtual Nodes (Minimal Key Redistribution)
 * Run: node 01-sql-vs-nosql-and-partitioning.js
 */
"use strict";
const crypto = require("node:crypto");

function hashInt(str) {
  return crypto.createHash("sha256").update(str).digest().readUInt32BE(0);
}

class ConsistentHashRing {
  constructor(vnodes = 50) {
    this.vnodes = vnodes;
    this.ring = []; // sorted [{ pos, node }]
  }

  addNode(node) {
    for (let i = 0; i < this.vnodes; i++) {
      this.ring.push({ pos: hashInt(`${node}#${i}`), node });
    }
    this.ring.sort((a, b) => a.pos - b.pos);
  }

  getNode(key) {
    if (!this.ring.length) return null;
    const h = hashInt(key);
    let lo = 0;
    let hi = this.ring.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (this.ring[mid].pos >= h) hi = mid - 1;
      else lo = mid + 1;
    }
    return (this.ring[lo] ?? this.ring[0]).node;
  }
}

const ring = new ConsistentHashRing(20);
["shard-A", "shard-B", "shard-C"].forEach((n) => ring.addNode(n));
const keys = Array.from({ length: 100 }, (_, i) => `user:${i}`);
const before = keys.map((k) => ring.getNode(k));

ring.addNode("shard-D");
const after = keys.map((k) => ring.getNode(k));
const moved = keys.filter((_, i) => before[i] !== after[i]).length;
console.log("Keys moved after adding 4th shard (target ~25%):", moved + "%");
