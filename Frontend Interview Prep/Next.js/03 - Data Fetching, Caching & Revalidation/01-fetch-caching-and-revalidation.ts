/**
 * Topic: Next.js Data Cache Config Types & Request Memoization Model
 */
export interface NextFetchInit {
  cache?: "force-cache" | "no-store";
  next?: { revalidate?: number | false; tags?: string[] };
}

// Per-request memoization helper (mirrors React.cache for DB queries within one RSC render)
export function createRequestMemo<Arg extends string | number, Res>(
  loader: (arg: Arg) => Promise<Res>
): (arg: Arg) => Promise<Res> {
  const inflight = new Map<Arg, Promise<Res>>();
  return (arg: Arg) => {
    if (!inflight.has(arg)) {
      inflight.set(arg, loader(arg));
    }
    return inflight.get(arg)!;
  };
}

export const STATIC_PRODUCT_FETCH_OPTS: NextFetchInit = {
  cache: "force-cache", // explicit opt-in required in Next.js 15+
  next: { revalidate: 300, tags: ["products"] },
};
