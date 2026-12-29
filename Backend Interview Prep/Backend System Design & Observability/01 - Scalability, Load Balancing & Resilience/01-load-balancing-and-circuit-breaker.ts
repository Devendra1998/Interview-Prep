/**
 * Topic: Circuit Breaker State Machine (CLOSED -> OPEN -> HALF_OPEN)
 * Run: node 01-load-balancing-and-circuit-breaker.ts
 */
type CircuitState = "CLOSED" | "OPEN" | "HALF_OPEN";

class CircuitBreaker {
  state: CircuitState = "CLOSED";
  private failures = 0;
  private openedAt = 0;
  private threshold: number;
  private cooldownMs: number;

  constructor(threshold = 2, cooldownMs = 50) {
    this.threshold = threshold;
    this.cooldownMs = cooldownMs;
  }

  async exec<T>(fn: () => Promise<T>): Promise<T> {
    if (this.state === "OPEN") {
      if (Date.now() - this.openedAt < this.cooldownMs) throw new Error("Circuit OPEN: fail-fast");
      this.state = "HALF_OPEN";
    }
    try {
      const res = await fn();
      this.failures = 0;
      this.state = "CLOSED";
      return res;
    } catch (err) {
      this.failures++;
      if (this.failures >= this.threshold) {
        this.state = "OPEN";
        this.openedAt = Date.now();
      }
      throw err;
    }
  }
}

(async () => {
  const cb = new CircuitBreaker(2, 30);
  const failing = async () => { throw new Error("Downstream 500"); };
  await cb.exec(failing).catch(() => {});
  await cb.exec(failing).catch(() => {});
  console.log("State after 2 failures:", cb.state); // 'OPEN'
  await cb.exec(async () => "ok").catch((e) => console.log("Fast fail:", e.message));
  await new Promise((r) => setTimeout(r, 35));
  console.log("Half-open recovery:", await cb.exec(async () => "recovered"), "state:", cb.state);
})();
