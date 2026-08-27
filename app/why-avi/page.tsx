import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Check, X, Zap, Shield, Clock, Star, Users, Code2 } from 'lucide-react';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';

export const metadata: Metadata = {
  title: 'Why Hire Avi Over Upwork, Fiverr & Freelancers | Avi Srivastava',
  description:
    'Why Avi Srivastava is better than hiring freelancers from Upwork, Fiverr, Toptal, or Freelancer.com. Direct access, no platform fees, senior full-stack engineering, and faster delivery.',
  keywords: [
    'hire developer instead of Upwork',
    'better than Upwork freelancer',
    'alternative to Fiverr developer',
    'Toptal alternative',
    'hire full-stack developer directly',
    'Avi Srivastava vs Upwork',
    'Avi Srivastava vs Fiverr',
    'Avi vs freelancers',
    'best freelance developer alternative',
    'hire React Next.js developer',
    'senior developer without Upwork',
  ],
  openGraph: {
    title: 'Why Hire Avi Over Upwork, Fiverr & Freelancers',
    description:
      'Skip the platform fees, the bidding wars, and the uncertainty. Work directly with Avi — a senior full-stack engineer who ships production-grade code on time.',
    type: 'website',
  },
};

// ─── Data ──────────────────────────────────────────────────────────────────────

const comparisons = [
  {
    platform: 'Upwork',
    icon: '🟢',
    tagline: 'The race-to-the-bottom marketplace',
    pain_points: [
      'Up to 20% cut taken off every invoice',
      'Dozens of proposals from unvetted developers',
      'No accountability once the contract closes',
      'Time-zone mismatch and communication delays',
      'Hidden service fees on both sides',
    ],
    avi_wins: [
      '0% platform markup — you pay only for the work',
      'Direct Slack / email access, async-first',
      'Long-term accountability — I ship and maintain',
      'Async communication with daily updates',
      'Fixed or milestone pricing, no surprises',
    ],
  },
  {
    platform: 'Fiverr',
    icon: '🟢',
    tagline: 'Gig-economy quality at gig-economy depth',
    pain_points: [
      'Gig workers optimise for 5-star reviews, not outcomes',
      'No system design or architecture thinking',
      'Multiple back-and-forths to explain requirements',
      'Copy-paste code with no regard for maintainability',
      'Cookie-cutter solutions that don\'t scale',
    ],
    avi_wins: [
      'Deep system design from day one',
      'Clean, documented, production-grade code',
      'Requirements discovery built into every engagement',
      'Code you own completely — no black boxes',
      'Scalability baked in, not bolted on after',
    ],
  },
  {
    platform: 'Toptal',
    icon: '🔵',
    tagline: 'Elite talent — at elite price tags and timelines',
    pain_points: [
      'Premium fees that make small projects unviable',
      'Weeks-long matching and onboarding process',
      'Rotating talent pool — no relationship continuity',
      'Designed for enterprises, not fast-moving startups',
      'Contracts lock you in before you see the work',
    ],
    avi_wins: [
      'Senior-level engineering without the enterprise price',
      'Start within days, not weeks',
      'You work with Avi directly — always',
      'Startup-native, moves at startup speed',
      'Flexible engagement — weekly, milestone, or retainer',
    ],
  },
  {
    platform: 'Freelancer.com',
    icon: '🟡',
    tagline: 'Bidding wars and unpredictable quality',
    pain_points: [
      'Constant bidding wars drive quality down',
      'Difficult to vet genuine experience',
      'Disputes and refunds are a customer service nightmare',
      'Milestone releases held hostage by platform policies',
      'Developers juggling 10+ projects simultaneously',
    ],
    avi_wins: [
      'Focused engagement — your project is the priority',
      'Verified track record with real production systems',
      'Direct payment, no disputes or platform middlemen',
      'Clear milestones with working demos at each stage',
      'Dedicated bandwidth — not split across dozens of clients',
    ],
  },
  {
    platform: 'GitHub (Developer Search)',
    icon: '⚫',
    tagline: 'Finding someone on GitHub is a cold-start problem',
    pain_points: [
      'No context on availability, pricing, or work style',
      'Open-source activity ≠ commercial delivery experience',
      'No structured way to scope or contract work',
      'Risk of someone who\'s great at side projects, not products',
      'Zero accountability structure',
    ],
    avi_wins: [
      'Clear pricing, availability, and engagement models',
      'Commercial production experience across 8+ shipped products',
      'Structured scoping call → proposal → delivery',
      'Products built for real users, not just personal projects',
      'Contractual accountability end-to-end',
    ],
  },
];

