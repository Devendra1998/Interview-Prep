import React, { useEffect, useReducer, useState } from "react";

/**
 * Topic: Reusable Custom Hook (useDebouncedValue) & Finite-State useReducer
 */
export function useDebouncedValue(value, delayMs = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);
  return debounced;
}

const initialState = { status: "idle", data: null, error: null };

function fetchReducer(state, action) {
  switch (action.type) {
    case "START":
      return { status: "loading", data: null, error: null };
    case "SUCCESS":
      return { status: "success", data: action.payload, error: null };
    case "ERROR":
      return { status: "error", data: null, error: action.error };
    default:
      return state;
  }
}

export function SearchStatusBanner({ query }) {
  const debounced = useDebouncedValue(query, 250);
  const [state, dispatch] = useReducer(fetchReducer, initialState);

  useEffect(() => {
    if (!debounced) return;
    dispatch({ type: "START" });
    const t = setTimeout(() => dispatch({ type: "SUCCESS", payload: `Results for ${debounced}` }), 50);
    return () => clearTimeout(t);
  }, [debounced]);

  return <div>{state.status}: {state.data ?? "-"}</div>;
}
