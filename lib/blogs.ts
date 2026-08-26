export interface Blog {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  image: string;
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
    slug: 'stockflow-trading-platform',
    title: 'StockFlow: Designing an Event-Driven Trading Platform',
    description:
      'A distributed trading platform focused on event-driven architecture, real-time market data, asynchronous processing, WebSockets, caching, observability, and horizontally scalable backend services.',
    date: 'July 2026',
    tags: [
      'Go',
      'Node.js',
      'Apache Kafka',
      'Redis',
      'WebSockets',
      'Kubernetes',
      'Docker',
      'AWS',
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
      'Distributed Systems'
    ],
    image: '/projects/stockflow.jpeg',
    content: `
## Overview

StockFlow is a cloud-native trading platform designed around **event-driven architecture and real-time data processing**.

The project focuses heavily on backend engineering problems involved in financial systems:

- High-throughput event ingestion
- Asynchronous processing
- Real-time updates
- Service isolation
- Horizontal scalability
- Fault tolerance
- Observability

The primary goal was to design the system around independent, scalable services rather than building a single monolithic backend.

## Event-Driven Architecture

Apache Kafka acts as the backbone for communication between independent services.

Instead of tightly coupling services through synchronous HTTP calls for every operation, important domain events can be published to Kafka and consumed independently.

Conceptually:

**Market Data → Kafka → Processing Services → Storage / Analytics → WebSocket Gateway → Clients**

This architecture provides several advantages:

- Services can scale independently
- Producers and consumers are decoupled
- Consumers can process events asynchronously
- Processing workloads can be distributed
- Failures can be isolated between services

## Backend Engineering with Go

Go was selected for backend services where predictable performance, concurrency, and efficient resource usage were important.

The backend was designed around:

- Concurrent request processing
- Explicit service boundaries
- Efficient network communication
- Structured error handling
- Stateless service design where possible

This also made the system well suited to containerized deployment and horizontal scaling.

## Real-Time Data Delivery

Trading applications require information to reach clients quickly.

WebSockets provide a persistent connection between the backend and clients, allowing the server to push updates rather than requiring clients to continuously poll for changes.

This creates a pipeline where processed market events can be transformed into client-facing updates and pushed to connected dashboards.

## Redis

Redis is used as a high-speed data layer for workloads where repeatedly accessing a slower persistent store would introduce unnecessary latency.

Caching also helps reduce repeated computation and database access for frequently requested information.

## Kubernetes & Horizontal Scaling

Services are containerized using Docker and deployed using Kubernetes.

The architecture allows individual services to scale based on their workload rather than scaling the entire application together.

For example, a high-volume market-data consumer can be scaled independently from an API service or WebSocket gateway.

This is one of the major advantages of decomposing a system into independently deployable services.

## Observability

Distributed systems become significantly harder to debug as the number of services increases.

StockFlow incorporates an observability stack involving:

- Prometheus for metrics
- Grafana for visualization
- OpenTelemetry for distributed tracing

The goal is to make system behavior observable across service boundaries rather than relying only on application logs.

## Frontend Engineering

The frontend provides real-time trading dashboards designed around rapidly changing data.

The frontend architecture needs to handle:

- Persistent WebSocket connections
- Frequent state updates
- Efficient rendering
- Large volumes of changing data
- Clear visualization of market information

The challenge is balancing real-time updates with rendering efficiency so that frequent backend events do not unnecessarily re-render the entire interface.

## System Design Lessons

StockFlow was primarily an exercise in understanding how backend systems behave under distributed workloads.

The most important lessons were:

- Use asynchronous processing where synchronous communication becomes a bottleneck.
- Decouple services around domain events.
- Scale workloads independently.
- Treat observability as part of the architecture.
- Use caching strategically rather than indiscriminately.
- Design real-time systems around event flow rather than request-response alone.

This project significantly strengthened my understanding of distributed systems, backend architecture, concurrency, and production infrastructure.
`
  },

  {
    slug: 'workpunkt-saas',
    title: 'Workpunkt: Architecting a Production SaaS Platform',
    description:
      'A production SaaS platform implementing role-based access control, relational data modeling, document workflows, API-driven architecture, and scalable application infrastructure.',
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
      'Backend Architecture'
    ],
    image: '/projects/workpunkt.jpeg',
    content: `
## Overview

Workpunkt is a production SaaS platform designed to manage complex workflows involving students, agents, counsellors, and administrators.

Unlike a simple CRUD application, the system required different users to interact with the same underlying data while having different permissions, workflows, and responsibilities.

## Backend Architecture

The backend was designed around a relational data model using PostgreSQL and Prisma.

The relational nature of the domain made PostgreSQL a strong fit because entities such as:

- Students
- Applications
- Agents
- Counsellors
- Documents
- Institutions
- Application states

have meaningful relationships and consistency requirements.

Prisma provides a type-safe interface between the application layer and database.

## Role-Based Access Control

One of the important architectural problems was authorization.

Different roles should not simply receive different frontend interfaces; the backend must enforce authorization independently.

The application therefore treats authorization as a backend concern.

A user's role determines which operations they can perform and which resources they can access.

This prevents the frontend from becoming the only security boundary.

## Workflow Design

Application management involves state transitions rather than independent CRUD operations.

For example:

**Application Created → Documents Submitted → Documents Verified → Application Reviewed → Application Processed**

This type of workflow requires careful validation around state transitions.

The backend is responsible for validating whether a requested operation is valid for the current state and user role.

## Document Workflows

Document handling introduces another set of engineering challenges:

- Uploading files
- Associating documents with applications
- Tracking verification state
- Controlling access
- Maintaining metadata
- Supporting administrative workflows

The system separates document metadata and application state from the actual file-handling workflow.

## Frontend Engineering

The Next.js frontend provides role-specific interfaces while sharing common components and application infrastructure.

The UI is designed around workflow efficiency rather than simply exposing database entities.

Different users see the information and actions relevant to their responsibilities.

This required careful coordination between:

**Database Model → API Contract → Authorization → Frontend State → UI**

## Production Engineering

Docker-based deployment provides consistency between development and production environments.

The application was also designed with maintainability in mind:

- Typed APIs
- Relational schema
- Modular backend logic
- Reusable frontend components
- Centralized authorization
- Clear separation of concerns

## Engineering Takeaway

Workpunkt reinforced an important principle of production software:

**A production application is more than a collection of features.**

The difficult part is maintaining consistency between business rules, authorization, data models, APIs, workflows, and user interfaces as the system grows.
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
    slug: 'sapphire-broking-systems',
    title: 'Sapphire Broking: Engineering Financial & Trading Systems',
    description:
      'Worked on production financial applications involving high-performance backend APIs, exchange integrations, real-time trading dashboards, SEO infrastructure, and developer mentorship.',
    date: 'October 2025',
    tags: [
      'Go',
      'TypeScript',
      'Next.js',
      'NSE APIs',
      'BSE APIs',
      'REST APIs',
      'Financial Systems',
      'Performance',
      'Technical Leadership'
    ],
    image: '/projects/sapphire.png',
    content: `
