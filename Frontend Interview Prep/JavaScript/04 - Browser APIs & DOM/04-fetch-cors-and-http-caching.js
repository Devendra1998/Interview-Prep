/**
 * Topic: Fetch Error Handling, CORS Preflight Rules & HTTP Caching
 * Run: node 04-fetch-cors-and-http-caching.js
 */
"use strict";

// 1. Safe fetchJson wrapper (uses Node's built-in Response / AbortController)
async function fetchJson(fetchImpl, url, { timeoutMs = 1000, ...init } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error("Request timeout")), timeoutMs);
  try {
    const res = await fetchImpl(url, { ...init, signal: controller.signal });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`);
    }
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

// 2. Determine whether a cross-origin request triggers a CORS Preflight (OPTIONS)
function needsCorsPreflight({ method = "GET", headers = {}, origin, targetOrigin }) {
  if (origin === targetOrigin) return false; // same-origin -> no CORS
  const upperMethod = method.toUpperCase();
  if (!["GET", "HEAD", "POST"].includes(upperMethod)) return true;

  const safelistedHeaders = new Set(["accept", "accept-language", "content-language"]);
  const simpleContentTypes = new Set([
    "application/x-www-form-urlencoded",
    "multipart/form-data",
    "text/plain",
  ]);

  for (const [k, v] of Object.entries(headers)) {
    const key = k.toLowerCase();
    if (key === "content-type") {
      const mime = String(v).split(";")[0].trim().toLowerCase();
      if (!simpleContentTypes.has(mime)) return true;
    } else if (!safelistedHeaders.has(key)) {
      return true; // e.g. Authorization or X-Custom-Header triggers OPTIONS preflight!
    }
  }
  return false;
}

// 3. ETag + Cache-Control validation helper
function evaluateCache(cached, nowSec, serverETag) {
  if (!cached || cached.cacheControl === "no-store") return { action: "FETCH_200" };
  const age = nowSec - cached.storedAtSec;
  if (cached.cacheControl !== "no-cache" && age < cached.maxAgeSec) {
    return { action: "CACHE_HIT_FRESH", data: cached.data };
  }
  // Revalidate via If-None-Match
  if (cached.etag === serverETag) {
    return { action: "REVALIDATED_304", data: cached.data };
  }
  return { action: "FETCH_200" };
}

// --- Tests ---
(async () => {
  // 404 Response still resolves fetch(), so wrapper must check res.ok!
  const mock404Fetch = async () => new Response(JSON.stringify({ err: "Missing" }), { status: 404, statusText: "Not Found" });
  try {
    await fetchJson(mock404Fetch, "/api/missing");
  } catch (err) {
    console.log("fetchJson 404 handled:", err.message); // HTTP 404 Not Found
  }

  // CORS Preflight checks
  console.log(
    "Simple GET:",
    needsCorsPreflight({ method: "GET", origin: "https://a.com", targetOrigin: "https://b.com" })
  ); // false
  console.log(
    "POST application/json:",
    needsCorsPreflight({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      origin: "https://a.com",
      targetOrigin: "https://b.com",
    })
  ); // true
  console.log(
    "GET with Authorization:",
    needsCorsPreflight({
      method: "GET",
      headers: { Authorization: "Bearer xyz" },
      origin: "https://a.com",
      targetOrigin: "https://b.com",
    })
  ); // true

  // Cache evaluation
  const entry = { cacheControl: "no-cache", maxAgeSec: 60, storedAtSec: 100, etag: '"v1"', data: { ok: 1 } };
  console.log("no-cache matching ETag:", evaluateCache(entry, 110, '"v1"').action); // REVALIDATED_304
})();
