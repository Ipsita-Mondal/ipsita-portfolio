"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Home } from "lucide-react";

// Floating particle component
function Particle({
  x,
  y,
  size,
  delay,
  duration,
}: {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}) {
  return (
    <div
      className="absolute rounded-full bg-foreground/10 pointer-events-none"
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        animation: `float ${duration}s ease-in-out ${delay}s infinite alternate`,
      }}
    />
  );
}

// Glitch text component
function GlitchText({ text }: { text: string }) {
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const triggerGlitch = () => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 400);
    };
    const interval = setInterval(triggerGlitch, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block" aria-label={text}>
      <span
        className={`relative inline-block transition-none ${
          glitching ? "animate-glitch" : ""
        }`}
      >
        {text}
      </span>
      {glitching && (
        <>
          <span
            className="absolute inset-0 text-foreground/30"
            aria-hidden="true"
            style={{
              clipPath: "inset(20% 0 60% 0)",
              transform: "translateX(-4px)",
              color: "oklch(0.5 0.15 250)",
            }}
          >
            {text}
          </span>
          <span
            className="absolute inset-0"
            aria-hidden="true"
            style={{
              clipPath: "inset(60% 0 20% 0)",
              transform: "translateX(4px)",
              color: "oklch(0.5 0.15 20)",
            }}
          >
            {text}
          </span>
        </>
      )}
    </span>
  );
}

// Animated SVG grid
function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      {[...Array(10)].map((_, i) => (
        <div
          key={`h-${i}`}
          className="absolute h-px bg-foreground/20"
          style={{ top: `${10 * (i + 1)}%`, left: 0, right: 0 }}
        />
      ))}
      {[...Array(14)].map((_, i) => (
        <div
          key={`v-${i}`}
          className="absolute w-px bg-foreground/20"
          style={{ left: `${7.14 * (i + 1)}%`, top: 0, bottom: 0 }}
        />
      ))}
    </div>
  );
}

// Orbiting dot
function OrbitingDot({
  radius,
  duration,
  offset,
  size = 6,
}: {
  radius: number;
  duration: number;
  offset: number;
  size?: number;
}) {
  return (
    <div
      className="absolute rounded-full bg-foreground/40 pointer-events-none"
      style={{
        width: size,
        height: size,
        top: "50%",
        left: "50%",
        marginTop: -size / 2,
        marginLeft: -size / 2,
        animation: `orbit ${duration}s linear ${offset}s infinite`,
        transformOrigin: `${-radius}px 0`,
      }}
    />
  );
}

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: 2 + Math.random() * 6,
  delay: Math.random() * 4,
  duration: 3 + Math.random() * 4,
}));

