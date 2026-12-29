/**
 * Topic: Normalized Client Entity Store + Optimistic Like Rollback Model
 * Run: node 01-radio-framework-and-data-modeling.ts
 */
interface PostEntity {
  id: string;
  authorId: string;
  likes: number;
  likedByMe: boolean;
}

class NormalizedFeedStore {
  postsById: Map<string, PostEntity>;
  feedOrder: string[];

  constructor() {
    this.postsById = new Map();
    this.feedOrder = [];
  }

  ingestPage(posts: PostEntity[]) {
    for (const p of posts) {
      this.postsById.set(p.id, p);
      if (!this.feedOrder.includes(p.id)) this.feedOrder.push(p.id);
    }
  }

  async toggleLikeOptimistic(postId: string, apiCall: () => Promise<void>) {
    const prev = this.postsById.get(postId);
    if (!prev) return;
    // Optimistic immediate UI update
    const next: PostEntity = {
      ...prev,
      likedByMe: !prev.likedByMe,
      likes: prev.likes + (prev.likedByMe ? -1 : 1),
    };
    this.postsById.set(postId, next);
    try {
      await apiCall();
    } catch {
      this.postsById.set(postId, prev); // clean rollback on failure!
    }
  }
}

(async () => {
  const store = new NormalizedFeedStore();
  store.ingestPage([{ id: "p1", authorId: "u1", likes: 10, likedByMe: false }]);
  await store.toggleLikeOptimistic("p1", async () => {
    throw new Error("Network 503");
  });
  console.log("Likes after failed optimistic toggle (rolled back):", store.postsById.get("p1")?.likes); // 10
})();
