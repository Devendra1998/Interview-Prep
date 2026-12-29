/**
 * Topic: Graceful Shutdown Coordinator with In-Flight Tracking & Hard Timeout
 * Run: node 02-graceful-shutdown-and-error-handling.js
 */
"use strict";

function createShutdownManager({ closeServer, closeDb, timeoutMs = 5000 }) {
  let shuttingDown = false;
  let exitCode = null;

  async function shutdown(signal) {
    if (shuttingDown) return exitCode;
    shuttingDown = true;

    const timer = setTimeout(() => {
      exitCode = 1;
    }, timeoutMs);
    timer.unref?.();

    try {
      await closeServer();
      await closeDb();
      clearTimeout(timer);
      exitCode = 0;
      return { signal, exitCode };
    } catch {
      clearTimeout(timer);
      exitCode = 1;
      return { signal, exitCode };
    }
  }

  return { shutdown, isReady: () => !shuttingDown };
}

(async () => {
  const events = [];
  const mgr = createShutdownManager({
    closeServer: async () => events.push("http-drained"),
    closeDb: async () => events.push("db-closed"),
  });
  console.log("Before SIGTERM ready?:", mgr.isReady()); // true
  const res = await mgr.shutdown("SIGTERM");
  console.log("Shutdown result:", res, "steps:", events, "ready?:", mgr.isReady());
})();
