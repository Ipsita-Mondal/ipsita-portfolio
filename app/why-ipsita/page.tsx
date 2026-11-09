import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { Navigation } from '@/components/landing/navigation';
import { FooterSection } from '@/components/landing/footer-section';

export const metadata: Metadata = {
  title: 'Why Ipsita?',
  description:
    'Because your product doesn\'t need another pair of hands. It needs someone who can take the whole thing and make it work. Product thinking, full-stack execution, AI, mobile, technical writing and production ownership.',
};

const reasons = [
  {
    number: '01',
    title: "I don't just write code. I understand what we're building.",
    body: [
      'A surprising amount of software development starts like this: “We need a dashboard.”',
      'Okay. Why? Who uses it? What decision are they making? What data do they need? What happens after they click something? What happens when the API fails? What happens six months later when someone else has to maintain it?',
      'I care about those questions before I start writing components. Because a beautifully engineered solution to the wrong problem is still a beautifully engineered wrong problem.',
    ],
  },
  {
    number: '02',
    title: 'One engineer. The whole picture.',
    body: [
      'I work across the stack. Frontend. Backend. Mobile. Databases. APIs. AI. Infrastructure. Deployment.',
      'That doesn\'t mean I believe one person should do everything forever. It means that during the critical 0 → 1 stage, you don\'t need five people just to move one feature from an idea into production.',
      'I can understand the UI and the API behind it. I can design the database and consume it from the application. I can integrate the AI model and think about what happens when it gives an answer nobody expected. I can build the application and get it deployed.',
      'Less handoff. Less translation. More shipping.',
    ],
  },
  {
    number: '03',
    title: 'I have a healthy distrust of “it works on my machine.”',
    body: [
      'My definition of done isn\'t: looks good, works locally, screenshot sent to client.',
      'My definition is closer to: Built → Tested → Deployed → Observed → Used by someone who isn\'t me.',
      'I\'ve worked with production deployments, cloud infrastructure, databases, APIs, mobile builds and third-party integrations. Because eventually someone is going to press the button at 11:47 PM on a Friday. I\'d rather the system be prepared.',
    ],
  },
  {
    number: '04',
    title: 'I build for the ugly edge cases too.',
    body: [
      'The happy path is easy. User signs up. Payment succeeds. API responds. Everything is beautiful.',
      'Real products are less polite. The payment fails. The OTP expires. The user presses the button twice. The network disappears. The AI confidently says something completely ridiculous. The database gets a request it wasn\'t expecting. Someone opens the app on a device you didn\'t test.',
      'That\'s where engineering actually begins. I think about those cases while building, not after production teaches us about them.',
    ],
  },
  {
    number: '05',
    title: 'AI is a tool. Not a personality trait.',
    body: [
      'I work with AI because it can solve genuinely interesting problems. I\'ve worked on products involving LLMs, AI assistants, AI visibility, structured prompts and AI-driven workflows.',
      'But I\'m not putting “AI” on every button and calling it innovation.',
      'If an AI system is going into a product, I care about: context → instructions → model behaviour → structured output → validation → failure handling.',
      'A good AI feature isn\'t just “ask the chatbot anything.” It\'s a system designed to make the model useful without letting it confidently invent the entire company history.',
    ],
  },
  {
    number: '06',
    title: 'I care about the product after launch.',
    body: [
      'Some developers optimise for the moment the project gets delivered. I optimise for the moment someone else has to use it.',
      'That means understandable architecture, sensible database design, reusable components, predictable APIs, documented decisions, proper environment configuration, production deployment, and maintainable code.',
      'Because eventually I\'ll leave. The software shouldn\'t fall apart because I did.',
    ],
  },
  {
    number: '07',
    title: 'I move fast, but I don\'t confuse speed with chaos.',
    body: [
      'Fast development isn\'t “let\'s code everything today and figure out what it does tomorrow.” Fast development is knowing what not to build.',
      'I prefer: Scope → Build → Test → Ship → Learn → Iterate.',
      'Instead of: Scope → Scope again → Meeting → Another meeting → Figma → Meeting about Figma → Finally code.',
      'A focused product should reach working software quickly. Then reality gets a vote.',
    ],
  },
  {
    number: '08',
    title: 'I choose boring technology when boring technology wins.',
    body: [
      'I like new technology. I also like systems that don\'t wake me up at 3 AM.',
      'I\'ll use the right tool for the problem. Next.js. React. React Native. Node. PostgreSQL. Redis. Docker. Cloud infrastructure. AI APIs. And when something genuinely needs something different, I\'ll use something different.',
      'I don\'t believe a startup becomes more scalable because it has seventeen services and a Kubernetes cluster nobody understands. Sometimes the most advanced architecture is: this is simple, and it works.',
    ],
  },
  {
    number: '09',
    title: 'I can work with ambiguity.',
    body: [
      'Some of the most interesting projects don\'t arrive as a 47-page PRD with every edge case documented. They arrive as: “We have this problem. We think this might solve it. Can you build it?”',
      'That\'s normal. I\'ve worked on products where the requirements evolved while the product was being built.',
      'So I don\'t expect perfect specifications. I ask questions. I challenge assumptions. I make trade-offs. And when something changes, I adapt without treating the entire codebase like a house of cards.',
    ],
  },
  {
    number: '10',
    title: 'I don\'t disappear after sending the invoice.',
    body: [
      'Communication matters. You shouldn\'t need to wonder: is this person actually working on it?',
      'I prefer clear milestones, async updates and direct communication.',
      'You talk to me. Not an account manager. Not a salesperson who has to “check with the development team.” Not a mysterious Slack username that hasn\'t replied since Tuesday.',
      'The person building the product should understand the product.',
    ],
  },
  {
    number: '11',
    title: 'I\'ve built across very different problems.',
    body: [
      'AI visibility, LLM workflows, AI assistants and intelligent product features. Fintech trading systems, real-time workflows and financial dashboards. Brand–influencer marketplaces. Food-tech ordering, operations, attendance, communication and marketing. Education platforms and student management. SaaS dashboards, role-based systems and internal tools.',
      'Different industries. Different users. Different constraints. Same principle: understand the problem, design the system, ship the product.',
    ],
  },
  {
    number: '12',
    title: 'I don\'t try to make every project look like my portfolio.',
    body: [
      'Your product shouldn\'t look like “Ipsita built this.” It should look like “this is exactly what our users needed.”',
      'I don\'t force the same UI, architecture or technology onto every project. A food-tech platform has different constraints from an AI platform. A trading system has different constraints from a student-management product. A mobile application has different constraints from a marketing website.',
      'The problem determines the solution. Not the other way around.',
    ],
  },
  {
    number: '13',
    title: 'I can explain what I build.',
    body: [
      'Building the product is half the job. The other half is making sure people understand it.',
      'I write documentation, guides and articles that turn complex systems into something a non-engineer can follow. I\'ve led SEO and website content for a production SaaS, from keyword research in SEMrush to GA4 tracking to copy that ranks #1 on Google.',
      'Because a product nobody can find, or nobody understands, hasn\'t really shipped.',
    ],
  },
];

