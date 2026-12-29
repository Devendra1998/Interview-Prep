/**
 * Topic: Idempotency-Key Payment Guard & RFC 9457 Error Formatter
 * Run: node 01-rest-idempotency-pagination-and-errors.ts
 */
interface CachedReply {
  payloadHash: string;
  status: number;
  body: Record<string, unknown>;
}

class IdempotencyGuard {
  private store = new Map<string, CachedReply>();

  execute(
    key: string,
    payload: Record<string, unknown>,
    handler: () => Record<string, unknown>
  ): CachedReply {
    const hash = JSON.stringify(payload);
    const existing = this.store.get(key);
    if (existing) {
      if (existing.payloadHash !== hash) {
        return {
          payloadHash: hash,
          status: 409,
          body: { title: "Idempotency key reused with different payload", status: 409 },
        };
      }
      return existing; // replay exact same response without charging twice!
    }
    const created: CachedReply = { payloadHash: hash, status: 201, body: handler() };
    this.store.set(key, created);
    return created;
  }
}

let charges = 0;
const guard = new IdempotencyGuard();
const first = guard.execute("idem-1", { amount: 500 }, () => ({ txId: ++charges }));
const retry = guard.execute("idem-1", { amount: 500 }, () => ({ txId: ++charges }));
const mismatch = guard.execute("idem-1", { amount: 999 }, () => ({ txId: ++charges }));
console.log("Charges executed:", charges, "retry:", retry.body, "mismatch:", mismatch.status);
