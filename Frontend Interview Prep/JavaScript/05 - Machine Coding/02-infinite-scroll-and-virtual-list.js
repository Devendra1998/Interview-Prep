/**
 * Topic: Virtual List Windowing Math & Infinite Scroll Pagination Controller
 * Run: node 02-infinite-scroll-and-virtual-list.js
 */
"use strict";

function computeVirtualWindow({
  scrollTop,
  viewportHeight,
  itemHeight,
  totalCount,
  overscan = 2,
}) {
  if (totalCount <= 0) {
    return { startIndex: 0, endIndex: -1, offsetY: 0, totalHeight: 0 };
  }
  const visibleStart = Math.floor(scrollTop / itemHeight);
  const visibleEnd = Math.ceil((scrollTop + viewportHeight) / itemHeight) - 1;
  const startIndex = Math.max(0, visibleStart - overscan);
  const endIndex = Math.min(totalCount - 1, visibleEnd + overscan);
  return {
    startIndex,
    endIndex,
    offsetY: startIndex * itemHeight,
    totalHeight: totalCount * itemHeight,
  };
}

class InfiniteFeedController {
  constructor(fetchPage) {
    this.fetchPage = fetchPage;
    this.items = [];
    this.cursor = null;
    this.hasMore = true;
    this.isFetching = false;
  }

  async loadNext() {
    if (this.isFetching || !this.hasMore) return false;
    this.isFetching = true;
    try {
      const { data, nextCursor } = await this.fetchPage(this.cursor);
      this.items.push(...data);
      this.cursor = nextCursor;
      this.hasMore = Boolean(nextCursor);
      return true;
    } finally {
      this.isFetching = false;
    }
  }
}

// --- Tests ---
const win = computeVirtualWindow({
  scrollTop: 500,
  viewportHeight: 300,
  itemHeight: 50,
  totalCount: 10000,
  overscan: 2,
});
console.log("Virtual window for 10k list at scrollTop 500:", win);
// startIndex: 8, endIndex: 17, offsetY: 400, totalHeight: 500000

(async () => {
  let apiCalls = 0;
  const feed = new InfiniteFeedController(async (cursor) => {
    apiCalls++;
    await new Promise((r) => setTimeout(r, 15));
    if (!cursor) return { data: ["p1", "p2"], nextCursor: "c2" };
    return { data: ["p3"], nextCursor: null };
  });

  // Trigger two concurrent sentinel intersections -> second is ignored!
  await Promise.all([feed.loadNext(), feed.loadNext()]);
  await feed.loadNext();
  await feed.loadNext(); // hasMore is false -> ignored!
  console.log("Feed items:", feed.items, "Total API calls:", apiCalls); // ['p1','p2','p3'], 2
})();
