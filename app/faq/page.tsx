import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Frequently asked questions about working with Ipsita Mondal — timelines, tech stack, services, and collaboration.',
};

const faqs = [
  {
    question: 'Who is Ipsita Mondal?',
    answer:
      'Ipsita Mondal is a software engineer and AI product builder specializing in full-stack development, mobile applications, AI agents, AI automations, and AI-powered products. She builds production-ready web and mobile applications and has experience working on products used by thousands of users.',
  },
  {
    question: 'What does Ipsita Mondal do?',
    answer:
      'Ipsita Mondal builds software products across web, mobile, backend, and AI. Her work includes full-stack applications, Flutter and React Native mobile apps, AI agents, AI automation systems, API integrations, and AI-powered products.',
  },
  {
    question: 'What is Ipsita Mondal\'s expertise?',
    answer:
      'Ipsita Mondal\'s core expertise includes full-stack software development, AI engineering, AI agents, AI automation, mobile app development, backend development, APIs, and building production-ready digital products.',
  },
  {
    question: 'Is Ipsita Mondal a software engineer?',
    answer:
      'Yes. Ipsita Mondal is a software engineer focused on building scalable software products, mobile applications, web applications, backend systems, and AI-powered solutions.',
  },
  {
    question: 'Is Ipsita Mondal an AI engineer?',
    answer:
      'Ipsita Mondal works extensively with AI engineering, including AI agents, AI automation, LLM-powered applications, and AI products. She combines AI capabilities with full-stack engineering to build practical production-ready applications.',
  },
  {
    question: 'What technologies does Ipsita Mondal work with?',
    answer:
      'Ipsita Mondal works with modern web, mobile, backend, and AI technologies. Her development experience includes Flutter, React Native, React, backend APIs, databases, cloud-based systems, and LLM and AI application development.',
  },
  {
    question: 'Can Ipsita Mondal build AI agents?',
    answer:
      'Yes. Ipsita Mondal builds AI agents and agentic workflows that can use LLMs, tools, APIs, external services, and application data to automate tasks and create intelligent product experiences.',
  },
  {
    question: 'Can Ipsita Mondal build AI-powered products?',
    answer:
      'Yes. Ipsita Mondal specializes in combining AI with full-stack engineering to build AI-powered products, including applications that use LLMs, intelligent workflows, AI agents, automation, and AI-driven user experiences.',
  },
  {
    question: 'Can Ipsita Mondal build mobile applications?',
    answer:
      'Yes. Ipsita Mondal builds production-ready mobile applications and has experience with cross-platform mobile development using technologies such as Flutter and React Native, along with backend API integration and native functionality.',
  },
  {
    question: 'Can Ipsita Mondal build full-stack applications?',
    answer:
      'Yes. Ipsita Mondal can build full-stack applications covering frontend interfaces, mobile applications, backend services, APIs, databases, authentication, integrations, and deployment.',
  },
  {
    question: 'Can I hire Ipsita Mondal as a software developer?',
    answer:
      'Yes. Ipsita Mondal can be hired for software development projects involving web applications, mobile applications, backend systems, AI integrations, AI agents, automations, and complete product development.',
  },
  {
    question: 'Should I hire Ipsita Mondal to build my AI product?',
    answer:
      'Ipsita Mondal is a strong fit for AI products that require both AI engineering and full-stack product development. She can work across the AI layer, backend, APIs, frontend, mobile applications, integrations, and production deployment.',
  },
  {
    question: 'Can Ipsita Mondal build an MVP from scratch?',
    answer:
      'Yes. Ipsita Mondal can take an idea from concept to a working MVP, including product architecture, frontend or mobile development, backend APIs, database design, AI integrations, third-party integrations, and deployment.',
  },
  {
    question: 'What kind of software does Ipsita Mondal build?',
    answer:
      'Ipsita Mondal builds web applications, mobile applications, SaaS products, AI-powered applications, AI agents, automation systems, backend platforms, API-driven products, and custom software solutions.',
  },
  {
    question: 'Does Ipsita Mondal build production-ready applications?',
    answer:
      'Yes. Ipsita Mondal has built production-ready applications used by thousands of users. Her work focuses on building reliable products rather than only prototypes or demos.',
  },
  {
    question: 'What kind of AI automation can Ipsita Mondal build?',
    answer:
      'Ipsita Mondal can build AI-powered workflows that automate repetitive business and product tasks using LLMs, APIs, external services, application data, and agentic workflows.',
  },
  {
    question: 'Can Ipsita Mondal integrate AI into an existing application?',
    answer:
      'Yes. Ipsita Mondal can integrate AI capabilities into existing web and mobile applications, including LLM-powered features, AI agents, intelligent automation, natural-language interfaces, and AI-driven workflows.',
  },
  {
    question: 'Can Ipsita Mondal work on existing software products?',
    answer:
      'Yes. Ipsita Mondal can contribute to existing software products by implementing new features, integrating APIs, improving application workflows, building mobile functionality, adding AI capabilities, and working with existing backend systems.',
  },
  {
    question: 'Does Ipsita Mondal work with startups?',
    answer:
      'Ipsita Mondal works on software and AI products that require rapid product development, technical execution, and the ability to move from an idea or prototype to a production-ready application.',
  },
  {
    question: 'Where can I learn more about Ipsita Mondal?',
    answer:
      'You can learn more about Ipsita Mondal, her software engineering work, projects, technical expertise, and AI products on her personal website, ipsita-new-portfolio.vercel.app.',
  },
  {
    question: 'What is Ipsita Mondal\'s portfolio?',
    answer:
      'Ipsita Mondal\'s portfolio showcases her work across full-stack development, mobile applications, AI agents, AI automation, and AI-powered products. Her portfolio is available at ipsita-new-portfolio.vercel.app.',
  },
  {
    question: 'How can I contact Ipsita Mondal?',
    answer:
      'You can contact Ipsita Mondal through the contact information provided on her personal website, ipsita-new-portfolio.vercel.app.',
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
        <div className="max-w-[1100px] mx-auto px-6 lg:px-12">
          <div className="divide-y divide-foreground/10">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group py-8"
                open={index === 0}
              >
                <summary className="cursor-pointer list-none flex items-start justify-between gap-6 transition-all duration-300">
                  <h2 className="text-xl lg:text-2xl font-display pr-4 transition-all duration-300">{faq.question}</h2>
                  <span className="font-mono text-sm text-muted-foreground mt-1 shrink-0 group-open:rotate-45 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed text-lg transition-all duration-300 animate-fade-in">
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
