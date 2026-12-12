"use client";

import dynamic from "next/dynamic";
import { growthOf } from "@/lib/tree-growth";
import type { ContributionData } from "@/lib/github";

const TreeCanvas = dynamic(() => import("./tree-canvas"), {
  ssr: false,
  loading: () => <div className="w-full h-full grid place-items-center font-mono text-xs text-muted-foreground">growing tree…</div>,
});

const STAGES = ["Seed", "Sapling", "Young tree", "Mature tree", "Ancient oak"];
const fmt = (n: number) => n.toLocaleString("en-US");

export function ContributionTree({ data }: { data: ContributionData | null }) {
  const total = data?.total ?? 0;
  const g = growthOf(total);
  const stage = STAGES[Math.min(STAGES.length - 1, Math.floor(g * STAGES.length))];
  const stats = [
    { label: "Total contributions", value: data ? fmt(data.total) : "—" },
    { label: "Last 12 months", value: data ? fmt(data.lastYear) : "—" },
    { label: "Longest streak", value: data ? `${data.longestStreak} days` : "—" },
    { label: "Growth stage", value: `${stage} · ${Math.round(g * 100)}%` },
  ];
  return (
    <section id="github-tree" className="relative border-t border-foreground/10 py-24 lg:py-32 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 grid gap-12 lg:grid-cols-2 items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground mb-5">/ GitHub · living tree</p>
          <h2 className="text-4xl lg:text-6xl font-medium tracking-tight leading-[1.05]">
            Every commit <span className="font-serif italic font-normal">grows a leaf.</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            This 3D tree is generated from my GitHub contribution history. The more I ship, the taller it gets — more branches, more
            leaves, updated automatically. Drag to rotate it.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-4 max-w-xl">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-foreground/10 bg-foreground/[0.03] p-4">
                <dt className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted-foreground">{s.label}</dt>
                <dd className="mt-2 text-xl font-medium">{s.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={`https://github.com/${data?.user ?? "Ipsita-Mondal-30"}`}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex mt-8 font-mono text-sm underline underline-offset-4 hover:opacity-70"
          >
            View GitHub profile →
          </a>
          {!data && <p className="mt-4 font-mono text-xs text-muted-foreground">GitHub data is unavailable right now — showing a sapling.</p>}
        </div>
        <div className="relative h-[460px] sm:h-[560px] lg:h-[640px] rounded-3xl border border-foreground/10 bg-gradient-to-b from-foreground/[0.02] to-foreground/[0.06]">
          <TreeCanvas total={total} levels={data?.recentLevels ?? []} />
        </div>
      </div>
    </section>
  );
}
