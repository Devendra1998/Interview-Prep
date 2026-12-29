import React, { useEffect, useState } from "react";

/**
 * Topic: Debounced Search + Page Reset + Abort-Safe Fetch in React
 */
export function PaginatedSearch({ fetchUsers }) {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ items: [], totalPages: 1 });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1); // critical: reset to page 1 when search query changes!
    }, 300);
    return () => clearTimeout(id);
  }, [query]);

  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;
    setLoading(true);
    fetchUsers({ q: debouncedQuery, page }, { signal: controller.signal })
      .then((data) => {
        if (!ignore) setResult(data);
      })
      .catch((err) => {
        if (err.name !== "AbortError") throw err;
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [debouncedQuery, page, fetchUsers]);

  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." />
      {loading ? <p>Loading...</p> : <ul>{result.items.map((u) => <li key={u.id}>{u.name}</li>)}</ul>}
      <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>Prev</button>
      <span> Page {page} / {result.totalPages} </span>
      <button type="button" disabled={page >= result.totalPages} onClick={() => setPage((p) => p + 1)}>Next</button>
    </div>
  );
}
