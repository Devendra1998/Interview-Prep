/**
 * Topic: Type-Safe getProp / indexBy with `extends` & `keyof`
 * Run: node 01-generic-functions-constraints-and-keyof.ts
 */
function getProp<T extends object, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

function indexBy<T extends Record<string, unknown>, K extends keyof T>(
  items: readonly T[],
  key: K
): Map<T[K], T> {
  const map = new Map<T[K], T>();
  for (const item of items) {
    map.set(item[key], item);
  }
  return map;
}

const users = [
  { id: "u1", name: "Asha", age: 25 },
  { id: "u2", name: "Dev", age: 28 },
];

console.log("getProp age:", getProp(users[0], "age")); // number 25
const byId = indexBy(users, "id");
console.log("indexBy u2:", byId.get("u2")?.name); // 'Dev'
