/**
 * Topic: HTML Escaping, Safe URL Protocol Check & Prototype-Pollution-Safe Merge
 * Run: node 01-xss-csrf-csp-and-browser-security.js
 */
"use strict";

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]
  );
}

function sanitizeUrl(raw) {
  try {
    const parsed = new URL(raw, "https://example.com");
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? raw : "about:blank";
  } catch {
    return "about:blank";
  }
}

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function safeMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (FORBIDDEN_KEYS.has(key)) continue; // block prototype pollution!
    const val = source[key];
    if (val && typeof val === "object" && !Array.isArray(val)) {
      if (!Object.hasOwn(target, key) || typeof target[key] !== "object") {
        target[key] = {};
      }
      safeMerge(target[key], val);
    } else {
      target[key] = val;
    }
  }
  return target;
}

// --- Tests ---
console.log("Escaped XSS:", escapeHtml('<img src=x onerror="alert(1)">'));
console.log("Blocked javascript: URL:", sanitizeUrl("javascript:alert(1)")); // 'about:blank'
console.log("Allowed https: URL:", sanitizeUrl("https://docs.example.com/a"));

const payload = JSON.parse('{"__proto__":{"isAdmin":true},"theme":"dark"}');
const config = safeMerge({}, payload);
console.log("Safe config:", config, "Object.prototype.isAdmin:", {}.isAdmin); // { theme: 'dark' } undefined
