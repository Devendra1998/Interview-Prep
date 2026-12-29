/**
 * Topic: HMAC-SHA256 Webhook Signature Verification (Constant-Time Comparison)
 * Run: node 02-websockets-sse-and-webhooks.ts
 */
import crypto from "node:crypto";

function signWebhook(secret: string, rawBody: string): string {
  return crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
}

function verifyWebhook(secret: string, rawBody: string, headerSigHex: string): boolean {
  const expected = Buffer.from(signWebhook(secret, rawBody), "hex");
  const actual = Buffer.from(headerSigHex, "hex");
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

const secret = "whsec_demo";
const rawPayload = '{"event":"invoice.paid","id":"evt_1"}';
const sig = signWebhook(secret, rawPayload);

console.log("Valid signature?:", verifyWebhook(secret, rawPayload, sig)); // true
console.log("Tampered payload?:", verifyWebhook(secret, '{"event":"tampered"}', sig)); // false
