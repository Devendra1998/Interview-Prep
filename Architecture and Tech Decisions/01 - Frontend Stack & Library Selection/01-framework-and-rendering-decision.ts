/**
 * Topic: Frontend Framework & Rendering Strategy Recommender
 * Run: node 01-framework-and-rendering-decision.ts
 */
interface FrontendRequirements {
  needsPublicSeo: boolean;
  highlyInteractiveApp: boolean;
  mostlyStaticContent: boolean;
}

function chooseFrontendStack(req: FrontendRequirements): {
  framework: string;
  rendering: string;
  reason: string;
} {
  if (req.mostlyStaticContent && !req.highlyInteractiveApp) {
    return {
      framework: "Astro (or Next.js Static Export)",
      rendering: "SSG + Islands Architecture",
      reason: "Minimal client JS maximizes LCP and Core Web Vitals for content sites.",
    };
  }
  if (req.needsPublicSeo) {
    return {
      framework: "Next.js App Router",
      rendering: "RSC + Streaming SSR / ISR",
      reason: "Dynamic SEO, fast FCP/LCP, and zero-bundle Server Components.",
    };
  }
  return {
    framework: "React + Vite SPA",
    rendering: "CSR + Code Splitting",
    reason: "Auth-gated dashboard needs no SEO; static CDN hosting avoids SSR server complexity.",
  };
}

console.log("SaaS Admin:", chooseFrontendStack({ needsPublicSeo: false, highlyInteractiveApp: true, mostlyStaticContent: false }));
console.log("Marketplace:", chooseFrontendStack({ needsPublicSeo: true, highlyInteractiveApp: true, mostlyStaticContent: false }));
console.log("Docs Blog:", chooseFrontendStack({ needsPublicSeo: true, highlyInteractiveApp: false, mostlyStaticContent: true }));
