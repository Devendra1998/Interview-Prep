import React from "react";

/**
 * Topic: Dynamic Metadata Generation & LCP Hero Image Props Pattern
 */
export async function generateArticleMetadata(slug: string) {
  return {
    title: `${slug} | Tech Blog`,
    description: `Read deep dive on ${slug}`,
    openGraph: { title: slug, type: "article" as const },
  };
}

export function HeroBannerPropsExample() {
  // Mirrors <Image src="/hero.webp" alt="Hero" width={1200} height={630} priority sizes="100vw" />
  return (
    <figure style={{ aspectRatio: "1200 / 630", width: "100%" }}>
      <img
        src="/hero.webp"
        alt="Hero banner"
        width={1200}
        height={630}
        fetchPriority="high"
      />
    </figure>
  );
}
