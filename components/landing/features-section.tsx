"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const features = [
  {
    number: "01",
    title: "Cyted - AI Visibility",
    description: "AI platform evaluating brand presence across multiple LLMs • React, Next.js, Node.js",
    image: "/projects/cyted.jpeg",
    slug: "cyted-ai-visibility",
  },
  {
    number: "02",
    title: "StockFlow",
    description: "Distributed real-time stock market platform with low-latency workflows • Go, Kafka, WebSockets",
    image: "/projects/stockflow.jpeg",
    slug: "stockflow-trading-platform",
  },
  {
    number: "03",
    title: "Workpunkt",
    description: "Production-grade student management SaaS with role-based workflows • Next.js, PostgreSQL",
    image: "/projects/workpunkt.jpeg",
    slug: "workpunkt-saas",
  },
  {
    number: "04",
    title: "Influmojo",
    description: "Full-stack brand–influencer marketplace for web & mobile • React Native, Next.js",
    image: "/projects/influmojo.jpeg",
    slug: "influmojo-marketplace",
  },
];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setHeaderVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const sectionTop = -rect.top;
      const sectionHeight = section.offsetHeight - window.innerHeight;

      // Guard: only track while pinned
      if (sectionTop < 0 || sectionTop > sectionHeight) return;

      // Map scroll progress (0–1) across the 4 panels
      const progress = sectionTop / sectionHeight;
      const index = Math.min(
        features.length - 1,
        Math.floor(progress * features.length)
      );
      setActiveIndex(index);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      // Total scroll height = (number of panels + 1 for entry/exit breathing room) * 100vh
      style={{ height: `${(features.length + 1) * 100}vh` }}
      className="relative"
    >
      {/* Sticky container — stays fixed while section is in view */}
      <div ref={stickyRef} className="sticky top-0 h-screen overflow-hidden">
        <div className="h-full max-w-[1400px] mx-auto px-6 lg:px-12 flex flex-col justify-center">

          {/* Header */}
          <div className="mb-10 lg:mb-14">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-4">
              <span className="w-8 h-px bg-foreground/30" />
              Selected Work
            </span>
            <div className="flex items-end justify-between gap-4">
              <h2
                className={`text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 ${
                  headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
              >
                My featured
                <br />
                <span className="text-muted-foreground">projects</span>
              </h2>

              {/* Progress dots */}
              <div className="flex items-center gap-2 pb-2">
                {features.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      const section = sectionRef.current;
                      if (!section) return;
                      const sectionTop = section.offsetTop;
                      const sectionHeight = section.offsetHeight - window.innerHeight;
                      const target = sectionTop + (i / features.length) * sectionHeight + 10;
                      window.scrollTo({ top: target, behavior: "smooth" });
                    }}
                    className={`rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? "w-6 h-2 bg-foreground"
                        : "w-2 h-2 bg-foreground/20 hover:bg-foreground/40"
                    }`}
                    aria-label={`Go to project ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Card stack — only the active card is visible, entering from the right */}
          <div className="relative flex-1 max-h-[60vh]">
            {features.map((feature, index) => {
              const isActive = index === activeIndex;
              const isPast = index < activeIndex;

              return (
                <div
                  key={feature.slug}
                  className="absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    transform: isActive
                      ? "translateX(0%)"
                      : isPast
                      ? "translateX(-6%) scale(0.97)"
                      : "translateX(100%)",
                    opacity: isActive ? 1 : isPast ? 0 : 0,
                    pointerEvents: isActive ? "auto" : "none",
                  }}
                >
                  <Link href={`/blogs/${feature.slug}`} className="block h-full group">
                    <div className="h-full grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                      {/* Left: text */}
                      <div>
                        <span className="font-mono text-xs text-muted-foreground mb-4 block">
                          {feature.number} / {String(features.length).padStart(2, "0")}
                        </span>
                        <h3 className="text-4xl lg:text-6xl font-display mb-6 group-hover:translate-x-2 transition-transform duration-500 leading-tight">
                          {feature.title}
                        </h3>
                        <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                          {feature.description}
                        </p>
                        <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium group/link">
                          <span>Read Case Study</span>
                          <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </div>
                      </div>

                      {/* Right: image */}
                      <div className="relative w-full h-full max-h-[50vh] overflow-hidden rounded-2xl border border-foreground/10 group-hover:border-foreground/30 transition-colors duration-500">
                        <Image
                          src={feature.image}
                          alt={feature.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                          priority={index === 0}
                        />
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* View all projects CTA */}
          <div className="mt-8 flex items-center justify-between border-t border-foreground/10 pt-6">
            <span className="font-mono text-xs text-muted-foreground">
              {activeIndex + 1} of {features.length} featured
            </span>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-foreground/20 rounded-full hover:bg-foreground/5 transition-all"
            >
              View all projects
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
