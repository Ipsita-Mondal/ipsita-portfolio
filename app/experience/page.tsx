import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';

export const metadata: Metadata = {
  title: 'Experience',
  description:
    'Work experience of Ipsita Mondal — full-stack roles across AI platforms, food-tech systems, and production SaaS.',
};

const experiences = [
  {
    number: '01',
    role: 'AI Workflow Developer',
    company: 'AvyuktaVerseAi',
    period: 'Aug 2026 – Nov 2026',
    highlights: [
      'Built AI-based automation workflows using Microsoft Power Platform.',
      'Designed intelligent process flows integrating LLMs with enterprise data sources.',
      'Delivered end-to-end AI-powered solutions for business process automation.',
    ],
  },
  {
    number: '02',
    role: 'SDE Intern',
    company: 'Polygnan',
    period: 'Aug 2026 – Sep 2026',
    highlights: [
      'Built the administrative layer of EYFI, transforming student registration and platform activity into a centralized operational dashboard.',
      'Implemented registration management, activity monitoring, and analytics for real-time visibility into platform operations.',
      'Designed administrative workflows that gave the team a single place to manage and oversee day-to-day platform activity.',
    ],
  },
  {
    number: '03',
    role: 'Full Stack Developer',
    company: 'Kaana AI Technologies',
    period: 'Dec 2025 – June 2026',
    highlights: [
      'Architected a scalable brand–influencer marketplace.',
      'Implemented modular backend services with RBAC and Exotel integrations.',
      'Designed AI-powered influencer matching and shipped Next.js + React Native apps.',
    ],
  },
  {
    number: '04',
    role: 'SDE Intern',
    company: 'SVS Food',
    period: 'July 2026 – August 2026',
    highlights: [
      'Built an ArcFace-powered employee attendance system with React Native, Android native modules, and Swift/iOS.',
      'Integrated DigiLocker identity verification into employee onboarding and authentication workflows.',
      'Implemented WhatsApp Business messaging, support ticketing, and marketing broadcasts across Fastify, PostgreSQL, and GCP.',
    ],
  },
];

export default function ExperiencePage() {
  return (
    <main className="relative min-h-screen noise-overlay bg-background text-foreground">
      <Navigation />

      <section className="relative pt-32 lg:pt-44 pb-16 border-b border-foreground/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Career
            </span>
            <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-6">
              Work Experience
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              Roles spanning AI platforms, fintech systems, and production SaaS — focused on
              scalable architecture and high-performance product delivery.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="space-y-0">
            {experiences.map((job) => (
              <article
                key={job.number}
                className="grid lg:grid-cols-[120px_1fr] gap-6 lg:gap-12 py-12 lg:py-16 border-b border-foreground/10"
              >
                <span className="font-display text-3xl text-muted-foreground/40">{job.number}</span>
                <div>
                  <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 mb-4">
                    <h2 className="text-3xl lg:text-4xl font-display">{job.role}</h2>
                    <span className="font-mono text-sm text-muted-foreground">{job.period}</span>
                  </div>
                  <p className="text-lg text-muted-foreground mb-8">{job.company}</p>
                  <ul className="space-y-3">
                    {job.highlights.map((item) => (
                      <li key={item} className="flex gap-3 text-foreground/80 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-foreground/40 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-t border-foreground/10 bg-foreground/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl lg:text-5xl font-display mb-6">Want to work together?</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8 text-lg">
            I&apos;m open to new projects and collaborations.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:bg-foreground/90 transition-all text-sm"
          >
            <span>Get in touch</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
