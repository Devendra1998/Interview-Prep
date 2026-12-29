import React from "react";

/**
 * Topic: JSX Purity, Props Immutability & Conditional Rendering Gotchas
 */
export function UserBadge({ count, items = [], onSelect }) {
  // Never mutate props directly; create a sorted copy instead of items.sort()
  const sortedItems = [...items].sort((a, b) => a.label.localeCompare(b.label));

  return (
    <section className="badge-card">
      {/* Trap fix: avoid `{count && ...}` which prints literal "0" when count === 0 */}
      {count > 0 ? <span className="pill">{count} unread</span> : null}

      <ul>
        {sortedItems.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => onSelect?.(item.id)}>
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
