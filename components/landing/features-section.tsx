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
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const containerTop = container.offsetTop;
      const containerHeight = container.offsetHeight;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // How far we've scrolled into the section
      const scrolledIntoSection = scrollY - containerTop;
      
      // Before section enters viewport
      if (scrolledIntoSection < 0) {
        setActiveIndex(0);
        return;
      }

      // Total scrollable height within the section
      const totalScrollableHeight = containerHeight - windowHeight;
      
      // After section exits viewport
      if (scrolledIntoSection > totalScrollableHeight) {
        setActiveIndex(features.length - 1);
        return;
      }

      // Calculate progress (0 to 1) through the section
      const progress = scrolledIntoSection / totalScrollableHeight;
      
      // Map progress to project index
      const rawIndex = progress * features.length;
      const newIndex = Math.floor(Math.min(rawIndex, features.length - 1));
      
      setActiveIndex(Math.max(0, newIndex));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Run once on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: `${features.length * 100}vh` }}
    >
      {/* Sticky container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <section
          id="work"
          aria-label="Featured projects"
          className="h-full w-full flex items-center justify-center"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
            {/* Header */}
            <div className="mb-8 lg:mb-12">
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-4">
                <span className="w-8 h-px bg-foreground/30" />
                Selected Work
              </span>
              <div className="flex items-end justify-between gap-4 flex-wrap">
                <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
                  My featured
                  <br />
                  <span className="text-muted-foreground">projects</span>
                </h2>

                {/* Progress dots */}
                <nav aria-label="Project navigation" className="flex items-center gap-2 pb-2">
                  {features.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        const container = containerRef.current;
                        if (!container) return;
                        const containerTop = container.offsetTop;
                        const containerHeight = container.offsetHeight;
                        const windowHeight = window.innerHeight;
                        const scrollableHeight = containerHeight - windowHeight;
                        
                        // Calculate target scroll position for this project
                        const targetScroll = containerTop + (i / features.length) * scrollableHeight;
                        window.scrollTo({ top: targetScroll, behavior: "smooth" });
                      }}
                      className={`rounded-full transition-all duration-300 ${
                        i === activeIndex
                          ? "w-6 h-2 bg-foreground"
                          : "w-2 h-2 bg-foreground/20 hover:bg-foreground/40"
                      }`}
                      aria-label={`Go to project ${i + 1}`}
                      aria-current={i === activeIndex ? "true" : "false"}
                    />
                  ))}
                </nav>
              </div>
            </div>

            {/* Project cards container */}
            <div className="relative w-full h-[450px] lg:h-[500px]">
              {features.map((feature, index) => {
                const isActive = index === activeIndex;
                const isPast = index < activeIndex;

                return (
                  <article
                    key={feature.slug}
                    className="absolute inset-0 w-full transition-all duration-700 ease-out"
                    style={{
                      transform: isActive
                        ? "translateX(0%)"
                        : isPast
                        ? "translateX(-110%)"
                        : "translateX(110%)",
                      opacity: isActive ? 1 : 0,
                      pointerEvents: isActive ? "auto" : "none",
                      zIndex: isActive ? 10 : 1,
                    }}
                  >
                    <Link href={`/blogs/${feature.slug}`} className="block h-full group">
                      <div className="h-full grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
                        {/* Left: text content */}
                        <div className="space-y-6">
                          <span className="font-mono text-xs text-muted-foreground block">
                            {feature.number} / {String(features.length).padStart(2, "0")}
                          </span>
                          <h3 className="text-3xl lg:text-5xl font-display leading-tight group-hover:translate-x-2 transition-transform duration-500">
                            {feature.title}
                          </h3>
                          <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-lg">
                            {feature.description}
                          </p>
                          <div className="inline-flex items-center gap-2 text-sm font-medium group/link pt-2">
                            <span>Read Case Study</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                          </div>
                        </div>

                        {/* Right: project image */}
                        <div className="relative w-full aspect-video overflow-hidden rounded-2xl border border-foreground/10 group-hover:border-foreground/30 transition-all duration-500 shadow-xl">
                          <Image
                            src={feature.image}
                            alt={feature.title}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                            priority={index === 0}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                        </div>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>

            {/* Bottom info bar */}
            <div className="mt-8 lg:mt-12 flex items-center justify-between border-t border-foreground/10 pt-6">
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
        </section>
      </div>
    </div>
  );
}
