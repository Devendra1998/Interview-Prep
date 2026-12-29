/**
 * Topic: Key Remapping (`as`), Template Literal Types & DeepReadonly
 * Run: node 02-mapped-types-and-template-literals.ts
 */
type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};

type DeepReadonly<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

function createGetters<T extends Record<string, unknown>>(obj: T): Getters<T> {
  const out: Record<string, () => unknown> = {};
  for (const key of Object.keys(obj)) {
    const cap = key.charAt(0).toUpperCase() + key.slice(1);
    out[`get${cap}`] = () => obj[key];
  }
  return out as Getters<T>;
}

const config: DeepReadonly<{ api: { timeout: number }; name: string }> = {
  api: { timeout: 3000 },
  name: "app",
};
const getters = createGetters({ host: "localhost", port: 8080 });
console.log("Generated getter:", getters.getHost(), getters.getPort(), config.api.timeout);
