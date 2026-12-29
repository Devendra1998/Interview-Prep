/**
 * Topic: Canary Traffic Weighted Router + Error-Rate Auto-Rollback Gate
 * Run: node 02-canary-traffic-router.js
 */
"use strict";

class CanaryController {
  constructor({ canaryWeightPct = 5, maxErrorRate = 0.02 } = {}) {
    this.canaryWeightPct = canaryWeightPct;
    this.maxErrorRate = maxErrorRate;
    this.canaryStats = { total: 0, errors: 0 };
    this.rolledBack = false;
  }

  pickTarget(bucket0to99) {
    if (this.rolledBack) return "stable";
    return bucket0to99 < this.canaryWeightPct ? "canary" : "stable";
  }

  recordCanaryOutcome(isError) {
    this.canaryStats.total++;
    if (isError) this.canaryStats.errors++;
    const rate = this.canaryStats.errors / this.canaryStats.total;
    if (this.canaryStats.total >= 10 && rate > this.maxErrorRate) {
      this.rolledBack = true; // automatic circuit-break rollback to stable!
    }
  }
}

const ctrl = new CanaryController({ canaryWeightPct: 10, maxErrorRate: 0.05 });
console.log("Bucket 5 target:", ctrl.pickTarget(5)); // 'canary'
for (let i = 0; i < 10; i++) ctrl.recordCanaryOutcome(i === 0); // 10% error rate > 5%!
console.log("Rolled back?:", ctrl.rolledBack, "Bucket 5 after rollback:", ctrl.pickTarget(5)); // true 'stable'
