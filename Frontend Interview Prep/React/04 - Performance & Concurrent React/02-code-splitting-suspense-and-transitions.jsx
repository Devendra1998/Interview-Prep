import React, { Suspense, lazy, useState, useTransition } from "react";

/**
 * Topic: Non-Blocking Input via useTransition & Lazy Suspense Boundary
 */
const HeavyAnalyticsPanel = lazy(() => Promise.resolve({ default: () => <div>Analytics Loaded</div> }));

export function ConcurrentFilterPanel({ items = [] }) {
  const [input, setInput] = useState("");
  const [filterText, setFilterText] = useState("");
  const [isPending, startTransition] = useTransition();

  const onChange = (e) => {
    const val = e.target.value;
    setInput(val); // Urgent update: input stays responsive!
    startTransition(() => {
      setFilterText(val); // Low-priority interruptible UI update!
    });
  };

  const filtered = items.filter((x) => x.includes(filterText));

  return (
    <section>
      <input value={input} onChange={onChange} aria-label="Search items" />
      {isPending ? <span> Updating list...</span> : null}
      <p>Matches: {filtered.length}</p>
      <Suspense fallback={<div>Loading chart...</div>}>
        <HeavyAnalyticsPanel />
      </Suspense>
    </section>
  );
}
