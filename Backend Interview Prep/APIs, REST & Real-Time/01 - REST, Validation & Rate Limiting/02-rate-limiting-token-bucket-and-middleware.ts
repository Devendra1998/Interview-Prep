/**
 * Topic: Token Bucket Rate Limiter (Supports Controlled Bursts + Smooth Refill)
 * Run: node 02-rate-limiting-token-bucket-and-middleware.ts
 */
class TokenBucket {
  private capacity: number;
  private refillPerSec: number;
  private buckets = new Map<string, { tokens: number; lastMs: number }>();

  constructor(capacity: number, refillPerSec: number) {
    this.capacity = capacity;
    this.refillPerSec = refillPerSec;
  }

  consume(clientId: string, nowMs: number, cost = 1): boolean {
    const state = this.buckets.get(clientId) ?? { tokens: this.capacity, lastMs: nowMs };
    const elapsedSec = Math.max(0, (nowMs - state.lastMs) / 1000);
    state.tokens = Math.min(this.capacity, state.tokens + elapsedSec * this.refillPerSec);
    state.lastMs = nowMs;

    if (state.tokens < cost) {
      this.buckets.set(clientId, state);
      return false;
    }
    state.tokens -= cost;
    this.buckets.set(clientId, state);
    return true;
  }
}

const limiter = new TokenBucket(2, 1); // burst 2, refill 1/sec
console.log("Burst & refill:", [
  limiter.consume("ip1", 0), // true (1 left)
  limiter.consume("ip1", 0), // true (0 left)
  limiter.consume("ip1", 0), // false (429!)
  limiter.consume("ip1", 1000), // true (+1 refilled after 1s)
]);