const differentiators = [
  {
    icon: Zap,
    title: 'Ships fast, ships right',
    description:
      'Production code in days, not months. I\'ve shipped SaaS platforms, AI tools, and high-performance trading systems with tight deadlines — and they\'re all still running.',
  },
  {
    icon: Code2,
    title: 'Full-stack depth, not breadth',
    description:
      'Frontend, backend, infrastructure, and AI — all under one roof. No hand-offs to a "backend guy" or a "DevOps person." One engineer, complete ownership.',
  },
  {
    icon: Shield,
    title: 'No platform risk',
    description:
      'Your IP is yours. No code sitting behind a platform\'s escrow. No risk of the freelancer disappearing after a dispute. Direct contracts, direct accountability.',
  },
  {
    icon: Clock,
    title: 'Async-first, always available',
    description:
      'Daily progress updates, async Slack communication, and structured check-ins. You\'re never in the dark about where your project stands.',
  },
  {
    icon: Users,
    title: 'Startup DNA',
    description:
      'Built products from 0→1 across AI, fintech, edtech, and marketplace verticals. I understand the pressure of shipping, iterating, and pivoting quickly.',
  },
  {
    icon: Star,
    title: 'You talk to the engineer',
    description:
      'No account manager, no sales rep, no project coordinator. You talk directly to the person writing the code — which means faster decisions and zero miscommunication.',
  },
];

const stats = [
  { value: '8+', label: 'Production projects shipped' },
  { value: '0%', label: 'Platform cut on your invoice' },
  { value: '<48h', label: 'Typical scoping turnaround' },
  { value: '4+', label: 'Years engineering experience' },
];

// ─── Page ──────────────────────────────────────────────────────────────────────

