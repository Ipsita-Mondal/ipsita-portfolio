"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { ContributionData } from "@/lib/github";
import "./story.css";

const TreeCanvas = dynamic(() => import("@/components/landing/tree-canvas"), { ssr: false });

const projects = [
  ["Cyted", "How brands show up inside AI answers", "cyted-ai-visibility"],
  ["Talora", "An AI-assisted HR and hiring platform", "talora-hr-platform"],
  ["Workpunkt", "A student SaaS I led as project lead", "workpunkt-saas"],
  ["Influmojo", "A creator marketplace, web and mobile", "influmojo-marketplace"],
];

const stops = [
  ["Dec 2025", "Kaana AI", "Full Stack Developer"],
  ["Jul 2026", "SVS Food", "SDE Intern"],
  ["Aug 2026", "Polygnan", "SDE Intern"],
  ["Aug 2026", "AvyuktaVerseAi", "AI Workflow Developer"],
];

// sky colour behind each chapter, in order
const skies = ["#f6e7d8", "#dcebdd", "#232833", "#efe3cf", "#d9e6f2", "#171b2e", "#e4f0dc", "#f8dcc8"];

export function Story({ data }: { data: ContributionData | null }) {
  const road = useRef<HTMLElement>(null);
  const [chapter, setChapter] = useState(0);
  const last = skies.length - 1;

  useEffect(() => {
    const el = road.current!;
    let stop: ReturnType<typeof setTimeout>;
    let prev = window.scrollY;
    const onScroll = () => {
      const span = el.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / span || 0));
      el.style.setProperty("--p", String(p));
      setChapter(Math.round(p * last));
      if (window.scrollY !== prev) el.dataset.facing = window.scrollY > prev ? "right" : "left";
      prev = window.scrollY;
      el.dataset.walking = "true";
      clearTimeout(stop);
      stop = setTimeout(() => (el.dataset.walking = "false"), 160);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      clearTimeout(stop);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [last]);

  const goTo = (i: number) => {
    const el = road.current!;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (span * i) / last });
  };

  // keyboard users: tabbing into a chapter walks there
  const scene = (i: number) => ({ className: "scene", onFocus: () => goTo(i) });
  const dark = chapter === 2 || chapter === 5;

  return (
    <main ref={road} className="road" style={{ "--n": skies.length } as React.CSSProperties}>
      <div className="stage" data-dark={dark} style={{ backgroundColor: skies[chapter] }}>
        <header>
          <strong>Ipsita Mondal</strong>
          <nav aria-label="Skip the story">
            <Link href="/work">Work</Link>
            <Link href="/experience">Experience</Link>
            <Link href="/contact">Contact</Link>
          </nav>
        </header>

        <div className="track">
          <section {...scene(0)}>
            <p className="when">A walking story</p>
            <h1>Once, I grew a tree out of code.</h1>
            <p>I&apos;m Ipsita. I build web apps and AI products. Scroll, and walk with me.</p>
          </section>

          <section {...scene(1)}>
            <p className="when">Chapter one · The first tree</p>
            <h2>2,138 contributions.</h2>
            <p>That was one year of my old GitHub. Every green square was a late night, a fix, or an idea that finally worked.</p>
            <div className="tree" role="img" aria-label="A full tree grown from 2,138 contributions">
              <TreeCanvas total={2138} levels={[]} />
            </div>
          </section>

          <section {...scene(2)}>
            <p className="when">Chapter two · The storm</p>
            <h2>Then GitHub suspended my account.</h2>
            <p>And just like that, the tree was out of reach. The squares, the history, the profile I had been growing.</p>
            <svg className="bare" viewBox="0 0 200 170" aria-hidden>
              <path d="M100 170V95M100 120L60 80M100 105L145 65M100 95L92 45M60 80L40 72M60 80L62 55M145 65L165 62M145 65L140 38M92 45L75 25M92 45L112 22" />
              {[30, 60, 85, 115, 140, 170].map((x, i) => (
                <circle key={x} cx={x} cy={30} r={4} style={{ animationDelay: `${i * 0.5}s` }} />
              ))}
            </svg>
          </section>

          <section {...scene(3)}>
            <p className="when">Chapter three · What I carried</p>
            <h2>A profile can go. What I learned doesn&apos;t.</h2>
            <ul className="signs">
              {projects.map(([name, line, slug]) => (
                <li key={slug}>
                  <Link href={`/blogs/${slug}`}><b>{name}</b><span>{line}</span></Link>
                </li>
              ))}
            </ul>
          </section>

          <section {...scene(4)}>
            <p className="when">Chapter four · The road so far</p>
            <h2>I kept the milestones.</h2>
            <ol className="signs">
              {stops.map(([date, place, role]) => (
                <li key={place}><div><small>{date}</small><b>{place}</b><span>{role}</span></div></li>
              ))}
            </ol>
          </section>

          <section {...scene(5)}>
            <p className="when">Chapter five · 13 December 2026</p>
            <h2>So I planted a new seed.</h2>
            <p>A new account. An empty graph. Zero squares. I started again.</p>
            <a className="button" href="https://github.com/Ipsita-Mondal" target="_blank" rel="noopener noreferrer">github.com/Ipsita-Mondal</a>
            <div className="seed" aria-hidden />
          </section>

          <section {...scene(6)}>
            <p className="when">Chapter six · Today</p>
            <h2>{data ? `${data.total.toLocaleString("en-US")} contributions, and counting.` : "It's growing again."}</h2>
            <p>This tree is live. Every time I ship something, it grows. Drag it around.</p>
            <div className="tree" role="img" aria-label="The new tree, grown from my current GitHub contributions">
              <TreeCanvas total={data?.total ?? 0} levels={data?.recentLevels ?? []} />
            </div>
          </section>

          <section {...scene(7)}>
            <p className="when">The next chapter</p>
            <h2>Want to walk the next part with me?</h2>
            <p>I&apos;m open to new projects and collaborations.</p>
            <Link className="button" href="/contact">Say hello</Link>
          </section>
        </div>

        <div className="ground" aria-hidden />
        <svg className="walker" viewBox="0 0 60 110" aria-hidden>
          <path className="leg back" d="M30 68L30 104h8" />
          <path className="arm back" d="M30 40v26" />
          <rect className="bag" x="12" y="36" width="14" height="26" rx="6" />
          <path className="body" d="M30 36v32" />
          <path className="leg" d="M30 68L30 104h8" />
          <path className="arm" d="M30 40v26" />
          <circle cx="31" cy="21" r="13" />
          <path className="hair" d="M22 13C8 14 8 30 12 42" />
        </svg>
        <p className="hint" aria-hidden>{chapter === 0 ? "scroll to walk ↓" : `${chapter} / ${last}`}</p>
      </div>
    </main>
  );
}
