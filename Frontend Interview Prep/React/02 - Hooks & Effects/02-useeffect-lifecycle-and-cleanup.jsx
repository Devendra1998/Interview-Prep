import React, { useEffect, useState } from "react";

/**
 * Topic: StrictMode-Safe useEffect Data Fetching with AbortController
 */
export function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    let ignore = false;

    async function load() {
      setError(null);
      try {
        const res = await fetch(`/api/users/${userId}`, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (!ignore) setUser(data);
      } catch (err) {
        if (err.name !== "AbortError" && !ignore) setError(err.message);
      }
    }

    load();
    return () => {
      ignore = true;
      controller.abort();
    };
  }, [userId]);

  if (error) return <p role="alert">{error}</p>;
  return <pre>{user ? user.name : "Loading..."}</pre>;
}
