import React, { useEffect, useRef, useState } from "react";

/**
 * Topic: Lazy useState Initializer, useRef & Fixing Stale Closures in Timers
 */
export function Stopwatch() {
  // Lazy initializer avoids recomputing on every re-render
  const [ticks, setTicks] = useState(() => 0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!running) return undefined;
    timerRef.current = setInterval(() => {
      // Functional update prevents stale closure over `ticks`
      setTicks((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [running]);

  return (
    <div>
      <p>Elapsed: {ticks}s</p>
      <button type="button" onClick={() => setRunning((r) => !r)}>
        {running ? "Pause" : "Start"}
      </button>
    </div>
  );
}
