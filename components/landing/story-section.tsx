"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const StoryCanvas = dynamic(() => import("./story-canvas"), { ssr: false });

const chapters = [
  { sky: "#e4e6f4", when: "Hello", title: "Hi, I'm Ipsita.", text: "products shipped, and I'm still building. Walk with me." },
  { sky: "#dcebdd", when: "The first tree", title: "2,138 contributions.", text: "That was one year on my old GitHub. Every green square was a late night, a fix, or an idea that finally worked." },
  { sky: "#232833", when: "The storm", title: "Then GitHub suspended my account.", text: "The leaves fell. The squares, the history, the profile I had been growing: out of reach." },
  { sky: "#efe3cf", when: "The walk", title: "So I kept walking.", text: "A profile can go. What I learned building all of it came with me." },
  { sky: "#f8dcc8", when: "13 December 2026", title: "I planted a new seed.", text: "A new account, starting again from zero. This new tree grows every time I contribute." },
];

export function StorySection({ newTotal }: { newTotal: number }) {
  const road = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);

  // the introduction animates when it scrolls into view, not on page load
  const [seen, setSeen] = useState(false);
  const [shipped, setShipped] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.2 });
    io.observe(road.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || chapter !== 0) return setShipped(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShipped(20);
    const id = setInterval(() => setShipped((n) => Math.min(20, n + 1)), 70);
    return () => clearInterval(id);
  }, [seen, chapter]);

  return (
    <section ref={road} id="story" aria-label="My GitHub story" className="relative" style={{ height: `${chapters.length * 100}svh` }}>
      <div
        className="sticky top-0 h-svh overflow-hidden transition-colors duration-700"
        style={{ backgroundColor: chapters[chapter].sky, color: chapter === 2 ? "#f1ede6" : "#1d1a17" }}
      >
        <div className="absolute inset-0" aria-hidden>
          <StoryCanvas road={road} chapters={chapters.length} newTotal={newTotal} onChapter={setChapter} />
        </div>
        {chapters.map((c, i) => (
          <div
            key={c.title}
            className="pointer-events-none absolute left-6 right-6 top-28 max-w-md transition-opacity duration-500 lg:left-12"
            style={{ opacity: i === chapter ? 1 : 0 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] opacity-70">/ {c.when}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight lg:text-6xl">
              {i === 0 && seen ? (
                <span aria-label={c.title}>
                  {[...c.title].map((ch, n) => (
                    <span key={n} aria-hidden className="animate-char-in inline-block whitespace-pre motion-reduce:!animate-none motion-reduce:!opacity-100 motion-reduce:!transform-none motion-reduce:!filter-none" style={{ animationDelay: `${n * 60}ms` }}>{ch}</span>
                  ))}
                </span>
              ) : c.title}
            </h2>
            {i === 0 && (
              <p className="mt-6 font-serif text-7xl tabular-nums lg:text-8xl">
                <span aria-hidden>{shipped}+</span>
                <span className="sr-only">20+</span>
              </p>
            )}
            <p className="mt-4 text-base leading-relaxed opacity-80 lg:text-lg">{c.text}</p>
          </div>
        ))}
        <p className="absolute bottom-6 right-6 font-mono text-xs text-white">scroll to walk · {chapter + 1} / {chapters.length}</p>
      </div>
    </section>
  );
}
