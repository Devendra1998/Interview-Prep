import React, { createContext, useState } from "react";

/**
 * Topic: Wrapping Server Components Inside a Client Context Provider via `children`
 */
const ThemeCtx = createContext<{ dark: boolean; toggle: () => void }>({
  dark: false,
  toggle: () => {},
});

// In Next.js App Router, this file has `"use client"`
export function ThemeClientProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  return (
    <ThemeCtx.Provider value={{ dark, toggle: () => setDark((d) => !d) }}>
      <div data-theme={dark ? "dark" : "light"}>{children}</div>
    </ThemeCtx.Provider>
  );
}

// RootLayout (Server Component) composes ServerContent inside ThemeClientProvider cleanly
export function RootCompositionExample({ serverContent }: { serverContent: React.ReactNode }) {
  return <ThemeClientProvider>{serverContent}</ThemeClientProvider>;
}
