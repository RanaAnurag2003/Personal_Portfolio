/**
 * Probey Services - Service Detail Page Data Catalog
 * 
 * Provides verified data for service detail pages with exact source content,
 * capabilities, workflows, use cases, technology stack, FAQs, and CTAs.
 */

export const SERVICES_CATALOG = {
  "ai-agent-development": {
    slug: "ai-agent-development",
    category: "AI & Machine Learning",
    categorySlug: "ai-ml",
    subcategory: "CORE AI & AGENTS",
    title: "AI Agent Development",
    subtitle: "Autonomous workflow agents that think, plan, and execute multi-step tasks across enterprise systems.",
    eyebrow: "Core AI & Agents",
    badge: "Enterprise AI Infrastructure",

    hero: {
      tagline: "AUTONOMOUS WORKFLOW AGENTS",
      heading: "Enterprise AI Agent Development Services",
      description:
        "Build autonomous AI agents that reason, call APIs, execute complex multi-step workflows, and integrate securely with your databases, tools, and enterprise infrastructure.",
      primaryCta: { label: "Schedule Agent Discovery Call", page: "contact" },
      secondaryCta: { label: "Explore Agent Capabilities", page: "#capabilities" },
      stats: [
        { label: "Task Automation Accuracy", value: "99.4%" },
        { label: "Sub-Second Reasoning", value: "<450ms" },
        { label: "APIs & Tool Integrations", value: "200+" },
      ],
    },

    overview: {
      eyebrow: "Next-Gen Intelligent Automation",
      heading: "Beyond Chatbots: Autonomous AI Agents That Execute Work",
      paragraphs: [
        "Traditional LLM prompts and conversational chatbots are limited to answering static queries. Autonomous AI Agents represent a generational shift — they operate as goal-oriented digital workers capable of breaking down tasks, reasoning through complex logic, calling external APIs, querying internal databases, and executing multi-step business procedures with zero human intervention.",
        "At Probey Services, we design and deploy production-grade AI agents engineered for enterprise velocity and total auditability. Built on state-of-the-art orchestration frameworks like LangGraph, CrewAI, and AutoGen, our multi-agent networks operate with robust hallucination guardrails, memory retention layers, and strict security controls.",
      ],
      highlights: [
        {
          title: "Multi-Agent Orchestration",
          desc: "Specialized agents collaborating in swarm or supervisor-worker topologies to handle multi-domain execution.",
        },
        {
          title: "Tool & API Execution",
          desc: "Seamless integration with REST APIs, SQL/NoSQL databases, ERPs, CRMs, and internal microservices.",
        },
        {
          title: "Enterprise Safety & Guardrails",
          desc: "Cost ceilings, execution sandboxing, human-in-the-loop fallback, and full auditing logs on every decision node.",
        },
      ],
    },

    capabilities: [
      {
        id: "multi-agent-workflow",
        badge: "Core Architecture",
        title: "Multi-Agent Workflow Systems",
        description:
          "Hierarchical and peer-to-peer agent architectures using LangGraph and CrewAI that break down enterprise goals into specialized sub-tasks executed by domain-focused LLM agents.",
        features: [
          "Supervisor-Worker agent coordination",
          "Dynamic task decomposition & plan execution",
          "State persistence across multi-day workflows",
          "Automatic retry & fallback mechanisms",
        ],
      },
      {
        id: "tool-calling-integration",
        badge: "API & Data Connectors",
        title: "Autonomous Tool-Calling & API Execution",
        description:
          "Equip LLM agents with custom function-calling pipelines that interact with your internal APIs, query vector & SQL databases, draft code, and generate structured data formats.",
        features: [
          "OpenAPI / Swagger auto-tool generation",
          "Transactional database read & write access",
          "Webhook triggers & event-driven execution",
        ],
      },
      {
        id: "long-term-memory-rag",
        badge: "Knowledge Retention",
        title: "Episodic & Long-Term Memory (RAG)",
        description:
          "Dual-layer memory systems combining vector embeddings (Pinecone, Qdrant, Milvus) with key-value graph memory to maintain conversation state, past context, and organizational knowledge.",
        features: [
          "Hybrid semantic & keyword search over enterprise docs",
          "Episodic memory summarization & compression",
          "Zero-hallucination source citation verification",
        ],
      },
      {
        id: "guardrails-governance",
        badge: "Security & Safety",
        title: "Enterprise Guardrails & Human-in-the-Loop",
        description:
          "Real-time evaluation harnesses, hallucination detectors, budget controls, and approval gates to ensure AI agents remain secure, predictable, and compliant with corporate governance.",
        features: [
          "NeMo / Llama Guard prompt injection protection",
          "Token & API cost ceiling limiters per execution",
          "Human-in-the-loop review for high-risk actions",
        ],
      },
      {
        id: "custom-llm-fine-tuning",
        badge: "Domain Intelligence",
        title: "Model Fine-Tuning & Local LLM Hosting",
        description:
          "Train and fine-tune open-weight models (Llama 3, Mistral, Qwen) on proprietary domain datasets, deployed on secure private cloud or on-premise GPU clusters.",
        features: [
          "LoRA & QLoRA fine-tuning for specialized domain tasks",
          "Sub-second vLLM & Ollama inference optimization",
          "Complete data sovereignty & zero third-party leakage",
        ],
      },
      {
        id: "mlops-monitoring",
        badge: "Lifecycle Operations",
        title: "Agent MLOps, Evaluation & Continuous Retraining",
        description:
          "Comprehensive telemetry with LangSmith, Phoenix, and Arize to monitor latency, tool accuracy, agent trajectories, token usage, and continuous regression testing.",
        features: [
          "Trajectory evaluation & step-by-step scoring",
          "Automated regression test suites for agent prompts",
          "Real-time drift detection & error alert webhooks",
        ],
      },
    ],

    process: [
      {
        step: "01",
        title: "Discovery & Workflow Mapping",
        duration: "Week 1",
        description:
          "Deconstruct your business operations into deterministic steps, identify API touchpoints, establish security compliance rules, and select optimal agent topology.",
        deliverables: [
          "Agent architecture blueprint",
          "API & data connector mapping",
          "Task decomposition schema",
        ],
      },
      {
        step: "02",
        title: "Agent Design & Memory Setup",
        duration: "Weeks 2–3",
        description:
          "Configure agent roles, system prompts, function schemas, vector databases, and episodic memory layers using LangGraph, CrewAI, or custom orchestration frameworks.",
        deliverables: [
          "Multi-agent state graph build",
          "Vector DB indexing & RAG pipeline",
          "Custom tool & function definition",
        ],
      },
      {
        step: "03",
        title: "Tool Integration & Guardrail Engine",
        duration: "Weeks 4–5",
        description:
          "Wire agents directly into your APIs, databases, and software tools. Implement NeMo guardrails, cost limits, and human approval gates for critical actions.",
        deliverables: [
          "Bi-directional API & database connectors",
          "Prompt injection & safety guardrails",
          "Human-in-the-loop review UI",
        ],
      },
      {
        step: "04",
        title: "Testing, MLOps & Production Launch",
        duration: "Weeks 6–7",
        description:
          "Conduct trajectory evaluation, stress testing, and edge-case validation. Deploy agent microservices to AWS/GCP GPU clusters with real-time LangSmith observability.",
        deliverables: [
          "Production container deployment (Docker/Kubernetes)",
          "LangSmith / Arize telemetry dashboard",
          "Full SLA & performance audit report",
        ],
      },
    ],

    useCases: [
      {
        title: "Automated Customer Support & Triage Agents",
        industry: "E-Commerce & SaaS",
        desc: "Agents that resolve 70%+ of support tickets autonomously by diagnosing account issues, processing refunds in Stripe, updating CRM records, and escalating complex edge cases with full context.",
        metrics: "78% Resolution Rate · 4.2x Faster Response",
      },
      {
        title: "Financial Analysis & Compliance Verification",
        industry: "FinTech & Banking",
        desc: "Multi-agent networks that analyze quarterly reports, cross-reference transaction logs against regulatory compliance rules, detect anomalies, and auto-generate audit-ready summaries.",
        metrics: "99.2% Audit Accuracy · 90% Less Manual Work",
      },
      {
        title: "Automated Lead Qualification & Research Agents",
        industry: "B2B Sales & Marketing",
        desc: "Agents that scrape prospect web data, enrich lead details via APIs, evaluate ICP fit, craft hyper-personalized outreach campaigns, and update Salesforce/HubSpot queues.",
        metrics: "3.5x More Qualified Leads · Zero Data Entry",
      },
      {
        title: "DevOps & Infrastructure Remediation Agents",
        industry: "Cloud & Platform Engineering",
        desc: "Autonomous SRE agents that monitor error logs in Datadog/Grafana, execute diagnostic scripts, restart failing microservices, and draft incident root-cause analysis docs in Slack.",
        metrics: "<2 Min Incident MTTR · 24/7 Fleet Coverage",
      },
    ],

    technologies: {
      frameworks: ["LangChain", "LangGraph", "CrewAI", "Microsoft AutoGen", "LlamaIndex"],
      models: ["OpenAI GPT-4o", "Anthropic Claude 3.5 Sonnet", "Meta Llama 3.3 (70B)", "Mistral Large", "DeepSeek R1"],
      vectorDatabases: ["Pinecone", "Qdrant", "Milvus", "Weaviate", "pgvector"],
      mlopsObservability: ["LangSmith", "Arize Phoenix", "vLLM", "Ollama", "Weights & Biases"],
    },

    whyUs: [
      {
        number: "01",
        title: "Enterprise MLOps Engineers",
        desc: "Our team consists of senior AI architects who have deployed 40+ LLM applications and agentic workflows into production environments.",
      },
      {
        number: "02",
        title: "Zero Vendor Lock-In",
        desc: "We build open, modular agent pipelines that allow you to swap model providers, vector DBs, or hosting infrastructure seamlessly.",
      },
      {
        number: "03",
        title: "Strict Data Privacy & Security",
        desc: "Your proprietary data is never used for third-party LLM training. We support fully isolated private VPC and on-premise GPU deployments.",
      },
      {
        number: "04",
        title: "Guaranteed Production SLAs",
        desc: "Sub-second response targets, 99.9% uptime guarantees, and automated fallback models ensuring enterprise reliability.",
      },
    ],

    faqs: [
      {
        q: "What is the difference between an AI Agent and a traditional chatbot?",
        a: "A traditional chatbot follows rigid script rules or simple single-turn Q&A prompts. An AI Agent is autonomous and goal-oriented: it receives an objective, breaks it down into sub-tasks, maintains memory state, calls external APIs, queries databases, handles unexpected errors, and executes complete workflows to achieve the result.",
      },
      {
        q: "How do you prevent AI agents from hallucinating or executing unsafe actions?",
        a: "We implement multi-layered safety guardrails including NeMo / Llama Guard prompt screeners, deterministic JSON schema validation, execution sandboxes, cost/token ceiling limits, and human-in-the-loop (HITL) approval gates for sensitive transactional operations (such as making financial payments or modifying core production data).",
      },
      {
        q: "Can AI agents integrate with our legacy on-premise systems and private APIs?",
        a: "Yes. Our AI agents interface with any system that exposes a REST, GraphQL, gRPC, SOAP, or database connection. We build custom API connectors with strict OAuth2, JWT, or VPN tunneling to ensure secure access to on-premise ERPs, CRMs, or legacy databases.",
      },
      {
        q: "Which LLM models do you build on?",
        a: "We are model-agnostic. We deploy frontier commercial APIs (OpenAI GPT-4o, Anthropic Claude 3.5 Sonnet) as well as fine-tuned open-weights models (Meta Llama 3, Mistral, Qwen) hosted on private cloud infrastructure (AWS Sagemaker, GCP Vertex AI, vLLM clusters) depending on your cost, latency, and privacy requirements.",
      },
      {
        q: "How long does a typical AI Agent Development project take?",
        a: "A standard production AI Agent implementation takes between 4 to 8 weeks. We deliver a functional prototype within 2 weeks, followed by deep tool integration, safety guardrails, MLOps telemetry configuration, and load testing.",
      },
    ],

    cta: {
      eyebrow: "Ready to Automate Complex Workflows?",
      title: "Build Production-Grade AI Agents with Probey Services",
      description:
        "Speak directly with our senior AI architects to explore how autonomous agents can transform your operations, reduce overhead, and scale your software capabilities.",
      primaryCtaLabel: "Schedule a 30-Min Strategy Call",
      secondaryCtaLabel: "View Recent AI Case Studies",
    },

    relatedServices: [
      { name: "RAG Systems & Vector DBs", subtitle: "Search over private knowledge", slug: "rag-systems-vector-dbs" },
      { name: "Generative AI Solutions", subtitle: "Custom LLMs & fine-tuning", slug: "generative-ai-solutions" },
      { name: "Chatbot & Voice AI", subtitle: "Multi-channel conversational bots", slug: "chatbot-voice-ai" },
      { name: "Production AI Engineering", subtitle: "Sub-second inference pipelines", slug: "production-ai-engineering" },
    ],
  },
};

