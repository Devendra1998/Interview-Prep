import React from "react";

/**
 * Topic: Next.js 15 Async Params + Parallel Route Layout Props
 */
type PageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string }>;
};

export async function DynamicProductPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { tab = "details" } = await searchParams;

  return (
    <article>
      <h1>Product: {slug}</h1>
      <p>Active tab: {tab}</p>
    </article>
  );
}

export function ParallelDashboardShell({
  children,
  analytics,
  modal,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div>
      {children}
      <section>{analytics}</section>
      {modal}
    </div>
  );
}