export default function NotFound() {
  const [mounted, setMounted] = useState(false);
  const [scanPos, setScanPos] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scan line animation
  useEffect(() => {
    const animate = (ts: number) => {
      if (!startRef.current) startRef.current = ts;
      const elapsed = ts - startRef.current;
      setScanPos((elapsed % 4000) / 4000);
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <style>{`
        @keyframes float {
          from { transform: translateY(0px) rotate(0deg); opacity: 0.4; }
          to   { transform: translateY(-20px) rotate(180deg); opacity: 1; }
        }
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(var(--orbit-r, 80px)); }
          to   { transform: rotate(360deg) translateX(var(--orbit-r, 80px)); }
        }
        @keyframes pulse-ring {
          0%   { transform: scale(0.8); opacity: 0.8; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
        @keyframes draw-in {
          from { stroke-dashoffset: 1000; }
          to   { stroke-dashoffset: 0; }
        }
        .animate-glitch {
          animation: glitch-shake 0.1s ease infinite;
        }
        @keyframes glitch-shake {
          0%   { transform: translate(0); }
          25%  { transform: translate(-2px, 1px); }
          50%  { transform: translate(2px, -1px); }
          75%  { transform: translate(-1px, 2px); }
          100% { transform: translate(0); }
        }
      `}</style>

      <div className="relative min-h-screen bg-background text-foreground flex flex-col items-center justify-center overflow-hidden noise-overlay">
        <GridBackground />

        {/* Floating particles */}
        {mounted &&
          particles.map((p) => (
            <Particle
              key={p.id}
              x={p.x}
              y={p.y}
              size={p.size}
              delay={p.delay}
              duration={p.duration}
            />
          ))}

        {/* Scan line */}
        <div
          className="absolute left-0 right-0 h-px bg-foreground/10 pointer-events-none z-10"
          style={{ top: `${scanPos * 100}%` }}
        />

        {/* Main content */}
        <div
          className={`relative z-20 flex flex-col items-center text-center px-6 transition-all duration-1000 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Orbit ring around 404 */}
          <div className="relative mb-8 flex items-center justify-center">
            {/* Pulse rings */}
            <div
              className="absolute rounded-full border border-foreground/15"
              style={{
                width: 260,
                height: 260,
                animation: "pulse-ring 3s ease-out infinite",
              }}
            />
            <div
              className="absolute rounded-full border border-foreground/10"
              style={{
                width: 260,
                height: 260,
                animation: "pulse-ring 3s ease-out 1.5s infinite",
              }}
            />

            {/* Orbiting dots */}
            <div
              className="absolute"
              style={{
                width: 0,
                height: 0,
                animation: `orbit 8s linear infinite`,
              }}
            >
              <div
                className="rounded-full bg-foreground/50"
                style={{
                  width: 8,
                  height: 8,
                  transform: `translateX(120px) translateY(-4px)`,
                }}
              />
            </div>
            <div
              className="absolute"
              style={{
                width: 0,
                height: 0,
                animation: `orbit 8s linear 4s infinite`,
              }}
            >
              <div
                className="rounded-full bg-foreground/30"
                style={{
                  width: 5,
                  height: 5,
                  transform: `translateX(120px) translateY(-2.5px)`,
                }}
              />
            </div>
            <div
              className="absolute"
              style={{
                width: 0,
                height: 0,
                animation: `orbit 12s linear 2s infinite reverse`,
              }}
            >
              <div
                className="rounded-full bg-foreground/20"
                style={{
                  width: 4,
                  height: 4,
                  transform: `translateX(150px) translateY(-2px)`,
                }}
              />
            </div>

            {/* 404 number */}
            <div className="relative">
              <h1
                className="font-display text-[clamp(6rem,20vw,11rem)] leading-none tracking-tighter select-none"
                style={{ lineHeight: 1 }}
              >
                <GlitchText text="404" />
              </h1>
              {/* Underline */}
              <div className="absolute -bottom-2 left-0 right-0 h-1 bg-foreground/10 overflow-hidden rounded-full">
                <div
                  className="h-full bg-foreground/40 rounded-full"
                  style={{
                    width: "60%",
                    animation: "pulse-ring 2s ease-in-out infinite alternate",
                    transform: "none",
                    opacity: 1,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Label */}
          <div
            className="flex items-center gap-3 mb-6 transition-all duration-700 delay-200"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(8px)" }}
          >
            <span className="w-8 h-px bg-foreground/30" />
            <span className="text-sm font-mono text-muted-foreground tracking-widest uppercase">
              Page not found
            </span>
            <span className="w-8 h-px bg-foreground/30" />
          </div>

          {/* Message */}
          <p
            className="text-lg text-muted-foreground leading-relaxed max-w-md mb-10 transition-all duration-700 delay-300"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(8px)" }}
          >
            Looks like this page wandered off. It might have been moved, deleted, or it just never existed.
          </p>

          {/* Terminal-style hint */}
          <div
            className="w-full max-w-sm bg-foreground/5 border border-foreground/10 rounded-lg p-4 mb-10 text-left transition-all duration-700 delay-400"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(8px)" }}
            aria-hidden="true"
          >
            <div className="flex gap-2 mb-3">
              <span className="w-3 h-3 rounded-full bg-foreground/20" />
              <span className="w-3 h-3 rounded-full bg-foreground/20" />
              <span className="w-3 h-3 rounded-full bg-foreground/20" />
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              <span className="text-foreground/50">$ </span>
              <span>curl https://ipsita-new-portfolio.vercel.app</span>
              <span className="window-path text-muted-foreground">/???</span>
            </p>
            <p className="font-mono text-xs text-destructive-foreground mt-1 opacity-70">
              Error 404: Resource not found
            </p>
            <p className="font-mono text-xs text-muted-foreground mt-1">
              <span className="text-foreground/50">$ </span>
              <span
                style={{ animation: "blink 1s step-end infinite" }}
                className="inline-block w-2 h-3.5 bg-foreground/60 translate-y-0.5"
              />
            </p>
          </div>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row items-center gap-4 transition-all duration-700 delay-500"
            style={{ opacity: mounted ? 1 : 0, transform: mounted ? "translateY(0)" : "translateY(8px)" }}
          >
            <Link href="/">
              <Button
                size="lg"
                className="bg-foreground hover:bg-foreground/90 text-background px-8 h-14 text-base rounded-full group"
              >
                <Home className="w-4 h-4 mr-2" />
                Go home
              </Button>
            </Link>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-2 h-14 px-8 text-base rounded-full border border-foreground/20 hover:bg-foreground/5 transition-colors text-foreground"
            >
              <ArrowLeft className="w-4 h-4" />
              Go back
            </button>
          </div>
        </div>

        {/* Bottom mono label */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <p className="text-xs font-mono text-muted-foreground/50 tracking-widest">
            avisrivastava.dev — 404
          </p>
        </div>
      </div>
    </>
  );
}