## Overview

During my tenure at Sapphire Broking, I worked on production financial software including trading applications, APIs, dashboards, and client-facing platforms.

The environment required a strong focus on correctness, performance, maintainability, and reliability.

## Backend Engineering with Go

I worked with Go to build and optimize backend APIs interacting with financial systems.

Go was particularly useful for services where efficient network communication and predictable performance were important.

The backend work involved designing APIs that could act as a reliable abstraction between frontend applications and external financial systems.

## Exchange Integrations

The platform integrated with NSE and BSE-related systems.

Exchange integrations introduce challenges that are different from standard application APIs because the external system becomes a critical dependency.

This requires careful handling of:

- API contracts
- Request/response formats
- Error conditions
- Time-sensitive data
- Failure scenarios
- Data normalization

## Trading Dashboards

I also worked on real-time financial dashboards using Next.js and TypeScript.

The frontend had to present complex financial information while maintaining a responsive user experience.

The engineering focus included:

- Reusable React components
- API integration
- Structured application state
- Responsive dashboard layouts
- Performance-conscious rendering
- Pixel-accurate implementation from Figma designs

## SEO & Web Engineering

Beyond application development, I worked on the company's web presence and SEO infrastructure.

The website was successfully optimized to rank highly on Google for relevant industry searches.

This gave me practical exposure to an engineering problem outside traditional application development: building software that is technically sound while also being discoverable and performant on the web.

## Technical Mentorship

I also mentored junior developers working with Next.js and TypeScript.

This involved helping developers understand:

- Component architecture
- TypeScript practices
- API integration
- Code organization
- UI implementation
- Clean and maintainable code

Mentorship taught me that technical leadership is not only about writing complex code.

A strong engineer should also make the people around them better.

## Engineering Takeaway

My experience at Sapphire Broking strengthened my understanding of production engineering, particularly where backend APIs, financial systems, frontend applications, and external integrations intersect.

It also marked an important transition from simply implementing features to thinking about **architecture, reliability, maintainability, and engineering standards across a team**.
`
  },

  {
    slug: 'studysync-learning',
    title: 'StudySync: Engineering Real-Time Collaboration',
    description:
      'A real-time learning platform built around WebSocket communication, synchronized application state, collaborative workflows, and scalable client-server communication.',
    date: 'August 2025',
    tags: [
      'React',
      'Node.js',
      'Socket.IO',
      'WebSockets',
      'TailwindCSS',
      'Real-Time Systems',
      'State Synchronization'
    ],
    image: '/projects/delhiwalahalwai.png',
    content: `
## Overview

StudySync was built to explore real-time application architecture in an educational collaboration environment.

The primary engineering challenge was maintaining synchronized state between multiple users without relying on traditional request-response polling.

## Real-Time Architecture

The application uses Socket.IO to maintain persistent communication between clients and the backend.

The basic architecture is:

**Client A ↔ WebSocket Server ↔ Client B**

This allows events to be propagated immediately instead of requiring clients to continuously poll the server.

## State Synchronization

Real-time applications introduce a different class of problems.

When multiple users can change shared state, the application must reason about:

- Event ordering
- Connection lifecycle
- Reconnection
- State updates
- Duplicate events
- Client synchronization

The project provided practical experience understanding these problems before applying similar concepts to larger systems.

## Backend Engineering

The Node.js backend handles real-time events and coordinates communication between connected users.

The server acts as the central authority for events rather than allowing clients to directly modify each other's state.

## Frontend Engineering

The React frontend maintains local application state while responding to real-time events from the server.

The UI was designed around immediate feedback so users could see changes without manually refreshing the application.

## Deployment

The frontend was deployed on Vercel while backend services were deployed independently.

This separation provided a useful understanding of deploying frontend and backend systems independently while maintaining reliable communication between them.

## Engineering Takeaway

StudySync was an important stepping stone toward understanding event-driven and real-time architectures.

The project helped establish the foundations for later work involving WebSockets, event-driven processing, and distributed backend systems.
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
    image: '/projects/cyted.jpeg',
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