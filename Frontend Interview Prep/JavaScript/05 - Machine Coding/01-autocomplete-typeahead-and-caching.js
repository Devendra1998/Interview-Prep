/**
 * Topic: Autocomplete / Typeahead Core Engine (Cache, Race Guard, Keyboard Nav)
 * Run: node 01-autocomplete-typeahead-and-caching.js
 */
"use strict";

function createTypeaheadEngine(fetcher, { maxCache = 50, minChars = 1 } = {}) {
  const cache = new Map();
  let latestRequestId = 0;
  let activeController = null;
  let state = { query: "", items: [], activeIndex: -1, loading: false };

  async function search(rawQuery) {
    const query = rawQuery.trim();
    state.query = query;
    state.activeIndex = -1;

    if (query.length < minChars) {
      if (activeController) activeController.abort();
      state.items = [];
      state.loading = false;
      return state;
    }

    if (cache.has(query)) {
      const hit = cache.get(query);
      cache.delete(query); // refresh LRU
      cache.set(query, hit);
      state.items = hit;
      state.loading = false;
      return state;
    }

    if (activeController) activeController.abort();
    activeController = new AbortController();
    const requestId = ++latestRequestId;
    state.loading = true;

    try {
      const results = await fetcher(query, { signal: activeController.signal });
      if (requestId !== latestRequestId) return state; // stale response guard!

      if (cache.size >= maxCache) {
        cache.delete(cache.keys().next().value);
      }
      cache.set(query, results);
      state.items = results;
      state.loading = false;
      return state;
    } catch (err) {
      if (err.name === "AbortError" || requestId !== latestRequestId) return state;
      state.loading = false;
      throw err;
    }
  }

  function handleKey(key) {
    const len = state.items.length;
    if (!len) return null;
    if (key === "ArrowDown") state.activeIndex = (state.activeIndex + 1) % len;
    else if (key === "ArrowUp") state.activeIndex = (state.activeIndex - 1 + len) % len;
    else if (key === "Escape") state.activeIndex = -1;
    else if (key === "Enter" && state.activeIndex >= 0) return state.items[state.activeIndex];
    return null;
  }

  return { search, handleKey, getState: () => ({ ...state }), cache };
}

// --- Tests ---
(async () => {
  let networkCalls = 0;
  const mockApi = (q, { signal }) =>
    new Promise((resolve, reject) => {
      networkCalls++;
      // Simulate older query "r" being slower (40ms) than newer "re" (10ms)
      const delay = q === "r" ? 40 : 10;
      const t = setTimeout(() => resolve([`${q}-1`, `${q}-2`]), delay);
      signal.addEventListener("abort", () => {
        clearTimeout(t);
        const e = new Error("Aborted");
        e.name = "AbortError";
        reject(e);
      });
    });

  const engine = createTypeaheadEngine(mockApi);
  const pSlow = engine.search("r");
  const pFast = engine.search("re");
  await Promise.all([pSlow, pFast]);
  console.log("Race winner items:", engine.getState().items); // ['re-1', 're-2']

  await engine.search("re"); // cache hit!
  console.log("Total network calls (re cached):", networkCalls); // 2

  engine.handleKey("ArrowDown");
  engine.handleKey("ArrowDown");
  console.log("Keyboard Enter selection:", engine.handleKey("Enter")); // 're-2'
})();
