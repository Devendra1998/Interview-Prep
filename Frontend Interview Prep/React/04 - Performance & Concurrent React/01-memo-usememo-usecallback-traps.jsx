import React, { useCallback, useMemo, useState } from "react";

/**
 * Topic: Referential Stability for React.memo Children & Expensive Filtering
 */
const HeavyRow = React.memo(function HeavyRow({ item, onSelect }) {
  return (
    <li>
      <button type="button" onClick={() => onSelect(item.id)}>
        {item.name}
      </button>
    </li>
  );
});

export function FilterableList({ rows }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const visibleRows = useMemo(
    () => rows.filter((r) => r.name.toLowerCase().includes(query.toLowerCase())),
    [rows, query]
  );

  // Without useCallback, selecting a row or typing creates a new function breaking React.memo!
  const handleSelect = useCallback((id) => {
    setSelectedId(id);
  }, []);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Filter..." />
      <p>Selected: {selectedId ?? "none"}</p>
      <ul>
        {visibleRows.map((row) => (
          <HeavyRow key={row.id} item={row} onSelect={handleSelect} />
        ))}
      </ul>
    </div>
  );
}
