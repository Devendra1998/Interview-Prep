/**
 * Topic: Custom Polyfills for Pick, Omit, Partial, DeepReadonly + Runtime Usage
 * Run: node 01-builtin-utility-types-and-pick-omit.ts
 */
type MyPick<T, K extends keyof T> = { [P in K]: T[P] };
type MyOmit<T, K extends keyof T> = MyPick<T, Exclude<keyof T, K>>;
type MyPartial<T> = { [K in keyof T]?: T[K] };

interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
}

type PublicUser = MyOmit<User, "passwordHash">;
type UserPatch = MyPartial<MyPick<User, "name" | "email">>;

function toPublicUser(user: User): PublicUser {
  const { passwordHash: _ignored, ...safe } = user;
  return safe;
}

const patch: UserPatch = { name: "Devendra" };
console.log(
  "Public user:",
  toPublicUser({ id: "1", name: "Dev", email: "d@example.com", passwordHash: "secret" }),
  "Patch:",
  patch
);