/**
 * Fallback generator for generic services that don't have a custom detailed catalog entry yet.
 */
export function getServiceBySlug(slug) {
  if (SERVICES_CATALOG[slug]) {
    return SERVICES_CATALOG[slug];
  }

  // Format slug to readable title
  const formattedTitle = slug
    ? slug
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    : "Service Detail";

  return {
    slug: slug || "service-detail",
    category: "Probey Services",
    categorySlug: "services",
    subcategory: "ENGINEERING SERVICES",
    title: formattedTitle,
    subtitle: `Production-grade ${formattedTitle} engineered for enterprise scale, velocity, and seamless integration.`,
    eyebrow: "Probey Services",
    badge: "Enterprise Solution",

    hero: {
      tagline: "ENTERPRISE SOFTWARE ENGINEERING",
      heading: `${formattedTitle} Services`,
      description: `Architect, build, and deploy robust ${formattedTitle} solutions tailored to your unique operational requirements and technology stack.`,
      primaryCta: { label: "Schedule Strategy Call", page: "contact" },
      secondaryCta: { label: "View Capabilities", page: "#capabilities" },
      stats: [
        { label: "Uptime SLA", value: "99.9%" },
        { label: "Senior Engineers", value: "100%" },
        { label: "Deployment Speed", value: "2x Faster" },
      ],
    },

    overview: {
      eyebrow: "Engineering Excellence",
      heading: `High-Performance ${formattedTitle} Built for Modern Enterprises`,
      paragraphs: [
        `Our ${formattedTitle} service brings together senior full-stack developers, cloud architects, and domain specialists to deliver clean, maintainable, and scalable software solutions.`,
        "We follow strict engineering standards, automated CI/CD deployment pipelines, comprehensive QA testing, and transparent communication from initial discovery through long-term maintenance.",
      ],
      highlights: [
        { title: "Custom Architecture", desc: "Designed specifically to align with your business goals and existing infrastructure." },
        { title: "Scalable Infrastructure", desc: "Built with high availability, security compliance, and zero vendor lock-in." },
        { title: "Agile Execution", desc: "Iterative sprint cycles with regular demos and continuous release monitoring." },
      ],
    },

    capabilities: [
      {
        id: "cap-1",
        badge: "Architecture & Design",
        title: `Custom ${formattedTitle} Architecture`,
        description: `Bespoke end-to-end design and system development crafted around your performance requirements.`,
        features: ["Clean code standards", "API-first design", "Scalable cloud foundation", "Automated QA testing"],
      },
      {
        id: "cap-2",
        badge: "Integration",
        title: "Enterprise System Integration",
        description: `Seamless connectivity with your existing databases, third-party APIs, and cloud infrastructure.`,
        features: ["Bi-directional sync", "High throughput APIs", "Secure authentication"],
      },
      {
        id: "cap-3",
        badge: "Optimization",
        title: "Performance & Security Hardening",
        description: `Sub-second latency optimization, memory profiling, and enterprise-grade security compliance.`,
        features: ["SOC 2 / ISO compliance", "Sub-second response targets", "Continuous monitoring"],
      },
    ],

    process: [
      { step: "01", title: "Discovery & Planning", duration: "Week 1", description: "Requirement gathering, technical scoping, and system architecture design.", deliverables: ["Architecture plan", "Project timeline"] },
      { step: "02", title: "Development & Integration", duration: "Weeks 2–4", description: "Sprint execution, core feature engineering, and API connectivity.", deliverables: ["Core module builds", "Unit tests"] },
      { step: "03", title: "Testing & Deployment", duration: "Weeks 5–6", description: "Automated end-to-end testing, security audit, and cloud deployment.", deliverables: ["Production deployment", "Documentation"] },
    ],

    useCases: [
      { title: `Enterprise ${formattedTitle} Modernization`, industry: "Global Enterprise", desc: `Upgrading legacy workflows into cloud-native microservices.`, metrics: "2.5x Velocity Boost" },
      { title: `Custom B2B Platform Development`, industry: "SaaS & Digital Tech", desc: `Building secure, high-concurrency internal applications.`, metrics: "99.9% Reliable Operations" },
    ],

    technologies: {
      frameworks: ["React", "Next.js", "Node.js", "TypeScript", "Python"],
      models: ["AWS", "Google Cloud", "Docker", "Kubernetes", "PostgreSQL"],
      vectorDatabases: ["Redis", "GraphQL", "Tailwind CSS"],
      mlopsObservability: ["GitHub Actions", "Datadog", "Grafana"],
    },

    whyUs: [
      { number: "01", title: "Senior Developer Teams", desc: "Top 1% senior engineers embedded directly into your development workflow." },
      { number: "02", title: "Transparent Pricing & Timelines", desc: "Clear milestones, zero hidden costs, and predictable sprint deliverables." },
    ],

    faqs: [
      { q: `What is included in the ${formattedTitle} service?`, a: `We provide end-to-end services covering discovery, architecture design, development, testing, integration, and post-launch maintenance.` },
      { q: "How quickly can your engineering team get started?", a: "We can deploy a dedicated team of senior developers within 48 to 72 hours following project kickoff alignment." },
    ],

    cta: {
      eyebrow: `Let's Build Your ${formattedTitle}`,
      title: `Transform Your Technology Infrastructure with Probey Services`,
      description: `Talk to our tech lead today to evaluate your technical requirements and get a detailed proposal.`,
      primaryCtaLabel: "Book Discovery Call",
      secondaryCtaLabel: "View All Services",
    },

    relatedServices: [
      { name: "AI Agent Development", subtitle: "Autonomous workflow agents", slug: "ai-agent-development" },
      { name: "Custom Software", subtitle: "Tailored enterprise tools", slug: "custom-software" },
    ],
  };
}
