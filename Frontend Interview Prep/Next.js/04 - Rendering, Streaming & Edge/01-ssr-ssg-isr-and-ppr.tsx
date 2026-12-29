import React, { Suspense } from "react";

/**
 * Topic: Streaming SSR Shell + Granular Suspense Hole for Slow Personalized Data
 */
async function SlowRecommendations() {
  return <ul><li>Recommended Item</li></ul>;
}

export function ProductPageWithStreaming({ title }: { title: string }) {
  return (
    <main>
      {/* Static / fast shell flushes immediately for fast FCP/LCP */}
      <h1>{title}</h1>

      {/* Dynamic personalized hole streams later without blocking shell */}
      <Suspense fallback={<p>Loading recommendations...</p>}>
        <SlowRecommendations />
      </Suspense>
    </main>
  );
}
