/**
 * Topic: interface vs type, unknown safe parsing & never exhaustiveness
 * Run: node 02-interfaces-types-unknown-and-never.ts
 */
interface UserBase {
  id: string;
}
interface AdminUser extends UserBase {
  role: "admin";
}
type RoleResult = AdminUser | { id: string; role: "guest" };

function parseUnknownInput(raw: unknown): string {
  if (typeof raw === "string") return raw.trim();
  if (typeof raw === "number" && !Number.isNaN(raw)) return raw.toFixed(2);
  return "unsupported";
}

function fail(msg: string): never {
  throw new Error(msg);
}

function describeRole(user: RoleResult): string {
  if (user.role === "admin") return `Admin#${user.id}`;
  if (user.role === "guest") return `Guest#${user.id}`;
  return fail(`Unhandled role`); // `never` enforces exhaustive handling!
}

console.log("unknown string:", parseUnknownInput("  hi  "));
console.log("unknown num:", parseUnknownInput(3.14159));
console.log("Role:", describeRole({ id: "1", role: "admin" }));
