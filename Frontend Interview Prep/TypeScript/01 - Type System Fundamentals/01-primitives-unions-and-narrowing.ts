/**
 * Topic: Type Guards, Narrowing, `as const` & `satisfies` (Node-runnable erasable TS)
 * Run: node 01-primitives-unions-and-narrowing.ts
 */
type ApiPayload = { kind: "text"; body: string } | { kind: "count"; value: number };

function isErrorWithMessage(err: unknown): err is { message: string } {
  return (
    typeof err === "object" &&
    err !== null &&
    "message" in err &&
    typeof (err as { message: unknown }).message === "string"
  );
}

function formatPayload(p: ApiPayload): string {
  if (p.kind === "text") return p.body.toUpperCase();
  return String(p.value * 2);
}

// `satisfies` validates shape WITHOUT erasing exact literal property types!
const routes = {
  home: "/",
  users: "/users",
} as const satisfies Record<string, `/${string}`>;

console.log("Narrowed text:", formatPayload({ kind: "text", body: "hello" }));
console.log("Narrowed count:", formatPayload({ kind: "count", value: 21 }));
console.log("Guard check:", isErrorWithMessage(new Error("Boom")));
console.log("Routes:", routes.users);