const youGet = [
  { title: 'Product thinking', text: 'Understand the problem before jumping into implementation.' },
  { title: 'Full-stack execution', text: 'Frontend, backend, database, APIs and integrations.' },
  { title: 'AI engineering', text: 'LLMs, assistants, structured prompting and AI-powered workflows.' },
  { title: 'Mobile', text: 'Cross-platform applications and native integrations when required.' },
  { title: 'Infrastructure', text: 'Docker, cloud deployment, databases, CI/CD and production systems.' },
  { title: 'Ownership', text: 'One person accountable from the first commit to production.' },
];

const proof = [
  { title: 'Cyted', line: 'AI visibility across multiple LLMs.', slug: 'cyted-ai-visibility', img: '/projects/cyted.jpeg' },
  { title: 'SVS Food', line: 'Food-tech operations and customer-facing systems.', slug: 'svs-food-platform', img: '/projects/svsfood.jpg' },
  { title: 'Influmojo', line: 'Brand–influencer marketplace and AI-assisted workflows.', slug: 'influmojo-marketplace', img: '/projects/influmojo.jpeg' },
  { title: 'Talora', line: 'Recruitment and HR workflows.', slug: 'talora-hr-platform', img: '/projects/talora.jpg' },
  { title: 'Workpunkt', line: 'Student management and AI-enabled education technology.', slug: 'workpunkt-saas', img: '/projects/workpunkt.jpeg' },
];

const writing = [
  { title: 'GEO explained', slug: 'geo-how-brands-get-found-in-chatgpt-gemini' },
  { title: 'What a Forward Deployed Engineer does', slug: 'what-does-a-forward-deployed-engineer-do' },
  { title: 'Cutting LLM costs', slug: 'llm-token-cost-optimisation' },
];

