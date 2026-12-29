/**
 * Topic: CDN Edge Cache (`s-maxage` + Tag Surrogate-Key Purge) Simulation
 * Run: node 01-cdn-cache-invalidation-model.js
 */
"use strict";

class EdgeCache {
  constructor() {
    this.entries = new Map();
  }
  put(path, body, { sMaxAgeSec, tags = [] }, nowSec) {
    this.entries.set(path, { body, expiresAt: nowSec + sMaxAgeSec, tags: new Set(tags) });
  }
  get(path, nowSec) {
    const e = this.entries.get(path);
    if (!e || nowSec >= e.expiresAt) return { hit: false };
    return { hit: true, body: e.body };
  }
  purgeByTag(tag) {
    let purged = 0;
    for (const [k, v] of this.entries) {
      if (v.tags.has(tag)) {
        this.entries.delete(k);
        purged++;
      }
    }
    return purged;
  }
}

const cdn = new EdgeCache();
cdn.put("/blog/1", "<html>v1</html>", { sMaxAgeSec: 3600, tags: ["post-1"] }, 100);
console.log("Edge before purge:", cdn.get("/blog/1", 120)); // hit: true
console.log("Purged count:", cdn.purgeByTag("post-1")); // 1
console.log("Edge after purge:", cdn.get("/blog/1", 121)); // hit: false
