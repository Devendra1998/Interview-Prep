/**
 * Topic: Bounded Async TaskRunner(concurrency) & Sliding-Window Rate Limiter
 * Run: node 01-concurrency-task-runner-and-rate-limiter.js
 */
"use strict";

class TaskRunner {
  constructor(concurrency) {
    this.concurrency = concurrency;
    this.running = 0;
    this.queue = [];
  }

  push(taskFn) {
    return new Promise((resolve, reject) => {
      this.queue.push({ taskFn, resolve, reject });
      this._drain();
    });
  }

  _drain() {
    while (this.running < this.concurrency && this.queue.length > 0) {
      const { taskFn, resolve, reject } = this.queue.shift();
      this.running++;
      Promise.resolve()
        .then(taskFn)
        .then(resolve, reject)
        .finally(() => {
          this.running--;
          this._drain();
        });
    }
  }
}

class SlidingWindowLimiter {
  constructor(limit, windowMs) {
    this.limit = limit;
    this.windowMs = windowMs;
    this.hits = [];
  }
  allow(nowMs) {
    while (this.hits.length && nowMs - this.hits[0] >= this.windowMs) {
      this.hits.shift();
    }
    if (this.hits.length >= this.limit) return false;
    this.hits.push(nowMs);
    return true;
  }
}

(async () => {
  let active = 0;
  let maxSeen = 0;
  const runner = new TaskRunner(2);
  const job = (ms, val) => async () => {
    active++;
    maxSeen = Math.max(maxSeen, active);
    await new Promise((r) => setTimeout(r, ms));
    active--;
    return val;
  };
  const out = await Promise.all([
    runner.push(job(20, 1)),
    runner.push(job(10, 2)),
    runner.push(job(10, 3)),
  ]);
  console.log("TaskRunner out:", out, "max concurrent:", maxSeen); // [1,2,3], 2

  const limiter = new SlidingWindowLimiter(2, 100);
  console.log("Rate limiter:", [
    limiter.allow(0),
    limiter.allow(10),
    limiter.allow(20),
    limiter.allow(105),
  ]); // [true, true, false, true]
})();
