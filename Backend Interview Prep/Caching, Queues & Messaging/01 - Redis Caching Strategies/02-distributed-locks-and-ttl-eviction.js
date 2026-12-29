/**
 * Topic: Lease Lock with Monotonic Fencing Tokens Preventing Stale Worker Writes
 * Run: node 02-distributed-locks-and-ttl-eviction.js
 */
"use strict";

class FencedLockStore {
  constructor() {
    this.tokenSeq = 0;
    this.lastAcceptedToken = 0;
    this.holder = null;
  }

  acquire(workerId) {
    this.holder = { workerId, token: ++this.tokenSeq };
    return this.holder.token;
  }

  writeIfValid(token, data) {
    if (token < this.lastAcceptedToken) {
      return { ok: false, reason: `Stale fencing token ${token} < ${this.lastAcceptedToken}` };
    }
    this.lastAcceptedToken = token;
    return { ok: true, token, data };
  }
}

const lock = new FencedLockStore();
const tokA = lock.acquire("worker-A"); // token 1 (A stalls!)
const tokB = lock.acquire("worker-B"); // token 2 (lease expired, B takes over)
console.log("Worker B write:", lock.writeIfValid(tokB, "new"));
console.log("Stale Worker A write:", lock.writeIfValid(tokA, "stale")); // rejected!
