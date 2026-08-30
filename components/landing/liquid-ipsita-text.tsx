"use client";

import { useEffect, useRef } from "react";

interface LiquidIpsitaTextProps {
  className?: string;
}

/**
 * Chrome/liquid IPSITA as real HTML text — no image, no black box.
 * Specular highlight + soft distortion via CSS vars / rAF (no React state on move).
 */
export function LiquidIpsitaText({ className = "" }: LiquidIpsitaTextProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const shineRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const text = textRef.current;
    const shine = shineRef.current;
    if (!wrap || !text) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    let raf = 0;
    let tx = 0.5;
    let ty = 0.5;
    let cx = 0.5;
    let cy = 0.5;
    let tHover = 0;
    let cHover = 0;

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      cHover += (tHover - cHover) * 0.1;

      const dx = (cx - 0.5) * 6;
      const dy = (cy - 0.5) * 3;
      const skew = (cx - 0.5) * 0.6;

      text.style.transform = `translate3d(${dx}px, ${dy}px, 0) skewX(${skew}deg)`;
      text.style.setProperty("--shine-x", `${cx * 100}%`);
      text.style.setProperty("--shine-y", `${cy * 100}%`);
      text.style.setProperty("--shine-o", String(0.35 + cHover * 0.45));

      if (shine) {
        shine.style.opacity = String(0.15 + cHover * 0.55);
        shine.style.transform = `translate3d(${(cx - 0.5) * 55}%, ${(cy - 0.5) * 20}%, 0)`;
      }

      if (
        Math.abs(tx - cx) > 0.001 ||
        Math.abs(ty - cy) > 0.001 ||
        Math.abs(tHover - cHover) > 0.001
      ) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      tHover = 1;
      schedule();
    };

    const onLeave = () => {
      tHover = 0;
      tx = 0.5;
      ty = 0.45;
      schedule();
    };

    // Track across whole hero for continuous reflection
    const hero = wrap.closest(".hero-section") ?? wrap;
    hero.addEventListener("pointermove", onMove as EventListener, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove as EventListener);
      hero.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`hero-ipsita-wrap pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <h1 className="sr-only">Ipsita Mondal</h1>

      <div className="hero-ipsita-stage relative flex items-end justify-center">
        <span ref={shineRef} className="hero-ipsita-shine" />
        <p ref={textRef} className="hero-ipsita-chrome will-change-transform">
          IPSITA
        </p>
      </div>
    </div>
  );
}
