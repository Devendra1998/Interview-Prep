import React, { useEffect, useState } from "react";

/**
 * Topic: Hydration-Safe Client Time Display (Two-Pass Mount Guard)
 */
export function ClientOnlyLocalTime({ isoTimestamp }: { isoTimestamp: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Server & first client pass render identical UTC string -> zero hydration mismatch!
  return (
    <time dateTime={isoTimestamp} suppressHydrationWarning>
      {mounted ? new Date(isoTimestamp).toLocaleTimeString() : isoTimestamp}
    </time>
  );
}
