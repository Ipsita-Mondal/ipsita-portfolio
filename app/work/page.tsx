import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';

export const metadata: Metadata = {
  title: 'Work & Projects | Ipsita Mondal',
  description: 'Explore selected engineering projects, AI platforms, HR systems, and full-stack applications built by Ipsita Mondal.',
};

const allProjects = [
  {
    slug: 'cyted-ai-visibility',
    number: '01',
    title: 'Cyted - AI Visibility Platform',
    category: 'AI & LLMs',
    description: 'An AI Visibility platform evaluating brand presence across multiple LLMs using configurable buyer-intent prompts.',
    tags: ['React', 'Next.js', 'LLMs', 'OpenAI', 'Claude', 'Node.js'],
    image: '/projects/cyted.jpeg',
    date: 'August 2026',
    featured: true,
  },
  {
    slug: 'talora-hr-platform',
    number: '02',
    title: 'Talora — AI HR & Recruitment',
    category: 'Full Stack · AI',
    description: 'AI-assisted HR and recruitment platform spanning job discovery, ATS analysis, interviews, hiring approval, payroll, OKRs, and project collaboration.',
    tags: ['Next.js', 'Express', 'MongoDB', 'Gemini', 'Groq', 'Cohere', 'Socket.IO'],
    image: '/projects/talora.jpg',
    date: 'August 2026',
    featured: true,
  },
  {
    slug: 'workpunkt-saas',
    number: '03',
    title: 'Workpunkt Student SaaS',
    category: 'Technical Leadership',
    description: 'Led as project lead and engineering manager on a production student management SaaS — driving architecture, sprint planning, code reviews, and hands-on development across a 2000+ commit repo.',
    tags: ['Next.js', 'PostgreSQL', 'Prisma', 'Docker', 'Project Lead'],
    image: '/projects/workpunkt.jpeg',
    date: 'June 2026',
    featured: true,
  },
  {
    slug: 'influmojo-marketplace',
    number: '04',
    title: 'Influmojo Marketplace',
    category: 'Mobile & Web',
    description: 'Full-stack brand–influencer marketplace for web & mobile with real-time chat, campaign management, and secure payments.',
    tags: ['Next.js', 'React Native', 'Socket.IO', 'Prisma'],
    image: '/projects/influmojo.jpeg',
    date: 'April 2026',
    featured: true,
  },
  {
    slug: 'svs-food-platform',
    number: '05',
    title: 'SVS Food — Food-Tech Operations',
    category: 'Food-Tech · Mobile',
    description: 'Worked on the engineering layer behind a multi-surface food-tech ecosystem. Built ArcFace attendance, DigiLocker verification, WhatsApp messaging, support ticketing, and marketing broadcasts across React Native, Fastify, and GCP.',
    tags: ['React Native', 'Expo', 'Fastify', 'PostgreSQL', 'Prisma', 'WhatsApp API'],
    image: '/projects/svsfood.jpg',
    date: 'August 2026',
    featured: false,
    href: 'https://svsfood.com/',
  },
  {
    slug: 'delhi-wala-halwai',
    number: '06',
    title: 'Delhi Wala Halwai',
    category: 'E-Commerce',
    description: 'Full-stack e-commerce platform for a traditional sweets & savouries brand — product catalogues, cart, Google auth, and order flows built with Next.js and MongoDB.',
    tags: ['Next.js', 'MongoDB', 'TypeScript', 'TailwindCSS'],
    image: '/projects/delhiwalahalwai.png',
    date: 'August 2025',
    featured: false,
    href: 'https://www.delhiwalahalwai.com/',
  },
  {
    slug: 'vanik-ai',
    number: '07',
    title: 'Vanik Agricultural AI',
    category: 'AI & LLMs',
    description: 'Agricultural AI platform utilizing RAG capabilities, vector embeddings, and voice interaction.',
    tags: ['LLMs', 'LangChain', 'RAG', 'Vector Embeddings'],
    image: '/projects/vanik.png',
    date: 'June 2025',
    featured: false,
  },
  {
    slug: 'citycare-dashboard',
    number: '08',
    title: 'CityCare Dashboard',
    category: 'Full Stack',
    description: 'Healthcare management dashboard digitalizing patient flow and hospital workflows.',
    tags: ['Next.js', 'PostgreSQL', 'Node.js', 'TailwindCSS'],
    image: '/projects/workpunkt.jpeg',
    date: 'March 2025',
    featured: false,
  },
];

export default function WorkPage() {
  return (
    <main className="relative min-h-screen noise-overlay bg-background text-foreground">
      <Navigation />

      {/* Page Header */}
      <section className="relative pt-32 lg:pt-44 pb-16 border-b border-foreground/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono bg-foreground/5 border border-foreground/10 rounded-full mb-6 text-muted-foreground">
              <Sparkles className="w-3.5 h-3.5" />
              Portfolio Showcase
            </span>
            <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-6">
              Selected Work & <br />
              <span className="text-muted-foreground">Engineering Projects</span>
            </h1>
            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed">
              A collection of production applications, high-throughput microservices, and AI-driven platforms built with modern technology stacks.
            </p>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-12 border-t border-foreground/10">
            <div>
              <span className="text-4xl lg:text-5xl font-display">8+</span>
              <p className="text-xs font-mono text-muted-foreground mt-1 uppercase tracking-wider">Featured Projects</p>
            </div>
            <div>
              <span className="text-4xl lg:text-5xl font-display">100%</span>
              <p className="text-xs font-mono text-muted-foreground mt-1 uppercase tracking-wider">Production Grade</p>
            </div>
            <div>
              <span className="text-4xl lg:text-5xl font-display">&lt;10ms</span>
              <p className="text-xs font-mono text-muted-foreground mt-1 uppercase tracking-wider">Low-Latency Workflows</p>
            </div>
            <div>
              <span className="text-4xl lg:text-5xl font-display">Full-Stack</span>
              <p className="text-xs font-mono text-muted-foreground mt-1 uppercase tracking-wider">Web, Mobile & AI</p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {allProjects.map((project) => (
              <div
                key={project.slug}
                className="group relative flex flex-col bg-foreground/5 border border-foreground/10 rounded-3xl overflow-hidden hover:border-foreground/30 transition-all duration-500 hover:-translate-y-1"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-foreground/10 bg-background/50">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-mono bg-background/80 backdrop-blur-md rounded-full border border-foreground/10">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 text-xs font-mono text-muted-foreground bg-background/80 backdrop-blur-md rounded-full border border-foreground/10">
                      {project.date}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 lg:p-10 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="font-mono text-xs text-muted-foreground">{project.number}</span>
                    </div>
                    <h2 className="text-2xl lg:text-3xl font-display mb-4 group-hover:text-muted-foreground transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs font-mono bg-foreground/5 border border-foreground/10 rounded-md text-foreground/80"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action */}
                    <div className="flex flex-wrap items-center gap-5">
                      <Link
                        href={`/blogs/${project.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-medium hover:gap-3 transition-all text-foreground group/link"
                      >
                        <span>Read Case Study</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </Link>
                      {'href' in project && project.href && (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span>Visit site</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 border-t border-foreground/10 bg-foreground/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
          <h2 className="text-3xl lg:text-5xl font-display mb-6">Have a project in mind?</h2>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8 text-lg">
            Let&apos;s build something extraordinary together. From architectural design to production deployment.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-medium rounded-full hover:bg-foreground/90 transition-all text-sm"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
