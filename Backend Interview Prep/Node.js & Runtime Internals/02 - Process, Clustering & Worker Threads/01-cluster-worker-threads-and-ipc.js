/**
 * Topic: Offloading CPU Work via `node:worker_threads`
 * Run: node 01-cluster-worker-threads-and-ipc.js
 */
"use strict";
const os = require("node:os");
const { Worker, isMainThread, parentPort, workerData } = require("node:worker_threads");

if (isMainThread) {
  console.log("Available CPU parallelism:", os.availableParallelism());
  const runFibWorker = (n) =>
    new Promise((resolve, reject) => {
      const w = new Worker(__filename, { workerData: n });
      w.once("message", resolve);
      w.once("error", reject);
    });

  runFibWorker(20).then((res) => console.log("Worker fib(20):", res)); // 6765
} else {
  const fib = (n) => (n <= 1 ? n : fib(n - 1) + fib(n - 2));
  parentPort.postMessage(fib(workerData));
}
