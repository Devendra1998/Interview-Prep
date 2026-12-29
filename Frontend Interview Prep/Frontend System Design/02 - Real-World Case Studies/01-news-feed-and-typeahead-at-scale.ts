/**
 * Topic: Smart Prefix-Cache Hit (Client-Side Sub-Filtering Complete Prefix Results)
 * Run: node 01-news-feed-and-typeahead-at-scale.ts
 */
interface PrefixEntry {
  items: string[];
  isComplete: boolean; // true when server returned fewer than pageLimit (no more matches!)
}

class SmartTypeaheadCache {
  private cache = new Map<string, PrefixEntry>();

  set(query: string, items: string[], limit: number) {
    this.cache.set(query.toLowerCase(), { items, isComplete: items.length < limit });
  }

  tryLocalMatch(rawQuery: string): string[] | null {
    const q = rawQuery.toLowerCase();
    if (this.cache.has(q)) return this.cache.get(q)!.items;
    // Walk shorter prefixes: if "rea" was complete, "reac" needs 0 API calls!
    for (let len = q.length - 1; len >= 1; len--) {
      const prefix = q.slice(0, len);
      const hit = this.cache.get(prefix);
      if (hit?.isComplete) {
        return hit.items.filter((item) => item.toLowerCase().includes(q));
      }
    }
    return null;
  }
}

const cache = new SmartTypeaheadCache();
cache.set("rea", ["react", "readme", "reasonml"], 10); // < 10 -> complete!
console.log("0-network sub-filter for 'reac':", cache.tryLocalMatch("reac")); // ['react']
