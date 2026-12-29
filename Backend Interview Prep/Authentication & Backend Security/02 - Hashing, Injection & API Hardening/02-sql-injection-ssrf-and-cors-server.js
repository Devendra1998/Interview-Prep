/**
 * Topic: SSRF URL Allowlist Guard & Dynamic Sort-Column Allowlist (Anti-SQLi)
 * Run: node 02-sql-injection-ssrf-and-cors-server.js
 */
"use strict";

function isSafeExternalUrl(raw) {
  try {
    const u = new URL(raw);
    if (u.protocol !== "https:") return false;
    const host = u.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host.startsWith("127.") ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host === "169.254.169.254" // AWS/GCP metadata SSRF target!
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const ALLOWED_SORTS = new Set(["created_at", "price", "name"]);
function buildSafeOrderBy(col, dir = "DESC") {
  const safeCol = ALLOWED_SORTS.has(col) ? col : "created_at";
  const safeDir = dir.toUpperCase() === "ASC" ? "ASC" : "DESC";
  return `ORDER BY ${safeCol} ${safeDir}`;
}

console.log("SSRF metadata blocked?:", isSafeExternalUrl("https://169.254.169.254/latest")); // false
console.log("Valid HTTPS webhook?:", isSafeExternalUrl("https://hooks.example.com/ev")); // true
console.log("SQLi order rejected:", buildSafeOrderBy("name; DROP TABLE users--", "ASC"));
