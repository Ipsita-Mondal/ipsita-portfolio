"use client";

import { useEffect, useRef } from "react";

/**
 * Purple liquid-glass cursor — desktop only.
 * Uses rAF interpolation (no React state on mousemove).
 */
export function LiquidCursor() {
  const coreRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const core = coreRef.current;
    const glow = glowRef.current;
    if (!core || !glow) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) {
      core.style.display = "none";
      glow.style.display = "none";
      return;
    }

    document.documentElement.classList.add("has-liquid-cursor");

    let raf = 0;
    let tx = -100;
    let ty = -100;
    let cx = -100;
    let cy = -100;
    let gx = -100;
    let gy = -100;
    let tScale = 1;
    let cScale = 1;
    let visible = false;

    const tick = () => {
      cx += (tx - cx) * 0.28;
      cy += (ty - cy) * 0.28;
      gx += (tx - gx) * 0.12;
      gy += (ty - gy) * 0.12;
      cScale += (tScale - cScale) * 0.12;

      core.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%) scale(${cScale})`;
      glow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%) scale(${1 + (cScale - 1) * 1.4})`;
      core.style.opacity = visible ? "1" : "0";
      glow.style.opacity = visible ? "1" : "0";

      if (
        Math.abs(tx - cx) > 0.1 ||
        Math.abs(ty - cy) > 0.1 ||
        Math.abs(tx - gx) > 0.2 ||
        Math.abs(tScale - cScale) > 0.002
      ) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const interactive = (el: Element | null) => {
      if (!el || !(el instanceof Element)) return 1;
      if (el.closest("a, button, [role='button'], .hero-btn-primary, .hero-btn-glass, .music-player")) {
        return 1.85;
      }
      if (el.closest(".system-footer-edge, .system-footer-agent")) {
        return 1.5;
      }
      if (el.closest(".hero-ipsita-wrap, .hero-ipsita-chrome")) {
        return 2.2;
      }
      if (el.closest(".status-card")) {
        return 1.45;
      }
      return 1;
    };

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      visible = true;
      tScale = interactive(document.elementFromPoint(e.clientX, e.clientY));
      document.documentElement.style.setProperty("--cursor-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${e.clientY}px`);
      schedule();
    };

    const onLeave = () => {
      visible = false;
      schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-liquid-cursor");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="liquid-cursor-glow" aria-hidden />
      <div ref={coreRef} className="liquid-cursor-core" aria-hidden />
    </>
  );
}
