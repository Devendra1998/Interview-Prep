/**
 * Topic: Read-Your-Writes Replica Router & Dynamo Quorum (W + R > N) Checker
 * Run: node 02-cap-theorem-replication-and-n-plus-1.js
 */
"use strict";

function isStrongQuorum(N, W, R) {
  return W + R > N;
}

class ReplicationRouter {
  constructor(stickyWindowMs = 3000) {
    this.stickyWindowMs = stickyWindowMs;
    this.lastWriteAt = new Map();
  }
  recordUserWrite(userId, nowMs) {
    this.lastWriteAt.set(userId, nowMs);
  }
  pickReadTarget(userId, nowMs) {
    const last = this.lastWriteAt.get(userId);
    if (last != null && nowMs - last <= this.stickyWindowMs) return "leader";
    return "read-replica";
  }
}

console.log("Quorum (N=3,W=2,R=2) strong?:", isStrongQuorum(3, 2, 2)); // true
console.log("Quorum (N=3,W=1,R=2) strong?:", isStrongQuorum(3, 1, 2)); // false (stale possible!)

const router = new ReplicationRouter(3000);
router.recordUserWrite("u1", 1000);
console.log("Read 500ms after write:", router.pickReadTarget("u1", 1500)); // 'leader'
console.log("Read 5s after write:", router.pickReadTarget("u1", 6000)); // 'read-replica'
