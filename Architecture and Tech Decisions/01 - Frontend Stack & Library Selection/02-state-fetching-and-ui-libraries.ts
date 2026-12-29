/**
 * Topic: State Management & Styling Library Decision Helper
 * Run: node 02-state-fetching-and-ui-libraries.ts
 */
type StateCategory = "url" | "server-cache" | "simple-ui" | "complex-workflow";

const STATE_RECOMMENDATION: Record<StateCategory, { tool: string; why: string }> = {
  url: {
    tool: "URL searchParams / Router",
    why: "Shareable links, Back/Forward browser history, survives reload.",
  },
  "server-cache": {
    tool: "TanStack Query / SWR",
    why: "Built-in deduping, stale-while-revalidate, retries, and optimistic updates.",
  },
  "simple-ui": {
    tool: "Zustand / Split React Context",
    why: "Minimal boilerplate, selector-based fine-grained re-renders.",
  },
  "complex-workflow": {
    tool: "Redux Toolkit (RTK)",
    why: "Predictable reducer transitions, middleware, and time-travel debugging.",
  },
};

console.log("API list caching:", STATE_RECOMMENDATION["server-cache"]);
console.log("Table filters/page:", STATE_RECOMMENDATION.url);
