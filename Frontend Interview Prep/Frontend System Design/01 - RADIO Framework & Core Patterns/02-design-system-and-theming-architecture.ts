/**
 * Topic: Semantic Design Token Resolver + Theme CSS Variable Compiler
 * Run: node 02-design-system-and-theming-architecture.ts
 */
type ThemeMode = "light" | "dark";

const PRIMITIVES = {
  white: "#ffffff",
  slate950: "#0f172a",
  slate100: "#f1f5f9",
  blue600: "#2563eb",
  blue400: "#60a5fa",
} as const;

const SEMANTIC_TOKENS: Record<ThemeMode, Record<string, string>> = {
  light: { "--bg-surface": PRIMITIVES.white, "--text-primary": PRIMITIVES.slate950, "--accent": PRIMITIVES.blue600 },
  dark: { "--bg-surface": PRIMITIVES.slate950, "--text-primary": PRIMITIVES.slate100, "--accent": PRIMITIVES.blue400 },
};

function toCssVariables(theme: ThemeMode): string {
  return Object.entries(SEMANTIC_TOKENS[theme])
    .map(([k, v]) => `${k}: ${v};`)
    .join(" ");
}

console.log("Dark CSS vars:", toCssVariables("dark"));