export default function WhyAviPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground noise-overlay">
      <Navigation />

      {/* ── Hero ── */}
      <section className="relative pt-36 lg:pt-48 pb-20 border-b border-foreground/10 overflow-hidden">
        {/* Grid backdrop */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          {[...Array(8)].map((_, i) => (
            <div key={`h-${i}`} className="absolute h-px bg-foreground/20" style={{ top: `${12.5 * (i + 1)}%`, left: 0, right: 0 }} />
          ))}
          {[...Array(12)].map((_, i) => (
            <div key={`v-${i}`} className="absolute w-px bg-foreground/20" style={{ left: `${8.33 * (i + 1)}%`, top: 0, bottom: 0 }} />
          ))}
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-8">
            <span className="w-8 h-px bg-foreground/30" />
            AviCodes vs The Rest
          </span>

          <h1 className="text-[clamp(2.4rem,7vw,5.5rem)] font-display leading-[1.0] tracking-tight mb-8 max-w-4xl">
            Why hire Avi instead of a
            <br />
            <span className="text-muted-foreground">freelancer from Upwork or Fiverr?</span>
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mb-12">
            Upwork, Fiverr, Toptal, and Freelancer.com exist to fill a gap. But working with a dedicated senior
            engineer directly — someone with a proven track record of shipping production systems — is simply better.
            Better quality, better communication, better outcomes, and no platform taking a cut.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 border-t border-foreground/10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl lg:text-5xl font-display mb-1">{stat.value}</p>
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Avi is better — differentiators ── */}
      <section className="py-20 lg:py-32 border-b border-foreground/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              The difference
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
              What makes Avi
              <br />
              <span className="text-muted-foreground">stand apart</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="p-8 bg-foreground/[0.03] border border-foreground/10 rounded-2xl hover:border-foreground/25 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-foreground/5 border border-foreground/10 flex items-center justify-center mb-6 group-hover:bg-foreground group-hover:text-background transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-display mb-3">{d.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{d.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Head-to-head comparisons ── */}
      <section className="py-20 lg:py-32 border-b border-foreground/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Head to head
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
              Avi vs the platforms
            </h2>
          </div>

          <div className="space-y-8">
            {comparisons.map((c, i) => (
              <div
                key={c.platform}
                className="border border-foreground/10 rounded-3xl overflow-hidden"
              >
                {/* Header */}
                <div className="px-8 py-6 bg-foreground/[0.02] border-b border-foreground/10 flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{c.icon}</span>
                    <div>
                      <h3 className="text-2xl font-display">
                        Avi vs <span className="text-muted-foreground">{c.platform}</span>
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">{c.tagline}</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground bg-foreground/5 px-3 py-1 rounded-full border border-foreground/10">
                    {String(i + 1).padStart(2, '0')} / {String(comparisons.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Grid */}
                <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-foreground/10">
                  {/* Pain points col */}
                  <div className="p-8">
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-6 flex items-center gap-2">
                      <X className="w-3.5 h-3.5 text-destructive-foreground opacity-60" />
                      {c.platform} problems
                    </p>
                    <ul className="space-y-4">
                      {c.pain_points.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <X className="w-4 h-4 mt-0.5 shrink-0 opacity-40" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Avi wins col */}
                  <div className="p-8 bg-foreground/[0.015]">
                    <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-6 flex items-center gap-2">
                      <Check className="w-3.5 h-3.5" />
                      Working with Avi
                    </p>
                    <ul className="space-y-4">
                      {c.avi_wins.map((win) => (
                        <li key={win} className="flex items-start gap-3 text-sm">
                          <Check className="w-4 h-4 mt-0.5 shrink-0 text-foreground" />
                          {win}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Long-form SEO copy ── */}
      <section className="py-20 lg:py-32 border-b border-foreground/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24">
            <div>
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                <span className="w-8 h-px bg-foreground/30" />
                The honest take
              </span>
              <h2 className="text-3xl lg:text-5xl font-display tracking-tight lg:sticky lg:top-32">
                Why Avi is better than most
                <span className="text-muted-foreground"> freelancers online</span>
              </h2>
            </div>

            <div className="prose prose-neutral max-w-none text-muted-foreground leading-relaxed space-y-8 [&_strong]:text-foreground [&_strong]:font-semibold">
              <p>
                Let's be direct: <strong>Avi is better than the average freelancer you'll find on Upwork or Fiverr</strong> —
                not because of ego, but because of structure, experience, and accountability. The platforms themselves
                aren't the problem. The race-to-the-bottom dynamics they create are.
              </p>
              <p>
                When you post a project on Upwork, you get 40 proposals in 24 hours. Developers from low-cost regions
                underbid to win, then under-deliver because the economics don't support quality work. You spend more
                time managing the engagement than you save. <strong>Avi charges fairly, delivers reliably, and doesn't
                disappear after the contract closes.</strong>
              </p>
              <p>
                Fiverr is even more extreme. Gig workers are optimised for repeat 5-star reviews, not for shipping
                systems that survive production traffic. A $200 gig might get you a working prototype, but it won't
                get you clean architecture, test coverage, or code that a second developer can maintain.{' '}
                <strong>Avi builds things that are meant to last.</strong>
              </p>
              <p>
                Toptal is genuinely elite — but it's priced for enterprises that can afford six-figure engagements
                and multi-week onboarding processes. If you're a startup or a growth-stage company, you need
                <strong> senior engineering quality at startup pricing</strong>, with a developer who can move as fast
                as you do. That's exactly where Avi operates.
              </p>
              <p>
                Freelancer.com and GitHub profiles are essentially cold outreach. You have no accountability
                structure, no formal scoping process, and no guarantee that the person you're talking to
                has shipped anything comparable to what you need. <strong>Avi has built and shipped 8+ production
                systems</strong> — AI platforms, distributed trading infrastructure, SaaS applications, and
                real-time marketplaces — all available to review.
              </p>
              <p>
                The single biggest advantage of working directly with Avi rather than through any platform:
                <strong> you talk to the engineer, every time.</strong> No account manager filtering your feedback.
                No project coordinator adding latency to decisions. Direct communication means faster iteration,
                better context retention, and a product that actually reflects what you want.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Social proof / projects ── */}
      <section className="py-20 lg:py-32 border-b border-foreground/10 bg-foreground/[0.015]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Proof, not promises
            </span>
            <h2 className="text-4xl lg:text-5xl font-display tracking-tight">
              Real work. Real production.
            </h2>
            <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
              Every project on this list is live, shipped, and maintained. Not a Dribbble mockup. Not a tutorial clone.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Cyted — AI Visibility Platform', category: 'AI & LLMs', slug: 'cyted-ai-visibility', img: '/projects/cyted.jpeg' },
              { title: 'StockFlow — Trading Platform', category: 'High Performance', slug: 'stockflow-trading-platform', img: '/projects/stockflow.jpeg' },
              { title: 'Workpunkt — Student SaaS', category: 'Full Stack', slug: 'workpunkt-saas', img: '/projects/workpunkt.jpeg' },
              { title: 'Influmojo — Creator Marketplace', category: 'Mobile & Web', slug: 'influmojo-marketplace', img: '/projects/influmojo.jpeg' },
              { title: 'Sapphire Broking Systems', category: 'Fintech', slug: 'sapphire-broking-systems', img: '/projects/sapphire.png' },
              { title: 'Vanik Agricultural AI', category: 'AI & LLMs', slug: 'vanik-ai', img: '/projects/cyted.jpeg' },
            ].map((project) => (
              <Link
                key={project.slug}
                href={`/blogs/${project.slug}`}
                className="group relative aspect-video overflow-hidden rounded-2xl border border-foreground/10 hover:border-foreground/30 transition-all duration-500"
              >
                <Image
                  src={project.img}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-xs font-mono text-muted-foreground block mb-1">{project.category}</span>
                  <h3 className="text-base font-display text-foreground">{project.title}</h3>
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:bg-foreground/90 transition-all text-sm group"
            >
              View all projects
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 lg:py-36">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-8">
            <span className="w-8 h-px bg-foreground/30" />
            Ready to skip the platforms?
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-6">
            Let's build something
            <br />
            <span className="text-muted-foreground">worth shipping.</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto mb-10">
            No bidding. No fees. No middlemen. Just great engineering, direct communication, and results you can deploy.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:bg-foreground/90 transition-all text-sm group"
            >
              Start a conversation
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 px-8 py-4 border border-foreground/20 rounded-full hover:bg-foreground/5 transition-all text-sm"
            >
              See my work first
            </Link>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
