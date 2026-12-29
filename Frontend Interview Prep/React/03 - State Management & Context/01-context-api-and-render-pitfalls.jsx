import React, { createContext, useContext, useMemo, useState } from "react";

/**
 * Topic: Splitting State & Actions Contexts to Prevent Unnecessary Consumer Re-renders
 */
const CountStateCtx = createContext(0);
const CountActionsCtx = createContext(null);

export function CountProvider({ children }) {
  const [count, setCount] = useState(0);
  // Actions reference never changes -> button consumers won't re-render when `count` changes!
  const actions = useMemo(
    () => ({
      inc: () => setCount((c) => c + 1),
      reset: () => setCount(0),
    }),
    []
  );

  return (
    <CountActionsCtx.Provider value={actions}>
      <CountStateCtx.Provider value={count}>{children}</CountStateCtx.Provider>
    </CountActionsCtx.Provider>
  );
}

export const CountDisplay = React.memo(function CountDisplay() {
  const count = useContext(CountStateCtx);
  return <span>{count}</span>;
});

export const IncrementButton = React.memo(function IncrementButton() {
  const { inc } = useContext(CountActionsCtx);
  return (
    <button type="button" onClick={inc}>
      +1
    </button>
  );
});
