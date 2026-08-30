"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Cyted — AI Visibility Platform",
    category: "AI & LLMs",
    description:
      "An AI Visibility platform evaluating brand presence across multiple LLMs using configurable buyer-intent prompts. Built to help companies understand how they appear inside ChatGPT, Claude, and Gemini.",
    tags: ["React", "Next.js", "LLMs", "OpenAI", "Claude", "Node.js"],
    image: "/projects/cyted.jpeg",
    slug: "cyted-ai-visibility",
    date: "August 2026",
  },
  {
    number: "02",
    title: "Talora — AI HR & Recruitment Platform",
    category: "Full Stack · AI",
    description:
      "An AI-assisted HR and recruitment platform connecting candidates, HR, employees, and admins across hiring, ATS analysis, interviews, payroll, OKRs, and projects — with multi-provider AI as an intelligence layer.",
    tags: ["Next.js", "Express", "MongoDB", "Gemini", "Groq", "Socket.IO"],
    image: "/projects/talora.jpg",
    slug: "talora-hr-platform",
    date: "August 2026",
  },
  {
    number: "03",
    title: "Workpunkt — Student SaaS",
    category: "Technical Leadership",
    description:
      "Project lead and engineering manager on a production student management SaaS. Drove architecture decisions, sprint planning, code reviews, and hands-on development across a 2000+ commit codebase.",
    tags: ["Next.js", "PostgreSQL", "Prisma", "Docker", "Project Lead"],
    image: "/projects/workpunkt.jpeg",
    slug: "workpunkt-saas",
    date: "June 2026",
  },
  {
    number: "04",
    title: "Influmojo — Creator Marketplace",
    category: "Mobile & Web",
    description:
      "Full-stack brand–influencer marketplace for web and mobile with real-time chat, campaign management, and secure payment flows. Delivered on both Next.js and React Native simultaneously.",
    tags: ["Next.js", "React Native", "Socket.IO", "Prisma"],
    image: "/projects/influmojo.jpeg",
    slug: "influmojo-marketplace",
    date: "April 2026",
  },
];

function ProjectRow({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const isEven = index % 2 === 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`group grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-16 lg:py-24 border-b border-foreground/10 last:border-b-0 transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      {/* Image — alternates left / right */}
      <div
        className={`relative w-full aspect-video overflow-hidden rounded-2xl border border-foreground/10 group-hover:border-foreground/30 transition-all duration-500 shadow-lg ${
          isEven ? "lg:order-last" : ""
        }`}
      >
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        {/* Category badge */}
        <span className="absolute top-4 left-4 px-3 py-1 text-xs font-mono bg-background/80 backdrop-blur-md rounded-full border border-foreground/10">
          {project.category}
        </span>
        {/* Date badge */}
        <span className="absolute top-4 right-4 px-3 py-1 text-xs font-mono text-muted-foreground bg-background/80 backdrop-blur-md rounded-full border border-foreground/10">
          {project.date}
        </span>
      </div>

      {/* Text content */}
      <div className="space-y-6">
        <span className="font-mono text-xs text-muted-foreground block">
          {project.number} / {String(projects.length).padStart(2, "0")}
        </span>

        <h3 className="text-3xl lg:text-[2.6rem] font-display leading-tight tracking-tight group-hover:translate-x-1 transition-transform duration-500">
          {project.title}
        </h3>

        <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-mono bg-foreground/5 border border-foreground/10 rounded-md text-foreground/80"
            >
              {tag}
            </span>
          ))}
        </div>

        <Link
          href={`/blogs/${project.slug}`}
          className="inline-flex items-center gap-2 text-sm font-medium group/link pt-2 hover:gap-3 transition-all"
        >
          <span>Read Case Study</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </Link>
      </div>
    </div>
  );
}

export function FeaturedProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      aria-label="Featured projects"
      className="relative py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div
          className={`mb-4 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Selected Work
          </span>

          <div className="flex items-end justify-between gap-4 flex-wrap border-b border-foreground/10 pb-8">
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
              My featured
              <br />
              <span className="text-muted-foreground">projects</span>
            </h2>

            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium border border-foreground/20 rounded-full hover:bg-foreground/5 transition-all shrink-0 mb-1"
            >
              View all projects
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Project rows */}
        <div>
          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-16 flex items-center justify-center transition-all duration-700 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:bg-foreground/90 transition-all text-sm group"
          >
            <span>See all {projects.length}+ projects</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
