"use client";

import { useRef, type PointerEvent } from "react";
import { LiveClock } from "./live-clock";
import { VisitorLabel } from "./visitor-label";

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const el = footerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--footer-mx", `${(x / rect.width) * 100}%`);
    el.style.setProperty("--footer-my", `${(y / rect.height) * 100}%`);

    const edgeX = rect.width - 8;
    const dist = Math.abs(x - edgeX);
    const proximity = Math.max(0, 1 - dist / 140);
    el.style.setProperty("--footer-edge", proximity.toFixed(3));
  };

  const onLeave = () => {
    const el = footerRef.current;
    if (!el) return;
    el.style.setProperty("--footer-edge", "0");
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="system-footer relative overflow-hidden"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="system-footer-atmosphere pointer-events-none absolute inset-0" aria-hidden />
      <div className="hero-grain pointer-events-none absolute inset-0" aria-hidden />
      <div className="system-footer-cursor pointer-events-none absolute inset-0" aria-hidden />
      <div className="system-footer-edge" aria-hidden />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-10 lg:py-14">
        <div className="space-y-2">
          <LiveClock />
          <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted-foreground">
            India · Remote
          </p>
          <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted-foreground inline-flex items-center gap-2.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-40" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500" />
            </span>
            Open to New Projects
          </p>
        </div>

        <div className="system-footer-divider my-8 lg:my-10" />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-muted-foreground">
            © {year} Ipsita Mondal.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-10">
            <VisitorLabel />
            <span className="system-footer-agent font-mono text-[10px] tracking-[0.16em] uppercase text-muted-foreground/70">
              Agent View
              <span className="system-footer-agent-arrow" aria-hidden>
                →
              </span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
