import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Frequently asked questions about working with Avi Srivastava — timelines, tech stack, services, and collaboration.',
};

const faqs = [
  {
    question: 'What kind of projects do you take on?',
    answer:
      'I focus on full-stack web apps, AI-integrated platforms, real-time systems, and polished product UIs. Typical work includes SaaS products, trading dashboards, marketplaces, and performance-critical backends.',
  },
  {
    question: 'What is your typical tech stack?',
    answer:
      'Frontend with Next.js, React, and TailwindCSS. Backend with Node.js or Go. Databases with PostgreSQL and Prisma. Cloud delivery via Docker, Kubernetes, AWS, and Vercel when needed.',
  },
  {
    question: 'How long does a project usually take?',
    answer:
      'Landing pages are often around 2 weeks. Full websites typically take 3–5 weeks. Larger product builds depend on scope, integrations, and iteration cycles — we define milestones up front.',
  },
  {
    question: 'Do you work with startups and established teams?',
    answer:
      'Yes. I collaborate with early-stage founders who need end-to-end ownership, as well as product teams that need a specialist for architecture, performance, or feature delivery.',
  },
  {
    question: 'Can you help after launch?',
    answer:
      'Absolutely. I can support iteration, performance tuning, observability, and feature expansion after the initial release.',
  },
  {
    question: 'How do we get started?',
    answer:
      'Reach out through the contact page with a short brief — goals, timeline, and any constraints. We’ll align on scope and next steps from there.',
  },
];

export default function FaqPage() {
  return (
    <main className="relative min-h-screen noise-overlay bg-background text-foreground">
      <Navigation />

      <section className="relative pt-32 lg:pt-44 pb-16 border-b border-foreground/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              FAQ
            </span>
            <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-6">
              Common Questions
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              Quick answers about process, stack, and how collaborations usually work.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <div className="divide-y divide-foreground/10">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group py-8"
                open={index === 0}
              >
                <summary className="cursor-pointer list-none flex items-start justify-between gap-6">
                  <h2 className="text-xl lg:text-2xl font-display pr-4">{faq.question}</h2>
                  <span className="font-mono text-sm text-muted-foreground mt-1 shrink-0 group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-foreground/10 bg-foreground/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl lg:text-5xl font-display mb-6">Still have a question?</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8 text-lg">
            Send a note and I&apos;ll get back with a clear next step.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:bg-foreground/90 transition-all text-sm"
          >
            <span>Contact me</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
