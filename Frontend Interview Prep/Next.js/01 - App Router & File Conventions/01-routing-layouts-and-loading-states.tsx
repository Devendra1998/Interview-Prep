import React from "react";

/**
 * Topic: App Router Nested Layout vs Resetting Template & Error Boundary Pattern
 */
export function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Persists across /dashboard/overview -> /dashboard/billing without remounting!
  return (
    <div className="dashboard-shell">
      <aside aria-label="Sidebar">Persistent Nav</aside>
      <main>{children}</main>
    </div>
  );
}

export function RouteErrorFallback({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section role="alert">
      <h2>Route failed to render: {error.message}</h2>
      <button type="button" onClick={() => reset()}>
        Try again
      </button>
    </section>
  );
}
