/**
 * Topic: Mini DataLoader (Microtask Batching + Per-Request Cache Fixing N+1 Queries)
 * Run: node 01-graphql-n-plus-one-and-dataloader.ts
 */
class MiniDataLoader<K, V> {
  private batchFn: (keys: readonly K[]) => Promise<V[]>;
  private cache = new Map<K, Promise<V>>();
  private queue: Array<{ key: K; resolve: (v: V) => void; reject: (e: unknown) => void }> = [];
  private scheduled = false;

  constructor(batchFn: (keys: readonly K[]) => Promise<V[]>) {
    this.batchFn = batchFn;
  }

  load(key: K): Promise<V> {
    if (this.cache.has(key)) return this.cache.get(key)!;
    const p = new Promise<V>((resolve, reject) => {
      this.queue.push({ key, resolve, reject });
      if (!this.scheduled) {
        this.scheduled = true;
        queueMicrotask(() => this.flush());
      }
    });
    this.cache.set(key, p);
    return p;
  }

  private async flush() {
    const batch = this.queue.splice(0);
    this.scheduled = false;
    try {
      const values = await this.batchFn(batch.map((b) => b.key));
      batch.forEach((b, i) => b.resolve(values[i]));
    } catch (err) {
      batch.forEach((b) => b.reject(err));
    }
  }
}

(async () => {
  let dbCalls = 0;
  const userLoader = new MiniDataLoader<string, string>(async (ids) => {
    dbCalls++;
    return ids.map((id) => `User(${id})`);
  });
  // 4 concurrent calls collapse into 1 batch DB query (and 'u1' deduplicated via cache!)
  const res = await Promise.all([
    userLoader.load("u1"),
    userLoader.load("u2"),
    userLoader.load("u1"),
    userLoader.load("u3"),
  ]);
  console.log("Batch resolved:", res, "DB queries executed:", dbCalls); // dbCalls: 1
})();
