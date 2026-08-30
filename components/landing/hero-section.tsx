"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { LiquidIpsitaText } from "./liquid-ipsita-text";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const fieldsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const fields = fieldsRef.current;
    if (!section || !fields) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const tick = () => {
      cx += (tx - cx) * 0.055;
      cy += (ty - cy) * 0.055;
      fields.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;

      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      tx = nx * 14;
      ty = ny * 10;
      schedule();
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      schedule();
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-section relative min-h-[100svh] flex flex-col overflow-hidden"
    >
      {/* Atmospheric field */}
      <div className="hero-atmosphere absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div ref={fieldsRef} className="hero-fields absolute inset-[-8%]">
          <div className="hero-field hero-field-1" />
          <div className="hero-field hero-field-2" />
          <div className="hero-field hero-field-3" />
          <div className="hero-field hero-field-4" />
        </div>
        <div className="hero-grain absolute inset-0" />
      </div>

      {/* Liquid cursor handled globally via LiquidCursor */}

      {/* Editorial marks */}
      <div className="hero-marker top-8 left-6 lg:top-12 lg:left-12 z-20" />
      <div className="hero-marker top-8 right-6 lg:top-12 lg:right-12 z-20" />
      <span className="hero-coord pointer-events-none absolute bottom-[38%] left-6 lg:left-12 z-20 hidden lg:block">
        28.61°N · 77.20°E
      </span>
      <span className="hero-coord pointer-events-none absolute bottom-[38%] right-6 lg:right-12 z-20 hidden lg:block">
        + · EXP
      </span>

      {/* Editorial content — upper left */}
      <div className="relative z-10 flex-1 flex flex-col justify-end lg:justify-center max-w-[1400px] mx-auto w-full px-6 lg:px-12 pt-28 lg:pt-32 pb-28 lg:pb-36">
        <div className="max-w-3xl">
          <div
            className={`mb-7 lg:mb-9 flex items-center gap-4 transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Image
              src="/ipsita.jpg"
              alt="Ipsita Mondal"
              width={52}
              height={52}
              className="rounded-full object-cover border border-foreground/10 shrink-0"
            />
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-40" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
              </span>
              Open to New Projects
            </span>
          </div>

          <div
            className={`mb-6 lg:mb-8 transition-all duration-1000 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <p className="hero-headline text-[clamp(1.85rem,4.2vw,3.6rem)] font-display leading-[1.08] tracking-tight text-left">
              Turning ideas into
              <br />
              <span className="hero-headline-muted">experiences that inspire</span>
            </p>
          </div>

          <p
            className={`hero-body text-base lg:text-lg leading-relaxed max-w-md lg:max-w-lg mb-8 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            I&apos;m a full-stack developer who builds modern web experiences, AI-powered
            products, and intelligent agents — from scalable applications to
            high-performance digital products that ship and last.
          </p>

          <div
            className={`flex flex-col sm:flex-row items-start gap-3 sm:gap-4 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Link href="/contact">
              <Button
                size="lg"
                className="hero-btn-primary bg-foreground hover:bg-foreground/90 text-background px-8 h-14 text-base rounded-full group"
              >
                Get in touch
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="#work">
              <Button
                size="lg"
                variant="outline"
                className="hero-btn-glass h-14 px-8 text-base rounded-full border-foreground/20"
              >
                My work
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Giant chrome IPSITA — absolute, no container / no black box */}
      <LiquidIpsitaText
        className={`absolute inset-x-0 bottom-0 z-[6] transition-opacity duration-1000 delay-200 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      />

      <p className="relative z-10 mt-auto px-6 lg:px-12 pb-6 lg:pb-8 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground/40 max-w-[1400px] mx-auto w-full">
        Full-stack · AI · Web
      </p>
    </section>
  );
}
