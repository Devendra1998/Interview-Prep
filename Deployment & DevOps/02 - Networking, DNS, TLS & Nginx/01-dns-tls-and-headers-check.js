/**
 * Topic: Production Security Header Audit & Proxy Trust Check
 * Run: node 01-dns-tls-and-headers-check.js
 */
"use strict";

const REQUIRED_PROD_HEADERS = [
  "strict-transport-security",
  "x-content-type-options",
  "content-security-policy",
  "referrer-policy",
];

function auditResponseHeaders(headersObj) {
  const normalized = Object.fromEntries(
    Object.entries(headersObj).map(([k, v]) => [k.toLowerCase(), v])
  );
  const missing = REQUIRED_PROD_HEADERS.filter((h) => !normalized[h]);
  return { ok: missing.length === 0, missing };
}

console.log(
  "Audit partial headers:",
  auditResponseHeaders({ "Strict-Transport-Security": "max-age=31536000" })
);
console.log(
  "Audit full headers:",
  auditResponseHeaders({
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "default-src 'self'",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  })
);
