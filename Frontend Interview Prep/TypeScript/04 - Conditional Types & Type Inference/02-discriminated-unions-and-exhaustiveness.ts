/**
 * Topic: Async State Discriminated Union + Exhaustive `never` Helper
 * Run: node 02-discriminated-unions-and-exhaustiveness.ts
 */
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function assertNever(val: never): never {
  throw new Error(`Unexpected state: ${JSON.stringify(val)}`);
}

function renderStatus(state: AsyncState<string[]>): string {
  switch (state.status) {
    case "idle":
      return "Ready";
    case "loading":
      return "Loading...";
    case "success":
      return `Loaded ${state.data.length} items`;
    case "error":
      return `Failed: ${state.message}`;
    default:
      return assertNever(state);
  }
}

console.log(renderStatus({ status: "idle" }));
console.log(renderStatus({ status: "success", data: ["TS", "React"] }));
console.log(renderStatus({ status: "error", message: "Timeout" }));
