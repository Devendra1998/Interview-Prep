/**
 * Topic: `infer` (ReturnType / Awaited) & Distributive vs Non-Distributive Unions
 * Run: node 01-conditional-distributive-and-infer.ts
 */
type MyReturnType<T> = T extends (...args: never[]) => infer R ? R : never;
type MyAwaited<T> = T extends PromiseLike<infer U> ? MyAwaited<U> : T;

// Naked T distributes over unions; [T] tuple check prevents distribution!
type DistributeArray<T> = T extends unknown ? T[] : never; // string[] | number[]
type NonDistributeArray<T> = [T] extends [unknown] ? T[] : never; // (string | number)[]

function buildPair(a: string, b: number): [string, number] {
  return [a, b];
}

type PairOut = MyReturnType<typeof buildPair>;
type ResolvedVal = MyAwaited<Promise<Promise<number>>>;

const out: PairOut = ["score", 99];
const val: ResolvedVal = 42;
const mixed: NonDistributeArray<string | number> = ["a", 1];
const split: DistributeArray<string | number> = ["only", "strings"];
console.log("infer + tuple check:", out, val, mixed, split);
