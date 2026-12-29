/**
 * Topic: Mini SPA History Router (Param Extraction) & Hydration Check Helper
 * Run: node 04-routing-spa-ssr-and-microfrontends.js
 */
"use strict";

class MiniSPARouter {
  constructor(routes) {
    this.routes = routes.map(({ pattern, render }) => ({
      pattern,
      render,
      parts: pattern.split("/").filter(Boolean),
    }));
    this.history = ["/"];
    this.idx = 0;
  }

  _match(path) {
    const [pathname, queryStr = ""] = path.split("?");
    const segs = pathname.split("/").filter(Boolean);
    for (const r of this.routes) {
      if (r.parts.length !== segs.length) continue;
      const params = {};
      const ok = r.parts.every((part, i) => {
        if (part.startsWith(":")) {
          params[part.slice(1)] = decodeURIComponent(segs[i]);
          return true;
        }
        return part === segs[i];
      });
      if (ok) {
        const query = Object.fromEntries(new URLSearchParams(queryStr));
        return r.render({ params, query });
      }
    }
    return "404 Not Found";
  }

  push(path) {
    // pushState does NOT auto-fire popstate, so router dispatches manually!
    this.history = [...this.history.slice(0, this.idx + 1), path];
    this.idx++;
    return this._match(path);
  }

  back() {
    if (this.idx > 0) this.idx--;
    return this._match(this.history[this.idx]);
  }
}

// --- Tests ---
const router = new MiniSPARouter([
  { pattern: "/", render: () => "HomePage" },
  { pattern: "/users/:id", render: ({ params, query }) => `User#${params.id}?tab=${query.tab}` },
]);

console.log("Push /users/42:", router.push("/users/42?tab=posts")); // User#42?tab=posts
console.log("Back (popstate):", router.back()); // HomePage
