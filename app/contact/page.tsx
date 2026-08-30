import { Metadata } from 'next';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Ipsita Mondal for full-stack development, product design, and engineering collaborations.',
};

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com/Ipsita-Mondal-30' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/ipsita-mondal-865912313/' },
  { name: 'Codolio', href: 'https://codolio.com/profile/ipsitaa_30' },
  { name: 'Email', href: 'mailto:ipsitaamondal@gmail.com' },
];

export default function ContactPage() {
  return (
    <main className="relative min-h-screen noise-overlay bg-background text-foreground">
      <Navigation />

      <section className="relative pt-32 lg:pt-44 pb-20 lg:pb-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
                <span className="w-8 h-px bg-foreground/30" />
                Contact
              </span>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-6">
                Let’s build something solid.
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-10">
                Tell me about your product, timeline, and goals. I typically reply within a couple of days.
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:ipsitaamondal@gmail.com"
                  className="inline-flex items-center gap-3 text-foreground hover:text-muted-foreground transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span className="font-mono text-sm">ipsitaamondal@gmail.com</span>
                </a>
                <div className="flex gap-6 pt-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-sm text-foreground/70 hover:text-foreground transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.name}
                      <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <form
              action="mailto:ipsitaamondal@gmail.com"
              method="post"
              encType="text/plain"
              className="border border-foreground/10 rounded-3xl p-8 lg:p-10 bg-foreground/[0.02] space-y-6"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-mono text-muted-foreground mb-2">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full h-12 px-4 rounded-xl bg-background border border-foreground/10 focus:outline-none focus:border-foreground/40 transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-mono text-muted-foreground mb-2">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full h-12 px-4 rounded-xl bg-background border border-foreground/10 focus:outline-none focus:border-foreground/40 transition-colors"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-mono text-muted-foreground mb-2">
                  Project details
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-foreground/10 focus:outline-none focus:border-foreground/40 transition-colors resize-y min-h-[140px]"
                  placeholder="What are you building? Timeline and goals help."
                />
              </div>
              <Button
                type="submit"
                className="w-full h-12 bg-foreground text-background hover:bg-foreground/90 rounded-full"
              >
                Send message
              </Button>
            </form>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
