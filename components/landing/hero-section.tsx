"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { LiquidIpsitaText } from "./liquid-ipsita-text";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 22, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 22, mass: 0.4 });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const onMove = (e: PointerEvent) => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseX.set(nx * 8);
      mouseY.set(ny * 6);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mouseX, mouseY, reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="hero-section relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Layer stack: mesh → aurora → glows → glass → grain */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        {/* 1. Mesh gradient base */}
        <div className="hero-mesh absolute inset-0" />

        {/* 2. Aurora vertical blur streaks */}
        <motion.div
          className="hero-aurora hero-aurora-1 absolute will-change-transform"
          animate={
            reducedMotion
              ? undefined
              : { x: ["-4%", "3%", "-4%"], y: ["0%", "6%", "0%"], opacity: [0.55, 0.75, 0.55] }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="hero-aurora hero-aurora-2 absolute will-change-transform"
          animate={
            reducedMotion
              ? undefined
              : { x: ["3%", "-5%", "3%"], y: ["4%", "-2%", "4%"], opacity: [0.45, 0.7, 0.45] }
          }
          transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="hero-aurora hero-aurora-3 absolute will-change-transform"
          animate={
            reducedMotion
              ? undefined
              : { x: ["-2%", "4%", "-2%"], y: ["-3%", "5%", "-3%"], opacity: [0.4, 0.65, 0.4] }
          }
          transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 3. Radial glow blobs */}
        <motion.div
          className="hero-glow hero-glow-1 absolute will-change-transform"
          style={{ x: springX, y: springY }}
          animate={
            reducedMotion
              ? undefined
              : { scale: [1, 1.08, 1], rotate: [0, 8, 0] }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="hero-glow hero-glow-2 absolute will-change-transform"
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [0, -40, 20, 0],
                  y: [0, 30, -20, 0],
                  scale: [1, 1.12, 0.96, 1],
                }
          }
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="hero-glow hero-glow-3 absolute will-change-transform"
          animate={
            reducedMotion
              ? undefined
              : {
                  x: [0, 30, -25, 0],
                  y: [0, -35, 15, 0],
                  scale: [1, 0.94, 1.1, 1],
                }
          }
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 4. Liquid glass orb */}
        <div className="absolute inset-0 flex items-start justify-center pt-[12%] lg:pt-[8%]">
          <motion.div
            className="hero-glass-orb will-change-transform"
            style={{ x: springX, y: springY }}
            animate={
              reducedMotion
                ? undefined
                : {
                    scale: [1, 1.06, 0.98, 1],
                    rotate: [0, 6, -4, 0],
                    borderRadius: ["42% 58% 55% 45%", "55% 45% 48% 52%", "48% 52% 42% 58%", "42% 58% 55% 45%"],
                  }
            }
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* 5. Noise */}
        <div className="hero-grain absolute inset-0" />
      </div>

      {/* Subtle grid lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.12] dark:opacity-[0.07]">
        {[...Array(8)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-foreground/10"
            style={{ top: `${12.5 * (i + 1)}%`, left: 0, right: 0 }}
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute w-px bg-foreground/10"
            style={{ left: `${8.33 * (i + 1)}%`, top: 0, bottom: 0 }}
          />
        ))}
      </div>

      {/* Corner markers */}
      <div className="hero-marker top-8 left-6 lg:top-12 lg:left-12" />
      <div className="hero-marker top-8 right-6 lg:top-12 lg:right-12" />

      {/* Upper content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-[1400px] mx-auto px-6 lg:px-12 pt-28 lg:pt-36 pb-8 w-full">
        <div
          className={`mb-8 lg:mb-10 flex items-center gap-5 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Image
            src="/ipsita.jpg"
            alt="Ipsita Mondal"
            width={56}
            height={56}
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
          className={`mb-8 lg:mb-10 max-w-4xl transition-all duration-1000 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <p className="hero-headline text-[clamp(1.75rem,4.5vw,3.75rem)] font-display leading-[1.05] tracking-tight">
            Turning ideas into
            <br />
            <span className="hero-headline-muted">experiences that inspire</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-end">
          <p
            className={`text-base lg:text-lg leading-relaxed max-w-xl transition-all duration-700 delay-200 hero-body ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            I&apos;m a full-stack developer who builds modern web experiences, AI-powered
            products, and intelligent agents — from scalable applications to
            high-performance digital products that ship and last.
          </p>

          <div
            className={`flex flex-col sm:flex-row items-start gap-4 transition-all duration-700 delay-300 ${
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

      {/* Giant IPSITA — bottom anchor, full width */}
      <div
        className={`relative z-10 w-full px-2 sm:px-4 lg:px-8 pb-6 lg:pb-10 transition-all duration-1000 delay-150 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <LiquidIpsitaText className="max-w-[100vw]" />
        <p className="mt-4 px-6 lg:px-12 text-[10px] font-mono uppercase tracking-[0.2em] text-muted-foreground/40 max-w-[1400px] mx-auto">
          Full-stack · AI · Web
        </p>
      </div>
    </section>
  );
}
