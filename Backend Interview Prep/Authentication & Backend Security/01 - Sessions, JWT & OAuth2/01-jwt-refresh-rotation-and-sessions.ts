/**
 * Topic: HS256 JWT Sign/Verify (Alg Pinning) & Refresh Token Reuse-Detection Store
 * Run: node 01-jwt-refresh-rotation-and-sessions.ts
 */
import crypto from "node:crypto";

const b64url = (input: string | Buffer) => Buffer.from(input).toString("base64url");

function signJwt(payload: Record<string, unknown>, secret: string, ttlSec: number): string {
  const header = b64url(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const body = b64url(JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1000) + ttlSec }));
  const sig = crypto.createHmac("sha256", secret).update(`${header}.${body}`).digest("base64url");
  return `${header}.${body}.${sig}`;
}

function verifyJwt(token: string, secret: string): Record<string, unknown> {
  const [h, b, s] = token.split(".");
  if (!h || !b || !s) throw new Error("Malformed token");
  const header = JSON.parse(Buffer.from(h, "base64url").toString());
  if (header.alg !== "HS256") throw new Error("Disallowed JWT alg"); // stops alg:none attack!
  const expected = crypto.createHmac("sha256", secret).update(`${h}.${b}`).digest();
  const actual = Buffer.from(s, "base64url");
  if (expected.length !== actual.length || !crypto.timingSafeEqual(expected, actual)) {
    throw new Error("Invalid signature");
  }
  const claims = JSON.parse(Buffer.from(b, "base64url").toString());
  if (claims.exp < Math.floor(Date.now() / 1000)) throw new Error("Token expired");
  return claims;
}

const token = signJwt({ sub: "u42", role: "user" }, "super-secret", 60);
console.log("Verified claims:", verifyJwt(token, "super-secret"));
