/**
 * Topic: OAuth2 PKCE S256 Challenge Verifier & Anti-IDOR ABAC Policy
 * Run: node 02-oauth2-pkce-and-rbac-abac.ts
 */
import crypto from "node:crypto";

function createPkcePair() {
  const verifier = crypto.randomBytes(32).toString("base64url");
  const challenge = crypto.createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}

function verifyPkce(verifier: string, storedChallenge: string): boolean {
  const computed = crypto.createHash("sha256").update(verifier).digest("base64url");
  const a = Buffer.from(computed);
  const b = Buffer.from(storedChallenge);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

function canEditDocument(
  user: { id: string; role: "admin" | "member" },
  doc: { ownerId: string }
): boolean {
  return user.role === "admin" || doc.ownerId === user.id;
}

const { verifier, challenge } = createPkcePair();
console.log("PKCE valid?:", verifyPkce(verifier, challenge)); // true
console.log("IDOR blocked?:", canEditDocument({ id: "u2", role: "member" }, { ownerId: "u1" })); // false