export default function WhyIpsitaPage() {
  return (
    <main className="relative min-h-screen bg-background text-foreground noise-overlay">
      <Navigation />

      <section className="relative pt-36 lg:pt-48 pb-20 border-b border-foreground/10">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-8">
            <span className="w-8 h-px bg-foreground/30" />
            Why Ipsita?
          </span>

          <h1 className="text-[clamp(2.2rem,5.5vw,4.4rem)] font-display leading-[1.05] tracking-tight mb-10">
            Because your product doesn&apos;t need another pair of hands.
            <span className="block text-muted-foreground mt-2">
              It needs someone who can take the whole thing and make it work.
            </span>
          </h1>

          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>There are plenty of developers who can build a page.</p>
            <p>There are plenty who can build an API.</p>
            <p>There are plenty who can connect a database.</p>
            <p>
              And, somewhere out there, there is probably someone who will tell you that your startup
              absolutely needs Kubernetes on day one.
            </p>
            <p className="text-foreground">I am not that person.</p>
            <p>
              I build products. From the first messy conversation to the moment something is running in
              production, I like owning the entire problem — product thinking, frontend, backend, AI,
              mobile, infrastructure, deployment, and the inevitable “why is this working locally?” moment.
            </p>
            <p>
              I&apos;ve worked across AI platforms, marketplaces, fintech, SaaS, education, food-tech and
              mobile products, building things that go beyond screenshots and actually have to work.
            </p>
          </div>

          <div className="mt-14 pt-10 border-t border-foreground/10">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground mb-6">
              The short version
            </p>
            <p className="text-2xl lg:text-3xl font-display leading-snug">
              Give me the problem.
              <br />
              I&apos;ll figure out the system.
              <br />
              Then I&apos;ll build it.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12 space-y-20 lg:space-y-28">
          {reasons.map((reason) => (
            <article key={reason.number} className="border-t border-foreground/10 pt-10">
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground/60 mb-4">
                {reason.number}
              </p>
              <h2 className="text-2xl lg:text-4xl font-display tracking-tight mb-8 leading-tight">
                {reason.title}
              </h2>
              <div className="space-y-5 text-base lg:text-lg text-muted-foreground leading-relaxed">
                {reason.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 lg:py-28 border-y border-foreground/10 bg-foreground/[0.02]">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-12">
          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground/60 mb-4">
            What you actually get
          </p>
          <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-4 max-w-2xl">
            Not just a developer. A product engineer who can stay with the problem.
          </h2>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {youGet.map((item) => (
              <div key={item.title}>
                <h3 className="text-lg font-display mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground/60 mb-4">
            The slightly uncomfortable truth
          </p>
          <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-8">
            You probably don&apos;t need more technology.
          </h2>
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>You probably don&apos;t need:</p>
            <ul className="space-y-2 font-mono text-sm text-foreground/70">
              <li>14 microservices</li>
              <li>Kubernetes on day one</li>
              <li>an AI chatbot because everyone has one</li>
              <li>three different databases</li>
              <li>a six-month “MVP”</li>
              <li>a dashboard with 46 graphs nobody looks at</li>
            </ul>
            <p className="text-foreground pt-4">You need the right product, built properly. That&apos;s the job.</p>
            <p>And yes, I&apos;m still learning. I don&apos;t pretend to know everything. Technology changes too quickly for that.</p>
            <p>
              Today it&apos;s one framework. Tomorrow it&apos;s another. The valuable skill isn&apos;t memorising every tool.
              It&apos;s being able to look at a new problem and say: “Okay. Let&apos;s figure this out.” Then actually
              figure it out.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28 border-y border-foreground/10 bg-foreground/[0.015]">
        <div className="max-w-[1100px] mx-auto px-6 lg:px-12">
          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground/60 mb-4">
            The proof is in the work
          </p>
          <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-4">
            Real work. Real production.
          </h2>
          <p className="text-muted-foreground max-w-xl mb-12">
            I&apos;ve built and contributed to production products across AI, fintech, marketplaces, SaaS,
            education and mobile — not just concepts sitting in a Figma file.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {proof.map((project) => (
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
                  <h3 className="text-base font-display text-foreground">{project.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{project.line}</p>
                </div>
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            And a lot of smaller things that don&apos;t need their own Netflix documentary.
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            Writing:{' '}
            {writing.map((post, i) => (
              <span key={post.slug}>
                {i > 0 && ' · '}
                <Link href={`/blogs/${post.slug}`} className="underline underline-offset-4 hover:text-foreground transition-colors">
                  {post.title}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>

      <section className="py-24 lg:py-36">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-muted-foreground/60 mb-4">
            So, Why Ipsita?
          </p>
          <h2 className="text-3xl lg:text-5xl font-display tracking-tight mb-8">
            Because I don&apos;t want to be the person you hire to write 500 lines of code.
          </h2>
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed mb-12">
            <p>
              I want to be the person you can hand a messy problem to and say: “We need this to exist.”
            </p>
            <p className="text-foreground">
              And my job is to figure out: what it should be → how it should work → how to build it →
              how to ship it → how to keep it working.
            </p>
            <p>No theatre. No unnecessary complexity. No disappearing act.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4">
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
              See the work
            </Link>
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
