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

      const rect = container.getBoundingClientRect();
      
      // Section hasn't entered viewport yet
      if (rect.top > 0) {
        setActiveIndex(0);
        return;
      }

      // Section has left viewport
      if (rect.bottom < window.innerHeight) {
        return;
      }

      // Calculate which project should be active based on scroll position
      // Each project gets equal scroll distance
      const scrolled = Math.abs(rect.top);
      const totalScrollHeight = rect.height - window.innerHeight;
      const progress = scrolled / totalScrollHeight;
      
      // Map progress to index (0 to features.length - 1)
      const newIndex = Math.min(
        features.length - 1,
        Math.max(0, Math.floor(progress * features.length))
      );
      
      setActiveIndex(newIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Initial call
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: `${(features.length + 0.5) * 100}vh` }}
    >
      {/* Sticky container that holds the content in place */}
      <div className="sticky top-0 h-screen w-full">
        <section
          id="work"
          aria-label="Featured projects"
          className="h-full w-full flex items-center justify-center overflow-hidden"
        >
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
            {/* Header */}
            <div className="mb-12 lg:mb-16">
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
                        const sectionHeight = container.offsetHeight - window.innerHeight;
                        const targetScroll = container.offsetTop + (i / features.length) * sectionHeight;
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

            {/* Project cards - stacked and animated */}
            <div className="relative w-full" style={{ minHeight: "400px" }}>
              {features.map((feature, index) => {
                const isActive = index === activeIndex;
                const isPast = index < activeIndex;
                const isFuture = index > activeIndex;

                return (
                  <article
                    key={feature.slug}
                    className="absolute inset-0 w-full transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
                    style={{
                      transform: isActive
                        ? "translateX(0%)"
                        : isPast
                        ? "translateX(-100%)"
                        : "translateX(100%)",
                      opacity: isActive ? 1 : 0,
                      pointerEvents: isActive ? "auto" : "none",
                      zIndex: isActive ? 10 : isPast ? 5 : 1,
                    }}
                  >
                    <Link href={`/blogs/${feature.slug}`} className="block group">
                      <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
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
            <div className="mt-12 lg:mt-16 flex items-center justify-between border-t border-foreground/10 pt-6">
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
