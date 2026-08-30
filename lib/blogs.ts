export interface Blog {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  image: string;
  gallery?: string[];
  content: string;
}

export const blogs: Blog[] = [
  {
    slug: 'cyted-ai-visibility',
    title: 'Cyted: Building an AI Visibility & LLM Analytics Platform',
    description:
      'Designed and engineered an AI visibility platform that evaluates how brands are represented across multiple LLMs using configurable buyer-intent queries, structured response analysis, and competitor benchmarking.',
    date: 'August 2026',
    tags: [
      'Next.js',
      'React',
      'Node.js',
      'TypeScript',
      'LLMs',
      'OpenAI',
      'Claude',
      'Gemini',
      'Grok',
      'Mistral',
      'AI Engineering'
    ],
    image: '/projects/cyted.jpeg',
    content: `
## Overview

Cyted is an AI Visibility platform designed to answer a new category of analytics questions: **How does a brand appear when potential customers ask AI systems for recommendations?**

Instead of relying exclusively on traditional search rankings, the platform evaluates brand visibility, positioning, sentiment, and competitive presence across multiple Large Language Models.

I worked across the product architecture, AI integration layer, backend workflows, data processing, and frontend analytics experience.

## System Architecture

The platform is built around a pipeline that transforms a user's buyer-intent configuration into structured AI visibility data.

At a high level:

**Prompt Configuration → Query Orchestration → LLM Providers → Response Processing → Structured Analysis → Analytics Dashboard**

The architecture was designed around provider abstraction so that individual LLM integrations do not become tightly coupled to the rest of the application.

## Multi-LLM Orchestration

One of the core engineering challenges was querying multiple LLM providers while keeping the application responsive and resilient to provider-specific behavior.

The system supports providers including:

- OpenAI
- Anthropic Claude
- Google Gemini
- xAI Grok
- Mistral

Rather than implementing provider-specific logic throughout the application, LLM interactions are isolated behind a common abstraction layer.

This makes it easier to:

- Add new providers
- Handle provider-specific request formats
- Normalize responses
- Implement retries
- Handle failures independently
- Compare responses consistently

## Asynchronous Processing

LLM requests can have significantly different response times and API constraints.

The backend therefore treats LLM execution as an asynchronous workload rather than blocking a single request until every provider responds.

The workflow focuses on:

- Concurrent execution
- Provider-level failure handling
- Rate-limit awareness
- Response normalization
- Structured result storage
- Incremental processing

This allows the system to scale the number of prompts and providers without turning a single HTTP request into a long-running operation.

## Data Extraction & Analysis

Raw LLM responses are not directly useful for analytics.

The processing layer extracts structured information such as:

- Brand mentions
- Competitor mentions
- Relative positioning
- Sentiment
- Recommendation context
- Presence within AI-generated responses

This normalized data can then be used by the analytics layer instead of repeatedly parsing raw model output.

## Frontend Architecture

The frontend is built using Next.js and React with a focus on making complex AI-generated data understandable.

The dashboard translates large amounts of model output into:

- Visibility metrics
- Brand comparisons
- Prompt-level results
- Provider-level performance
- Historical trends
- Competitive insights

The key frontend challenge was not simply displaying AI responses, but designing an interface that allows users to identify actionable patterns quickly.

## Engineering Challenges

The most interesting engineering problems included:

- Designing a provider-agnostic LLM integration layer
- Coordinating concurrent external API requests
- Handling inconsistent model outputs
- Normalizing unstructured AI responses
- Managing rate limits and provider failures
- Designing analytics around semi-structured AI data
- Building a frontend that makes complex AI results easy to interpret

## Engineering Takeaway

Cyted pushed my engineering experience beyond simply integrating an LLM API.

The difficult part of AI products is often the system surrounding the model: orchestration, reliability, structured data extraction, observability, analytics, and product UX.

That architecture-first approach is what allows an AI feature to evolve into a production product.
`
  },

  {
    slug: 'talora-hr-platform',
    title: 'Talora: Building an AI-Assisted HR & Recruitment Platform',
    description:
      'A full-stack HR and workforce platform connecting candidates, HR, employees, and admins — from job discovery and ATS analysis through hiring approval, payroll, OKRs, and realtime project collaboration, with multi-provider AI as an intelligence layer.',
    date: 'August 2026',
    tags: [
      'Next.js',
      'React',
      'TypeScript',
      'Express',
      'MongoDB',
      'Socket.IO',
      'Gemini',
      'Groq',
      'Cohere',
      'Google OAuth',
      'Cloudinary',
      'AI Engineering'
    ],
    image: '/projects/talora.jpg',
    gallery: ['/projects/talora.jpg', '/projects/talora-features.jpg'],
    content: `
## Overview

Talora is a full-stack **AI-assisted human resources, recruitment, and workforce management platform** designed to manage the employee lifecycle from job discovery through hiring, onboarding, payroll, performance, projects, and support.

The platform brings four personas into one system:

- **Admin** — users, HR verification, jobs, hiring approvals, employees, payroll, projects, and analytics
- **HR** — recruitment, applications, interviews, employees, payroll, performance, and hiring intelligence
- **Candidate** — job discovery, applications, resume/ATS analysis, interview prep, and market trends
- **Employee** — projects, milestones, submissions, OKRs, feedback, payroll, and support

Architecture is intentionally decoupled: a **Next.js frontend on Vercel**, an **Express.js backend on Render**, and **MongoDB Atlas** as the system of record. AI (Gemini, Groq, Cohere) is an intelligence layer — not a dependency for core HR workflows.

## The Problem

Traditional hiring often spans disconnected tools: job boards, email, resume folders, spreadsheets, interview tools, HR databases, payroll systems, and project trackers.

That fragmentation creates:

- Scattered candidate information
- Manual resume screening at scale
- Disconnected hiring and onboarding
- Limited visibility across pipelines and performance
- Little intelligent assistance beyond storage

## Product Vision

Talora connects recruitment, hiring, and employee management into one continuous lifecycle:

**Job → Application → Resume Analysis → Interview → Hire Recommendation → Admin Approval → Employee → Payroll → OKRs → Performance → Projects**

A recommendation is never equivalent to a hire — only an administrator can approve the final decision, keeping a human boundary between AI-assisted evaluation and employee creation.

## System Architecture

| Component | Technology | Deployment |
| --- | --- | --- |
| Frontend | Next.js 15, React 19, TypeScript | Vercel |
| Backend | Node.js, Express 5 | Render |
| Database | MongoDB Atlas + Mongoose | MongoDB Atlas |
| Auth | Passport.js, Google OAuth, JWT | Backend |
| Files | Cloudinary | Cloud |
| Realtime | Socket.IO | Backend |
| AI | Gemini, Groq, Cohere | External APIs |

The backend is the API and authorization boundary. The frontend never talks to MongoDB directly.

\`\`\`text
Browser → Vercel (Next.js) → HTTPS → Render (Express)
                ↓                    ↓
           Cloudinary / AI      MongoDB Atlas
\`\`\`

## Frontend

Role-specific App Router areas cover admin, HR, candidate, employee, jobs, applications, auth, and role selection. Most dashboards are client components for tables, uploads, auth state, and realtime chat.

A centralized Axios layer resolves the API URL, attaches JWTs, handles FormData, cache-busting, and global auth failures — so pages do not reimplement authentication.

## Authentication & Authorization

- **Authentication** — who the user is (Google OAuth + JWT)
- **Authorization** — what they can do (\`verifyJWT\`, role guards, verified HR checks)

Frontend route protection is UX only; the backend validates every sensitive operation independently.

## Data Model

Identity is separated from HRIS data:

- **User** — auth, email, platform role, candidate/HR profile
- **Employee** — employee ID, department, salary, status, skills, performance

Recruiting flows through **Job → Application → Interview → Hire Approval → Employee**, then into payroll, OKRs, feedback, achievements, support tickets, and projects.

## AI Architecture

AI augments workflows; it does not own them.

| Provider | Responsibility |
| --- | --- |
| Google Gemini | Interview questions, HR/employee insights, OKR commentary |
| Groq | ATS resume analysis |
| Cohere | Candidate–job matching, embeddings, fallback analysis |
| AssemblyAI | Interview transcription |

When a candidate applies, resumes go through Cloudinary → parsing → Groq ATS analysis, with results persisted so HR does not re-run analysis on every view.

Graceful degradation is required: Gemini down → local question bank; Groq down → Cohere/heuristics; email down → app continues with a logged warning. **AI failure ≠ hiring system failure.**

## Realtime Collaboration

REST covers standard operations. Project chat uses Socket.IO on the same HTTP server, with JWT auth and explicit project access checks before joining rooms.

## Payroll & Performance

Payroll follows controlled transitions: **Create → Pending → Approved → Paid**, with uniqueness on employee + month + year. Performance ties OKRs, feedback, achievements, project contribution, and optional AI insights.

## Hiring Intelligence

Internal jobs stay separate from external market data. Adzuna feeds market jobs → skill extraction → hiring snapshots → Gemini narratives, so HR and candidates see trends without polluting the internal ATS.

## Engineering Challenges

- **Cross-origin auth** between Vercel and Render (cookies, SameSite, CORS, OAuth redirects, JWT transport)
- **OAuth callback** on the backend, then redirect to the frontend with a token
- **AI provider reliability** with fallbacks
- **Realtime authorization** — who can join which project room

## Core Differentiator

Talora keeps a deterministic HR core (jobs, applications, interviews, approval, employees, payroll, projects) and treats AI as optional intelligence on top. That resilience and human control over high-impact decisions is the architectural point of the product.

## Stack Summary

**Frontend:** Next.js 15, React 19, TypeScript, Tailwind, Axios, Socket.IO Client, Motion  
**Backend:** Express 5, Mongoose 8, Passport, JWT, Socket.IO, Multer  
**AI & Integrations:** Gemini, Groq, Cohere, Adzuna, AssemblyAI, Cloudinary, Gmail SMTP  
**Deploy:** Vercel, Render, MongoDB Atlas
`
  },

  {
    slug: 'workpunkt-saas',
    title: 'Workpunkt: Leading a Production SaaS Platform from Concept to Scale',
    description:
      'Led the engineering team as project lead and manager on a production student management SaaS — driving architecture decisions, sprint planning, code reviews, and hands-on development across a 2000+ commit repository.',
    date: 'June 2026',
    tags: [
      'Next.js',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'Prisma',
      'Docker',
      'RBAC',
      'SaaS',
      'Project Management',
      'Technical Leadership'
    ],
    image: '/projects/workpunkt.jpeg',
    content: `
## Overview

Workpunkt is a production SaaS platform managing complex workflows for students, agents, counsellors, and administrators across the international education and placement industry.

My role on this project was **Project Lead and Engineering Manager**. I owned the technical direction, coordinated the development team, drove sprint planning and delivery, and also contributed directly to the codebase throughout the product's lifecycle.

The repository crossed **2,000+ commits** — a reflection of the sustained, team-wide effort involved in shipping and iterating on a real production system.

## My Role: Lead, Not Just Engineer

This was not a solo build. I led a team of developers, which meant my responsibilities spanned both management and hands-on engineering:

- **Architecture decisions** — defining the data model, API contracts, authorization model, and service boundaries for the team to build against
- **Sprint planning and delivery** — scoping work, assigning tasks, tracking progress, and managing delivery timelines
- **Code reviews** — reviewing pull requests, maintaining code quality standards, and ensuring consistency across the codebase
- **Unblocking the team** — jumping into the codebase directly when a feature was blocked, a design decision was unclear, or a deadline was at risk
- **Stakeholder communication** — translating business requirements into technical scope and keeping non-technical stakeholders informed on progress

Balancing people management with hands-on contribution is a different kind of engineering problem. You have to know when to lead and when to ship.

## Technical Scope

The system managed a complex domain with meaningful relationships between:

- Students and their applications
- Agents and the students they manage
- Counsellors and their assigned casework
- Documents, verification states, and deadlines
- Institutions and application pipelines

This was not a simple CRUD application. Every role had different views, permissions, and available actions — and those rules had to be enforced at the backend, not just the UI.

## Architecture Decisions

As lead, I defined the foundational technical decisions the team built on top of:

**PostgreSQL + Prisma** — a relational model was the right fit given the consistency requirements between entities. Prisma gave the team a type-safe, self-documenting interface to the database.

**Role-Based Access Control** — authorization was treated as a backend concern from day one. User roles govern what operations the backend permits, not just what the frontend shows.

**Workflow State Machines** — application management is not simple CRUD. Applications move through defined states:

**Created → Documents Submitted → Verified → Under Review → Processed**

The team designed the backend to validate state transitions explicitly, so invalid operations were rejected at the server level.

**API-first design** — the frontend consumes a clearly defined API contract. This gave team members working on different parts of the stack the ability to work in parallel without blocking each other.

## Hands-On Engineering Contributions

While managing the team, I also contributed directly to the codebase:

- Implemented core authorization middleware and role-permission mappings
- Contributed to the Prisma schema design and migration strategy
- Built several API route handlers and data access layers
- Reviewed and refactored frontend components for consistency
- Debugged production issues and worked on performance bottlenecks
- Helped implement the document upload and verification workflow

Staying in the codebase while leading the team kept me grounded in the actual engineering problems the team was facing, and made my technical guidance relevant rather than abstract.

## What 2000+ Commits Means

A 2000+ commit repository is not just a vanity metric. It represents:

- Continuous iteration across multiple team members
- Regular code reviews and merge cycles
- Bug fixes, feature additions, and refactors over time
- A living codebase that evolved as the product matured
- A team that was consistently shipping and improving

Maintaining quality, consistency, and direction across that volume of work is the core challenge of engineering leadership.

## Production Engineering

Docker-based deployment gave the team a consistent environment from development through production. The application was also designed with long-term maintainability in mind:

- Typed APIs and typed database access
- Clear separation of concerns across layers
- Centralized authorization
- Reusable frontend components
- Modular backend logic

## Takeaway

Workpunkt was my first significant experience operating at the intersection of **technical ownership and team leadership**.

Architecting a system is one thing. Architecting a system while coordinating a team, managing delivery, maintaining code quality, and staying hands-on in the codebase is a different challenge entirely.

It reinforced something I believe strongly: **the best engineering leaders stay close to the code.** Not to micromanage, but to earn trust, spot problems early, and make better decisions.
`
  },

  {
    slug: 'influmojo-marketplace',
    title: 'Influmojo: Building a Real-Time Brand–Influencer Marketplace',
    description:
      'A full-stack marketplace spanning web and mobile clients with shared backend infrastructure, real-time communication, authentication, campaign workflows, and relational data modeling.',
    date: 'April 2026',
    tags: [
      'Next.js',
      'React',
      'React Native',
      'Node.js',
      'TypeScript',
      'Socket.IO',
      'Prisma',
      'PostgreSQL',
      'JWT',
      'OAuth',
      'Marketplace'
    ],
    image: '/projects/influmojo.jpeg',
    content: `
## Overview

Influmojo is a cross-platform marketplace connecting brands and influencers.

The product required multiple clients — web and mobile — to operate on top of a shared backend while supporting real-time communication and multi-step campaign workflows.

## Full-Stack Architecture

The system follows a shared backend architecture:

**Next.js Web Client**
  
**React Native Mobile Client**

↓

**Node.js Backend / APIs**

↓

**Prisma**

↓

**PostgreSQL**

This allowed the web and mobile applications to share business logic and data models rather than implementing separate backend systems.

## Marketplace Workflows

A marketplace contains significantly more state than a conventional content application.

Campaigns move through different stages involving:

- Campaign creation
- Proposals
- Negotiation
- Collaboration
- Deliverables
- Completion

The backend therefore acts as the source of truth for these workflows.

## Real-Time Communication

Socket.IO was used to implement real-time communication between participants.

Real-time communication is particularly useful in marketplace scenarios because users should not have to refresh the application to discover new messages or collaboration events.

The frontend maintains live communication while the backend controls message persistence and business logic.

## Authentication & Authorization

The platform incorporates JWT and OAuth-based authentication.

Authentication answers:

**Who is the user?**

Authorization answers:

**What is this user allowed to do?**

Keeping these concerns separate is important in marketplace systems where brands, influencers, and other users have different capabilities.

## Database Design

Prisma and PostgreSQL provide the persistence layer.

The relational model represents relationships between:

- Users
- Brands
- Influencers
- Campaigns
- Proposals
- Messages
- Deliverables

The database design therefore becomes an important part of enforcing consistency across marketplace workflows.

## Mobile Engineering

React Native allowed the product to extend the same marketplace experience to mobile while communicating with the shared backend.

The challenge was maintaining consistent business behavior across platforms while allowing each client to follow platform-appropriate UX patterns.

## Frontend Engineering

The web application uses Next.js and React with reusable components and structured application state.

The frontend consumes backend APIs rather than embedding business logic that should belong to the server.

This separation makes the application easier to maintain as the product evolves.

## Engineering Takeaway

Influmojo gave me experience working on a system where **web, mobile, backend APIs, real-time communication, authentication, databases, and business workflows all have to work together**.

It reinforced the importance of designing contracts between system components rather than treating frontend and backend as completely independent pieces.
`
  },

  {
    slug: 'svs-food-platform',
    title: 'SVS Food: Building a Connected Food-Tech Ecosystem',
    description:
      'SDE internship building the engineering layer behind a multi-surface food-tech ecosystem — ArcFace attendance, DigiLocker verification, WhatsApp Business messaging, support ticketing, and marketing broadcasts across React Native, Fastify, PostgreSQL, and GCP.',
    date: 'August 2026',
    tags: [
      'React Native',
      'Expo',
      'Next.js',
      'Fastify',
      'PostgreSQL',
      'Prisma',
      'WebSockets',
      'Docker',
      'GCP',
      'ArcFace',
      'DigiLocker',
      'WhatsApp Business API',
      'Swift',
      'Android Native Modules'
    ],
    image: '/projects/svsfood.jpg',
    content: `
## Overview

**SVS Food** is a growing pure-vegetarian QSR brand with digital ordering across web, mobile, and in-store experiences. Its technology ecosystem includes web ordering, mobile ordering, self-order kiosks, and WhatsApp-based customer interactions.

During my internship (**SDE Intern · July 2026 – August 2026**), I worked on the engineering systems behind the customer and internal operations layer — from employee attendance and identity verification to customer communication, support, and marketing automation.

Live product: [svsfood.com](https://svsfood.com/)

## The Challenge

As the food-tech ecosystem expanded across customer applications, employee operations, stores, and communication channels, several workflows needed to work together reliably.

The challenge wasn't simply building another food-ordering interface. It was building supporting infrastructure for:

- Employee attendance and authentication
- Identity verification
- Customer communication
- Support ticket management
- Marketing broadcasts
- Cross-platform mobile functionality
- Internal operational workflows

The systems also needed to work across Android and iOS, while integrating with existing backend services.

## What I Built

### 01 — Employee Attendance System

I worked on an employee attendance application designed around face-based authentication using **ArcFace**.

Scope included:

- Face-recognition based employee verification
- Attendance capture
- Android native-module integration
- Cross-platform React Native integration
- iOS implementation using Swift
- Backend API integration
- Authentication and verification workflows

The interesting engineering challenge was making native capabilities work consistently across platforms rather than relying entirely on a JavaScript abstraction.

### 02 — Cross-Platform Native Integration

The attendance application required functionality that wasn't fully available through standard React Native APIs.

I worked across:

**React Native → Android Native Modules → Swift / iOS**

This exposed platform-specific functionality while keeping most of the product experience shared — one product experience, native implementations where platform capabilities required them.

### 03 — DigiLocker Identity Verification

I integrated DigiLocker-based identity verification into employee workflows, connecting identity validation with onboarding/authentication rather than treating verification as an isolated process.

This involved verification workflow integration, API communication, employee identity handling, authentication state, error handling, and connecting verification results to downstream workflows.

### 04 — WhatsApp Business API

I integrated the WhatsApp Business API into customer communication workflows so interactions could happen on a channel customers already use.

Supported workflows included customer messages, order-related communication, automated responses, support interactions, and operational notifications — part of a broader communication layer connecting the product with customers.

### 05 — Support Ticketing System

I worked on the support ticketing workflow so customer issues could move through a structured path:

**Customer → Issue → Ticket → Support workflow → Resolution**

This gave the operational team an organized way to manage and follow up on customer problems.

### 06 — Marketing Broadcasts

I implemented marketing broadcast functionality so campaigns and promotions could move from manually managed outreach toward a more structured, scalable digital workflow.

## Engineering Stack

**Frontend / Mobile:** React Native · Expo · Next.js  
**Backend:** Fastify · REST APIs · WebSockets  
**Data:** PostgreSQL · Prisma  
**Infrastructure:** Docker · Google Cloud Platform  
**Integrations:** ArcFace · DigiLocker · WhatsApp Business API  
**Native:** Android Native Modules · Swift / iOS

## Architecture

A simplified view of the systems I worked across:

\`\`\`text
                    SVS FOOD ECOSYSTEM
                           │
          ┌────────────────┼────────────────┐
          │                │                │
      Customer          Employee         Operations
       Systems           Systems           Systems
          │                │                │
     Web / App         Attendance         Support
     Ordering             App             Tickets
          │                │                │
          │          ArcFace +             │
          │       DigiLocker              │
          └────────────────┼────────────────┘
                           │
                    Fastify APIs
                           │
                    PostgreSQL
                           │
                    GCP + Docker
\`\`\`

## My Role

I wasn't working on one isolated feature. I contributed across mobile, backend, integrations, and deployment:

- Designing and implementing product workflows
- Building React Native interfaces
- Integrating native Android functionality
- Implementing iOS functionality in Swift
- Connecting frontend applications to backend APIs
- Integrating third-party services
- Debugging cross-platform issues
- Working with PostgreSQL, Prisma, and WebSockets
- Building and debugging production builds
- Working with Docker and GCP deployment workflows

## Engineering Takeaway

The most important lesson from SVS Food was that a real production product is rarely one application.

The customer sees a food-ordering experience. Behind it are multiple systems:

**Ordering → Payments → Delivery → Customer communication → Support → Marketing → Employee operations → Store operations**

The internship gave me experience working on those interconnected systems rather than building isolated CRUD applications.

SVS Food currently reports **60K+ customers** and three locations, while its technology arm describes a broader proprietary ecosystem spanning kiosks, mobile, web ordering, and WhatsApp AI.
`
  },

  {
    slug: 'delhi-wala-halwai',
    title: 'Delhi Wala Halwai: Building a Modern Sweets E-Commerce Platform',
    description:
      'A Next.js and MongoDB e-commerce experience for Delhi Wala Halwai — catalogue browsing across sweets, namkeen, bhaji and sawamani, cart flows, Google authentication, and a production-ready storefront.',
    date: 'August 2025',
    tags: [
      'Next.js',
      'React',
      'MongoDB',
      'TypeScript',
      'TailwindCSS',
      'Google OAuth',
      'E-Commerce'
    ],
    image: '/projects/delhiwalahalwai.png',
    content: `
## Overview

**Delhi Wala Halwai (DWH)** is a traditional Indian sweets and savouries brand brought online through a modern e-commerce storefront.

The live product is available at [delhiwalahalwai.com](https://www.delhiwalahalwai.com/).

The goal was to give customers a clean digital way to browse and order across core product families — **Sweets, Namkeen, Bhaji, and Sawamani** — while keeping authentication, cart, and catalogue workflows production-ready.

## The Challenge

A sweets brand storefront has different constraints from a generic shop:

- Large visual catalogues with many SKUs across categories
- Clear navigation between product collections
- Reliable cart and session behaviour
- Simple sign-in for returning customers
- Fast page loads for image-heavy product pages
- A brand feel that still feels traditional and premium

The engineering work focused on making those flows feel seamless rather than building a one-off brochure site.

## What I Built

### Product catalogue & collections

Implemented collection-based browsing for:

- Sweets
- Namkeen / Savouries
- Bhaji
- Sawamani
- About the brand

Each collection routes to a dedicated catalogue surface so customers can move from discovery to product detail without friction.

### Cart & shopping flow

Built cart interactions as a first-class part of the experience — add, review, and progress toward checkout — with UI state that stays consistent as customers move between collections.

### Google authentication

Integrated **Sign in with Google** so customers can authenticate quickly without a heavy custom account flow. Auth state is connected to the shopping experience rather than treated as an isolated page.

### Search & discovery

Added search affordances on the storefront so customers can find specific sweets and savouries without only relying on category navigation.

## Technology Stack

| Layer | Choice |
| --- | --- |
| Frontend | Next.js (App Router), React, TypeScript |
| Styling | Tailwind CSS |
| Database | MongoDB |
| Auth | Google OAuth |
| Deployment | Modern Next.js hosting pipeline |

**Next.js** was chosen for routing, image optimization, and a strong foundation for SEO-friendly product pages. **MongoDB** stores catalogue, user, and order-related documents in a flexible schema that fits evolving product attributes.

## Architecture

\`\`\`text
Browser
   │
   ▼
Next.js App (Vercel / Node runtime)
   │
   ├── Collections & product pages
   ├── Cart / session UI
   ├── Google OAuth sign-in
   └── API routes / server actions
           │
           ▼
        MongoDB
   (products, users, carts, orders)
\`\`\`

Keeping the storefront and data access close to the Next.js application made it easier to ship catalogue changes and auth-aware shopping flows without a heavyweight separate frontend/backend split for this product surface.

## Frontend Engineering

The UI is organised around:

- A persistent brand header and navigation
- Collection pages for each product family
- Product browsing with strong visual hierarchy
- Cart and sign-in entry points always available

Image-heavy pages rely on Next.js image optimization so the brand photography stays sharp without destroying performance.

## Data Modelling with MongoDB

MongoDB suited the catalogue because product documents can carry category-specific fields without forcing a rigid relational schema too early.

Typical entities include:

- Products / SKUs
- Collections / categories
- Users (Google identity)
- Cart state
- Order records

## Engineering Takeaway

Delhi Wala Halwai was a practical exercise in shipping a **real consumer e-commerce surface** end to end — not a demo cart.

The important lessons:

- Collection-first IA matters as much as checkout polish for food brands
- Auth should reduce friction, not add ceremony
- Next.js + MongoDB is a fast path to a maintainable catalogue + user system
- Production storefronts succeed when browsing, cart, and identity feel like one product

Live site: [www.delhiwalahalwai.com](https://www.delhiwalahalwai.com/)
`
  },

  {
    slug: 'vanik-ai',
    title: 'Vanik: Building a RAG-Based Agricultural AI Assistant',
    description:
      'An experimental AI assistant exploring Retrieval-Augmented Generation, vector embeddings, contextual retrieval, LLM integration, and voice-based interaction.',
    date: 'June 2025',
    tags: [
      'LLMs',
      'LangChain',
      'RAG',
      'Vector Embeddings',
      'AI Engineering',
      'NLP',
      'TTS'
    ],
    image: '/projects/vanik.png',
    gallery: ['/projects/vanik.png', '/projects/vanik-home.png'],
    content: `
## Overview

Vanik was an experimental AI platform designed to explore how Large Language Models could be combined with domain-specific knowledge to build a more useful agricultural assistant.

The core problem was simple:

**A general-purpose LLM does not automatically have reliable access to domain-specific information.**

Retrieval-Augmented Generation provided a way to address this.

## RAG Architecture

The system follows the general RAG pipeline:

**User Query → Embedding → Vector Search → Relevant Context → LLM → Response**

Instead of relying entirely on the model's internal knowledge, relevant information is retrieved from an external knowledge base and provided as context to the model.

## Vector Embeddings

Domain-specific information is transformed into vector representations.

When a user asks a question, the query is also embedded and compared against stored vectors to retrieve semantically relevant information.

This allows the system to retrieve relevant context even when the user's wording differs from the source material.

## LangChain

LangChain was used to experiment with:

- Retrieval pipelines
- Prompt construction
- LLM orchestration
- Context injection
- Tooling around model interactions

The project provided hands-on experience with the architecture surrounding LLM applications rather than simply calling a model API.

## Voice Interaction

The system also explored voice-based interaction using text-to-speech capabilities.

This introduced another layer into the AI pipeline:

**Voice / Text Input → AI Processing → Generated Response → Speech Output**

## Engineering Lessons

Vanik was particularly valuable because it exposed several limitations of early LLM applications:

- Retrieval quality matters as much as generation quality.
- Poor context produces poor answers.
- Prompt design cannot compensate for missing information.
- Vector search requires careful chunking and indexing.
- AI systems need an architecture around the model.

These lessons later influenced my approach to building more production-oriented AI systems.
`
  },

  {
    slug: 'citycare-dashboard',
    title: 'CityCare: Designing a Domain-Specific Management Platform',
    description:
      'A full-stack hospital management platform demonstrating backend API design, relational data modeling, dashboard architecture, and domain-specific workflow engineering.',
    date: 'March 2025',
    tags: [
      'Next.js',
      'React',
      'Node.js',
      'PostgreSQL',
      'REST APIs',
      'Dashboard Architecture',
      'Full-Stack Development'
    ],
    image: '/projects/workpunkt.jpeg',
    content: `
## Overview

CityCare is a hospital management platform designed to digitize operational workflows through a centralized web application.

The project focused on translating complex domain requirements into structured backend services and intuitive dashboard interfaces.

## Backend Architecture

The backend exposes APIs for managing application data and workflows.

PostgreSQL provides the persistence layer because the domain contains strongly related entities and requires consistent relationships between records.

The architecture separates:

- API layer
- Business logic
- Persistence
- Frontend presentation

This separation makes individual components easier to modify and test.

## Database Design

The relational database models entities and relationships involved in hospital operations.

The design emphasizes data consistency and clear relationships rather than storing large amounts of loosely structured data.

This provided practical experience with relational modeling and backend-driven application design.

## Dashboard Engineering

The Next.js frontend provides role-oriented dashboards for operational users.

The UI focuses on information density while maintaining a clear visual hierarchy.

The frontend architecture uses reusable components so common interface patterns can be maintained consistently across the application.

## API-Driven Frontend

The frontend communicates with the backend through APIs rather than directly accessing the database.

This creates a clean separation:

**React / Next.js → API Layer → Business Logic → PostgreSQL**

This architecture also makes it possible to introduce additional clients in the future without duplicating backend logic.

## Engineering Takeaway

CityCare strengthened my fundamentals in full-stack architecture, relational database design, API development, and dashboard engineering.

It was an early project that helped establish the foundation for the more complex SaaS, marketplace, financial, and AI systems I later worked on.
`
  }
];

export function getBlogBySlug(slug: string): Blog | undefined {
  return blogs.find((blog) => blog.slug === slug);
}