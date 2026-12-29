/**
 * Topic: Deterministic Percentage Feature Flag Bucketing (1% -> 100% Rollout)
 * Run: node 02-ci-feature-flags-and-observability.js
 */
"use strict";
const crypto = require("node:crypto");

function isFeatureEnabled(userId, flagName, rolloutPct) {
  if (rolloutPct <= 0) return false;
  if (rolloutPct >= 100) return true;
  const digest = crypto.createHash("sha256").update(`${flagName}:${userId}`).digest();
  const bucket = digest.readUInt32BE(0) % 100;
  return bucket < rolloutPct;
}

const u1 = isFeatureEnabled("user-42", "new-checkout", 25);
const u1Repeat = isFeatureEnabled("user-42", "new-checkout", 25);
console.log("Deterministic flag bucket:", u1, "same on refresh?:", u1 === u1Repeat);
