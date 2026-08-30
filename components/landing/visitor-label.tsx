"use client";

import { useEffect, useState } from "react";
import { formatVisitorOrdinal, getVisitorCount } from "@/lib/visitors";

export function VisitorLabel() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    getVisitorCount().then((value) => {
      if (!cancelled) setCount(value);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <p className="font-mono text-[11px] tracking-[0.08em] text-muted-foreground">
      {count == null ? (
        <>
          You&apos;re the <span className="system-footer-accent-text">visitor</span>.
        </>
      ) : (
        <>
          You&apos;re the{" "}
          <span className="system-footer-accent-text">{formatVisitorOrdinal(count)}</span> visitor.
        </>
      )}
    </p>
  );
}
