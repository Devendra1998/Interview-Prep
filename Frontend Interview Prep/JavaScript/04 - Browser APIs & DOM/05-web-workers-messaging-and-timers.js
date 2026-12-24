/**
 * Topic: MessageChannel, Transferable Zero-Copy & Origin Validation
 * Run: node 05-web-workers-messaging-and-timers.js
 */
"use strict";

// 1. Node v24 natively supports MessageChannel & Transferable ArrayBuffers!
const { port1, port2 } = new MessageChannel();

const bigBuffer = new ArrayBuffer(1024 * 64); // 64 KB
console.log("Before transfer byteLength:", bigBuffer.byteLength); // 65536

port2.onmessage = (event) => {
  console.log("Worker-side received byteLength:", event.data.byteLength); // 65536
  port1.close();
  port2.close();
};

// Zero-copy ownership transfer (2nd arg transfer list)
port1.postMessage(bigBuffer, [bigBuffer]);
console.log("After transfer sender byteLength (detached):", bigBuffer.byteLength); // 0

// 2. Origin-checked window.postMessage receiver pattern
function createSafeMessageReceiver(allowedOrigins, handler) {
  return (event) => {
    if (!allowedOrigins.has(event.origin)) {
      return { accepted: false, reason: `Blocked untrusted origin: ${event.origin}` };
    }
    handler(event.data);
    return { accepted: true };
  };
}

const allowed = new Set(["https://app.example.com"]);
const received = [];
const onMessage = createSafeMessageReceiver(allowed, (data) => received.push(data));

console.log(
  "Evil origin check:",
  onMessage({ origin: "https://evil.com", data: { token: "steal" } })
); // accepted: false
console.log(
  "Trusted origin check:",
  onMessage({ origin: "https://app.example.com", data: { theme: "dark" } })
); // accepted: true
console.log("Safe received payload:", received);
