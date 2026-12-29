import React, { useSyncExternalStore } from "react";

/**
 * Topic: Subscribing Safely to Browser / External Stores via useSyncExternalStore
 */
function subscribeOnline(callback) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

export function useOnlineStatus() {
  return useSyncExternalStore(
    subscribeOnline,
    () => navigator.onLine, // client snapshot (primitive -> stable!)
    () => true // SSR server snapshot (prevents hydration error!)
  );
}

export function NetworkBanner() {
  const isOnline = useOnlineStatus();
  return <div role="status">{isOnline ? "Online" : "Offline"}</div>;
}
