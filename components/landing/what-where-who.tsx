"use client";

import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const whatItems = [
  "Web Development",
  "App Development",
  "Full-Stack Engineering",
  "AI Products",
  "Intelligent Agents",
];

const socialLinks = [
  { name: "GitHub", href: "https://github.com/Ipsita-Mondal-30" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/ipsita-mondal-865912313/" },
  { name: "Codolio", href: "https://codolio.com/profile/ipsitaa_30" },
];

function StatusCard({
  label,
  title,
  children,
  className = "",
}: {
  label: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <article ref={ref} onPointerMove={onMove} className={`status-card group ${className}`}>
      <div className="status-card-glow" aria-hidden />
      <p className="status-card-label">{label}</p>
      <h3 className="status-card-title">{title}</h3>
      {children}
    </article>
  );
}

export function WhatWhereWho() {
  return (
    <section className="status-section relative overflow-hidden" id="status">
      <div className="status-atmosphere absolute inset-0 pointer-events-none" aria-hidden />
      <div className="status-grid absolute inset-0 pointer-events-none" aria-hidden />
      <div className="hero-grain absolute inset-0 pointer-events-none opacity-[0.03]" aria-hidden />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="mb-12 lg:mb-16">
          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground/50 mb-4">
            01 · Status
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display tracking-tight text-foreground">
            Where, what, who.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          <StatusCard label="01 / What" title="What">
            <ul className="mt-8 space-y-3 list-none">
              {whatItems.map((item) => (
                <li
                  key={item}
                  className="text-sm font-mono uppercase tracking-[0.12em] text-foreground/70 border-b border-foreground/8 pb-3 last:border-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </StatusCard>

          <StatusCard label="02 / Where" title="Where">
            <div className="mt-8 space-y-1">
              <p className="text-2xl font-display tracking-tight">Remote</p>
              <p className="text-sm font-mono uppercase tracking-[0.16em] text-muted-foreground">
                India
              </p>
            </div>
            <div className="status-map mt-8" aria-hidden>
              <div className="status-map-grid" />
              <div className="status-map-pin" />
              <span className="status-map-coords">28.61°N · 77.20°E</span>
            </div>
          </StatusCard>

          <StatusCard label="03 / Who" title="Who" className="md:col-span-2 lg:col-span-1">
            <div className="mt-8">
              <p className="text-2xl font-display tracking-tight">Ipsita Mondal</p>
              <p className="mt-2 text-[11px] font-mono uppercase tracking-[0.16em] text-muted-foreground">
                Full-Stack Developer · AI / Web / Product
              </p>
              <p className="mt-5 text-sm leading-relaxed text-foreground/65 max-w-sm">
                Builds modern web experiences, AI-powered products, and intelligent agents —
                from scalable applications to high-performance digital products that ship and last.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-foreground/70 hover:text-foreground border border-foreground/10 rounded-full px-3 py-2 transition-colors"
                >
                  {link.name}
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              ))}
              <a
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-foreground/70 hover:text-foreground border border-foreground/10 rounded-full px-3 py-2 transition-colors"
              >
                Contact
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </StatusCard>
        </div>
      </div>
    </section>
  );
}
