/**
 * Topic: Singleflight In-Flight Coalescing Preventing Cache Stampede
 * Run: node 01-cache-aside-write-through-and-stampede.js
 */
"use strict";

class SingleflightCache {
  constructor() {
    this.store = new Map();
    this.inflight = new Map();
  }

  async getOrLoad(key, dbLoader) {
    if (this.store.has(key)) return this.store.get(key);
    if (this.inflight.has(key)) return this.inflight.get(key); // coalesce concurrent misses!

    const p = Promise.resolve()
      .then(dbLoader)
      .then((val) => {
        this.store.set(key, val);
        return val;
      })
      .finally(() => this.inflight.delete(key));

    this.inflight.set(key, p);
    return p;
  }
}

(async () => {
  let dbHits = 0;
  const cache = new SingleflightCache();
  const loadHotItem = () =>
    new Promise((r) => setTimeout(() => r({ id: 1, dbCalls: ++dbHits }), 20));

  const results = await Promise.all([
    cache.getOrLoad("hot:1", loadHotItem),
    cache.getOrLoad("hot:1", loadHotItem),
    cache.getOrLoad("hot:1", loadHotItem),
  ]);
  console.log("Stampede DB hits for 3 concurrent misses:", dbHits, "results:", results.length); // 1, 3
})();
