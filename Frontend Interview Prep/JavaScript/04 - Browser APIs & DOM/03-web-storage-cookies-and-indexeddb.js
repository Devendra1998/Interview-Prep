/**
 * Topic: Web Storage TTL Wrapper & Cookie Serialization (Node-runnable model)
 * Run: node 03-web-storage-cookies-and-indexeddb.js
 */
"use strict";

class SafeStorageWithTTL {
  constructor(backingMap = new Map(), { maxBytes = 1024 } = {}) {
    this.store = backingMap;
    this.maxBytes = maxBytes;
    this.listeners = [];
  }

  onOtherTabStorage(fn) {
    this.listeners.push(fn);
  }

  _usedBytes() {
    let total = 0;
    for (const [k, v] of this.store) total += k.length + v.length;
    return total;
  }

  set(key, value, ttlMs = null) {
    const payload = JSON.stringify({
      value,
      expiresAt: ttlMs == null ? null : Date.now() + ttlMs,
    });
    const oldValue = this.store.get(key) ?? null;
    const delta = payload.length - (oldValue ? oldValue.length : -key.length);
    if (this._usedBytes() + delta > this.maxBytes) {
      const err = new Error("Storage quota exceeded");
      err.name = "QuotaExceededError";
      throw err;
    }
    this.store.set(key, payload);
    // Notify OTHER tabs only if value actually changed
    if (oldValue !== payload) {
      for (const fn of this.listeners) fn({ key, oldValue, newValue: payload });
    }
  }

  get(key) {
    const raw = this.store.get(key);
    if (!raw) return null;
    try {
      const { value, expiresAt } = JSON.parse(raw);
      if (expiresAt !== null && Date.now() > expiresAt) {
        this.store.delete(key);
        return null;
      }
      return value;
    } catch {
      return null; // corrupted JSON safety
    }
  }
}

function serializeCookie(name, val, opts = {}) {
  const parts = [`${encodeURIComponent(name)}=${encodeURIComponent(val)}`];
  if (opts.maxAge != null) parts.push(`Max-Age=${opts.maxAge}`);
  if (opts.path) parts.push(`Path=${opts.path}`);
  if (opts.httpOnly) parts.push("HttpOnly");
  if (opts.secure) parts.push("Secure");
  if (opts.sameSite) parts.push(`SameSite=${opts.sameSite}`);
  return parts.join("; ");
}

function parseCookies(cookieHeader = "") {
  const out = {};
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = decodeURIComponent(part.slice(0, idx).trim());
    const v = decodeURIComponent(part.slice(idx + 1).trim());
    out[k] = v;
  }
  return out;
}

// --- Tests ---
const storage = new SafeStorageWithTTL(new Map(), { maxBytes: 120 });
const otherTabEvents = [];
storage.onOtherTabStorage((ev) => otherTabEvents.push(ev.key));

storage.set("theme", "dark");
console.log("Get theme:", storage.get("theme")); // 'dark'
storage.set("otp", "1234", -10); // already expired
console.log("Expired otp:", storage.get("otp")); // null
console.log("Cross-tab storage keys notified:", otherTabEvents); // ['theme', 'otp']

try {
  storage.set("huge", "x".repeat(200));
} catch (err) {
  console.log("Caught quota error:", err.name); // 'QuotaExceededError'
}

const header = serializeCookie("sid", "abc=123", {
  httpOnly: true,
  secure: true,
  sameSite: "Lax",
  path: "/",
  maxAge: 3600,
});
console.log("Set-Cookie:", header);
console.log("Parsed cookies:", parseCookies("theme=light; sid=abc%3D123"));
