import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Code2,
  Layout,
  Server,
  Smartphone,
  Cloud,
  Cpu,
  Terminal,
  Award,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

const OpenAILogo = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="#000000" className={className} aria-label="OpenAI">
    <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.182a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.989 5.989 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zm-9.022 12.608a4.475 4.475 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .393-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.505 4.505 0 0 1-4.495 4.494zm-9.66-4.125a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.758a.771.771 0 0 0 .78 0l5.843-3.368v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646ZM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.677l5.814 3.354-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.1 3.856-5.843-3.37 2.02-1.163a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.104v-5.677a.79.79 0 0 0-.402-.686zm2.01-3.023-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L8.907 9.23V6.897a.066.066 0 0 1 .028-.061l4.996-2.886a4.5 4.5 0 0 1 6.53 1.765 4.485 4.485 0 0 1 .491 3.01zM10.707 14.288 8.048 12.753l2.66-1.535 2.658 1.535-2.659 1.535z" />
  </svg>
);

const PineconeLogo = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-label="Pinecone">
    <path
      d="M12 2C7.58 2 4 5.58 4 10C4 13.33 6.01 16.19 8.89 17.43V19.77C8.89 20.67 9.62 21.4 10.52 21.4H13.73C14.63 21.4 15.36 20.67 15.36 19.77V17.43C18.24 16.19 20.25 13.33 20.25 10C20.25 5.58 16.67 2 12 2ZM12 5.21C14.71 5.21 16.91 7.41 16.91 10.12C16.91 12.83 14.71 15.03 12 15.03C9.29 15.03 7.09 12.83 7.09 10.12C7.09 7.41 9.29 5.21 12 5.21Z"
      fill="#000000"
    />
    <circle cx="12" cy="10.12" r="2.5" fill="#00E599" />
  </svg>
);

const MicrosoftLogo = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 23 23" fill="none" className={className} aria-label="Microsoft">
    <path fill="#f35325" d="M1 1h10v10H1z"/>
    <path fill="#81bc06" d="M12 1h10v10H12z"/>
    <path fill="#05a6f0" d="M1 12h10v10H1z"/>
    <path fill="#ffba08" d="M12 12h10v10H12z"/>
  </svg>
);

const ShopifyLogo = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 496 558" fill="none" className={className} aria-label="Shopify">
    <path d="M410.8 79.5c-1.5-1.2-3.8-1.5-5.3-.9-1.5.6-25.7 12.6-73.4 36-25.8-69.3-57.8-102-90.4-104.1-2.9-.2-5.2 1-6.7 2.7-2.9 3.4-8.4 13.5-10.7 36.9-2.6 28.2 4 66.8 18.1 110.2-64.4 31.1-107.9 52.3-109.4 53-10.4 5.1-11 5.8-12.1 15.5L0 440c0 0 79.8 23.9 148.5 39 68.7 15 274.9 60 274.9 60L492 96.1c0 0-2.2-7.6-7-9.1-4.7-1.7-71.7-1.7-74.2-7.5z" fill="#95BF47"/>
    <path d="M423.4 539L492 96.1c0 0-2.2-7.6-7-9.1-4.7-1.7-71.7-1.7-74.2-7.5-1.5-1.2-3.8-1.5-5.3-.9-1.5.6-25.7 12.6-73.4 36L423.4 539z" fill="#5E8E3E"/>
    <path d="M260.4 51.5c18.9 1.4 42.1 25.1 63.3 80-50.6 24.8-97.6 47.4-137.5 66.9 14-73.9 53-144 74.2-146.9z" fill="#5E8E3E"/>
    <path d="M323.7 294.4c0 0-38.6 13.2-70.1 44.9-31.5 31.7-54.2 81.3-54.2 131.9 0 80.8 53.5 133.3 118.9 133.3 75.8 0 116.8-67 116.8-129.2 0-52.5-25.2-105.6-59-138.8-19.6-19.7-52.4-42.1-52.4-42.1zm13 245.1c-45.1 0-77.4-35.3-77.4-91 0-39.7 20.7-80 45.3-105 20.1-20.5 43.6-29.3 43.6-29.3s21.2 13.6 34.4 29.3c24.1 29.1 37.7 67.2 37.7 105.1.2 55.4-33.1 90.9-83.6 90.9z" fill="#FFFFFF"/>
  </svg>
);

const HubSpotLogo = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" fill="#FF7A59" className={className} aria-label="HubSpot">
    <path d="M18.163 7.354V4.73a2.037 2.037 0 1 0-1.782 0v2.624a6.29 6.29 0 0 0-2.483 1.408l-5.77-4.488a2.128 2.128 0 1 0-1.393 1.583l5.59 4.348a6.347 6.347 0 0 0-1.077 3.518c0 1.298.39 2.506 1.059 3.516l-2.07 2.07a2.046 2.046 0 1 0 1.258 1.258l2.07-2.07a6.31 6.31 0 0 0 3.508 1.056c3.51 0 6.357-2.846 6.357-6.356 0-3.193-2.357-5.834-5.267-6.277zm-.924 9.073a3.619 3.619 0 1 1 0-7.238 3.619 3.619 0 0 1 0 7.238z"/>
  </svg>
);

const ZohoLogo = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 100 40" fill="none" className={className} aria-label="Zoho">
    <rect x="0" y="4" width="22" height="32" rx="4" fill="#E42527"/>
    <rect x="26" y="4" width="22" height="32" rx="4" fill="#226AB4"/>
    <rect x="52" y="4" width="22" height="32" rx="4" fill="#4B9B48"/>
    <rect x="78" y="4" width="22" height="32" rx="4" fill="#ECA921"/>
    <text x="11" y="27" fill="#fff" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">Z</text>
    <text x="37" y="27" fill="#fff" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">O</text>
    <text x="63" y="27" fill="#fff" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">H</text>
    <text x="89" y="27" fill="#fff" fontSize="18" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">O</text>
  </svg>
);

const TECH_CATEGORIES = [
  {
    id: "languages",
    category: "Languages",
    icon: Code2,
    tagline: "Core Programming Languages",
    description:
      "Type-safe, high-performance, and modern languages we use to build robust distributed backends, mobile apps, and reactive frontends.",
    items: [
      {
        name: "TypeScript",
        role: "Typed JavaScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
        x: 18,
        y: 45,
        stem: 110,
        size: "lg",
      },
      {
        name: "Python",
        role: "Data & Backend",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        x: 78,
        y: 38,
        stem: 140,
        size: "md",
      },
      {
        name: "Swift",
        role: "Native iOS",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
        x: 52,
        y: 18,
        stem: 180,
        size: "sm",
      },
      {
        name: "Kotlin",
        role: "Native Android",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
        x: 35,
        y: 28,
        stem: 150,
        size: "md",
      },
      {
        name: "Go",
        role: "Microservices",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original.svg",
        x: 54,
        y: 52,
        stem: 95,
        size: "xl",
      },
      {
        name: "Rust",
        role: "Systems Engine",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg",
        x: 70,
        y: 26,
        stem: 160,
        size: "lg",
      },
      {
        name: "Java",
        role: "Enterprise Core",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        x: 24,
        y: 32,
        stem: 135,
        size: "sm",
      },
      {
        name: "PHP",
        role: "Modern APIs",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
        x: 72,
        y: 44,
        stem: 105,
        size: "sm",
      },
      {
        name: "Ruby",
        role: "Rapid Scaling",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg",
        x: 84,
        y: 55,
        stem: 80,
        size: "md",
      },
      {
        name: "C#",
        role: "Enterprise .NET",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
        x: 38,
        y: 62,
        stem: 75,
        size: "md",
      },
      {
        name: "Elixir",
        role: "Distributed Core",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/elixir/elixir-original.svg",
        x: 12,
        y: 58,
        stem: 90,
        size: "md",
      },
    ],
  },
  {
    id: "frontend",
    category: "Frontend",
    icon: Layout,
    tagline: "Modern Web Frameworks & UI",
    description:
      "Component-driven architectures delivering sub-second load times, fluid micro-interactions, and accessible user experiences.",
    items: [
      {
        name: "React",
        role: "UI Architecture",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        x: 22,
        y: 48,
        stem: 120,
        size: "xl",
      },
      {
        name: "Next.js",
        role: "Fullstack React",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
        x: 54,
        y: 50,
        stem: 100,
        size: "xl",
      },
      {
        name: "Vue",
        role: "Progressive Web",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
        x: 74,
        y: 35,
        stem: 145,
        size: "lg",
      },
      {
        name: "Nuxt",
        role: "Universal Vue",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg",
        x: 36,
        y: 28,
        stem: 155,
        size: "md",
      },
      {
        name: "Angular",
        role: "Enterprise Web",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg",
        x: 68,
        y: 22,
        stem: 175,
        size: "md",
      },
      {
        name: "Svelte",
        role: "Reactive UI",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/svelte/svelte-original.svg",
        x: 82,
        y: 52,
        stem: 90,
        size: "lg",
      },
      {
        name: "Astro",
        role: "Content-First",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/astro/astro-original.svg",
        x: 16,
        y: 30,
        stem: 135,
        size: "sm",
      },
      {
        name: "Solid",
        role: "Fine-Grained",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidjs/solidjs-original.svg",
        x: 42,
        y: 65,
        stem: 70,
        size: "md",
      },
    ],
  },
  {
    id: "backend",
    category: "Backend",
    icon: Server,
    tagline: "APIs, Microservices & Databases",
    description:
      "Resilient server runtimes, event-driven microservices, high-throughput APIs, and relational/NoSQL datastores.",
    items: [
      {
        name: "Node.js",
        role: "Server Runtime",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
        x: 20,
        y: 46,
        stem: 115,
        size: "xl",
      },
      {
        name: "Django",
        role: "Python Framework",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg",
        x: 52,
        y: 48,
        stem: 105,
        size: "lg",
      },
      {
        name: "FastAPI",
        role: "Async APIs",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
        x: 76,
        y: 34,
        stem: 150,
        size: "lg",
      },
      {
        name: "Laravel",
        role: "PHP Ecosystem",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
        x: 34,
        y: 26,
        stem: 160,
        size: "md",
      },
      {
        name: "Spring Boot",
        role: "Enterprise Java",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
        x: 66,
        y: 20,
        stem: 175,
        size: "md",
      },
      {
        name: ".NET Core",
        role: "Cloud Backend",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg",
        x: 82,
        y: 50,
        stem: 90,
        size: "md",
      },
      {
        name: "Rails",
        role: "Ruby Backend",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rails/rails-plain.svg",
        x: 14,
        y: 30,
        stem: 135,
        size: "sm",
      },
      {
        name: "Phoenix",
        role: "Real-Time Engine",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/phoenix/phoenix-original.svg",
        x: 44,
        y: 64,
        stem: 70,
        size: "md",
      },
    ],
  },
  {
    id: "mobile",
    category: "Mobile",
    icon: Smartphone,
    tagline: "iOS, Android & Cross-Platform",
    description:
      "Native and hybrid mobile engineering tailored for app stores with offline-first synchronization and 60fps performance.",
    items: [
      {
        name: "Flutter",
        role: "Cross-Platform",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
        x: 24,
        y: 48,
        stem: 120,
        size: "xl",
      },
      {
        name: "React Native",
        role: "Hybrid Engine",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
        x: 56,
        y: 50,
        stem: 100,
        size: "xl",
      },
      {
        name: "Swift / iOS",
        role: "Apple Native",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg",
        x: 74,
        y: 32,
        stem: 155,
        size: "lg",
      },
      {
        name: "Kotlin / Compose",
        role: "Android Native",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg",
        x: 36,
        y: 26,
        stem: 165,
        size: "lg",
      },
      {
        name: "Android OS",
        role: "Google Ecosystem",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/android/android-original.svg",
        x: 64,
        y: 18,
        stem: 185,
        size: "md",
      },
      {
        name: "Apple iOS",
        role: "iPhone & iPad",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg",
        x: 82,
        y: 52,
        stem: 90,
        size: "md",
      },
    ],
  },
  {
    id: "cloud",
    category: "Cloud",
    icon: Cloud,
    tagline: "Infrastructure & Edge Compute",
    description:
      "Multi-region cloud infrastructure, edge computing networks, serverless functions, and cost-optimized auto-scaling.",
    items: [
      {
        name: "AWS",
        role: "Amazon Web Services",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
        x: 22,
        y: 46,
        stem: 120,
        size: "xl",
      },
      {
        name: "Google Cloud",
        role: "GCP Infrastructure",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg",
        x: 54,
        y: 48,
        stem: 105,
        size: "xl",
      },
      {
        name: "Azure",
        role: "Microsoft Cloud",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg",
        x: 76,
        y: 34,
        stem: 150,
        size: "lg",
      },
      {
        name: "Cloudflare",
        role: "Edge & CDN",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cloudflare/cloudflare-original.svg",
        x: 36,
        y: 26,
        stem: 160,
        size: "md",
      },
      {
        name: "Vercel",
        role: "Edge Deployments",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg",
        x: 68,
        y: 20,
        stem: 175,
        size: "md",
      },
      {
        name: "DigitalOcean",
        role: "App Platform",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/digitalocean/digitalocean-original.svg",
        x: 82,
        y: 52,
        stem: 85,
        size: "md",
      },
    ],
  },
  {
    id: "data-ai",
    category: "Data & AI",
    icon: Cpu,
    tagline: "LLMs, Vector Databases & ML",
    description:
      "Production-grade generative AI pipelines, vector retrieval engines, custom model fine-tuning, and modern data warehouses.",
    items: [
      {
        name: "OpenAI",
        role: "GPT-4o & Reasoning",
        IconComponent: OpenAILogo,
        logo: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/openai.svg",
        x: 22,
        y: 48,
        stem: 120,
        size: "xl",
      },
      {
        name: "Anthropic",
        role: "Claude 3.5 Sonnet",
        logo: "https://cdn.simpleicons.org/anthropic/CC785C",
        x: 56,
        y: 50,
        stem: 100,
        size: "xl",
      },
      {
        name: "Hugging Face",
        role: "Open AI Models",
        logo: "https://cdn.simpleicons.org/huggingface/FFD21E",
        x: 74,
        y: 35,
        stem: 145,
        size: "lg",
      },
      {
        name: "LangChain",
        role: "Agentic Workflows",
        logo: "https://cdn.simpleicons.org/langchain/1C3C3C",
        x: 36,
        y: 26,
        stem: 165,
        size: "md",
      },
      {
        name: "PostgreSQL",
        role: "pgvector & SQL",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
        x: 66,
        y: 20,
        stem: 175,
        size: "md",
      },
      {
        name: "Pinecone",
        role: "Vector Search",
        IconComponent: PineconeLogo,
        logo: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/pinecone.svg",
        x: 82,
        y: 50,
        stem: 90,
        size: "md",
      },
      {
        name: "Snowflake",
        role: "Data Warehouse",
        logo: "https://cdn.simpleicons.org/snowflake/29B5E8",
        x: 14,
        y: 30,
        stem: 135,
        size: "sm",
      },
      {
        name: "PyTorch",
        role: "Deep Learning",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg",
        x: 44,
        y: 65,
        stem: 70,
        size: "md",
      },
    ],
  },
  {
    id: "devops",
    category: "DevOps",
    icon: Terminal,
    tagline: "CI/CD, Containers & Observability",
    description:
      "Zero-downtime deployment pipelines, declarative Kubernetes infrastructure, security scanning, and real-time APM telemetry.",
    items: [
      {
        name: "Docker",
        role: "Containers",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
        x: 20,
        y: 46,
        stem: 120,
        size: "xl",
      },
      {
        name: "Kubernetes",
        role: "Orchestration",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
        x: 54,
        y: 50,
        stem: 100,
        size: "xl",
      },
      {
        name: "Terraform",
        role: "IaC Automation",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg",
        x: 76,
        y: 35,
        stem: 145,
        size: "lg",
      },
      {
        name: "GitHub Actions",
        role: "CI/CD Pipelines",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg",
        x: 36,
        y: 26,
        stem: 165,
        size: "md",
      },
      {
        name: "Datadog",
        role: "APM Telemetry",
        logo: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/datadog.svg",
        x: 66,
        y: 20,
        stem: 175,
        size: "md",
      },
      {
        name: "Sentry",
        role: "Error Tracing",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sentry/sentry-original.svg",
        x: 82,
        y: 52,
        stem: 85,
        size: "md",
      },
    ],
  },
  {
    id: "partnerships",
    category: "Partnerships",
    icon: Award,
    tagline: "Certified Ecosystem Alliances",
    description:
      "Official partner tiers and certified engineering credentials across leading enterprise cloud and SaaS platforms.",
    items: [
      {
        name: "AWS Advanced",
        role: "Consulting Partner",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg",
        x: 24,
        y: 48,
        stem: 120,
        size: "xl",
      },
      {
        name: "Microsoft",
        role: "Solutions Partner",
        IconComponent: MicrosoftLogo,
        logo: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/microsoft.svg",
        x: 56,
        y: 50,
        stem: 100,
        size: "xl",
      },
      {
        name: "Shopify Plus",
        role: "Commerce Partner",
        IconComponent: ShopifyLogo,
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/shopify/shopify-original.svg",
        x: 74,
        y: 34,
        stem: 150,
        size: "lg",
      },
      {
        name: "HubSpot",
        role: "CRM Growth Partner",
        IconComponent: HubSpotLogo,
        logo: "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/hubspot.svg",
        x: 36,
        y: 26,
        stem: 165,
        size: "md",
      },
      {
        name: "Zoho Premium",
        role: "Enterprise Partner",
        IconComponent: ZohoLogo,
        logo: "https://cdn.simpleicons.org/zoho/E42527",
        x: 78,
        y: 52,
        stem: 90,
        size: "md",
      },
    ],
  },
];

const GRADIENT = "bg-[linear-gradient(135deg,#ff9d31_22%,#e869f2_100%)]";
const NAVY = "#1c2a5e";

const CARD_SIZES = {
  sm: "w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11",
  md: "w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14",
  lg: "w-11 h-11 sm:w-14 sm:h-14 lg:w-16 lg:h-16",
  xl: "w-13 h-13 sm:w-16 sm:h-16 lg:w-20 lg:h-20",
};

const LOGO_SIZES = {
  sm: "w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6",
  md: "w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7",
  lg: "w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8",
  xl: "w-7 h-7 sm:w-9 sm:h-9 lg:w-11 lg:h-11",
};

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
};

export default function TechnologiesSection({ onNavigate, sectionData }) {
  const d = sectionData || {};
  const [activeTab, setActiveTab] = useState(0);

  const currentCategory = TECH_CATEGORIES[activeTab];

  return (
    <section
      id="technologies"
      className="relative overflow-hidden w-full bg-[#f7f4ee] text-zinc-900 pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24"
    >
      {/* ── Top Inverted Curve Cut (Matching Navbar Center Tab Dimensions & Curvature) ── */}
      <div className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 z-20 w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] pointer-events-none">
        {/* Left Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -left-[19.5px] top-0 z-10 text-white"
        >
          <path d="M 20 20 L 20 0 L 0 0 C 11.046 0 20 11.046 20 20 Z" fill="currentColor" />
        </svg>

        {/* Right Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -right-[19.5px] top-0 z-10 text-white"
        >
          <path d="M 0 0 L 20 0 C 8.954 0 0 8.954 0 20 Z" fill="currentColor" />
        </svg>

        {/* Central White Cutout Body */}
        <div
          className="w-full h-[54px] bg-white"
          style={{
            borderBottomLeftRadius: "16px",
            borderBottomRightRadius: "16px",
          }}
        />
      </div>
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-14 relative z-10">
        {/* ── Header row: heading left, description right ── */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-10 pb-4 sm:pb-5 lg:pb-6 border-b border-black/10">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
              Technologies Available
            </p>
            <h2 className="mt-2 pb-1 font-urbanist font-medium max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-[var(--theme-black)]">
              The Stacks We Build On.{" "}
              <span className="brand-gradient-text">
                Named And Current.
              </span>
            </h2>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-sm lg:text-right pt-0.5 flex flex-col items-start lg:items-end gap-2 sm:gap-2.5"
          >
            <p className="ty-body text-xs sm:text-xs">
              20+ skills supported across various platforms and tech stacks.
              Engineered for enterprise scale, sub-second performance, and zero vendor lock-in.
            </p>
            <button
              type="button"
              onClick={() => onNavigate && onNavigate("services")}
              className="btn-skew-fill group w-full sm:w-auto"
            >
              <span>See our full tech stack</span>
              <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
            </button>
          </motion.div>
        </div>

        {/* ── Category Tabs Bar (Responsive Mobile Edge-to-Edge Scroll) ── */}
        <div className="-mx-4 px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0 pt-3.5 sm:pt-4.5 lg:pt-5 flex flex-nowrap items-center gap-1.5 sm:gap-2 overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden scroll-smooth">
          {TECH_CATEGORIES.map((cat, idx) => {
            const isActive = activeTab === idx;
            const TabIcon = cat.icon;

            return (
              <button
                key={cat.id}
                type="button"
                onMouseEnter={() => setActiveTab(idx)}
                onClick={() => setActiveTab(idx)}
                className={`relative flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-[13px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.1em] transition-colors duration-200 cursor-pointer select-none shrink-0 border-0 ${
                  isActive
                    ? "text-black font-extrabold"
                    : "text-zinc-700 hover:text-black bg-white hover:bg-white/90 shadow-2xs"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeLightTechTab"
                    className="card-gradient absolute inset-0 rounded-full z-0 shadow-xs"
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                      mass: 0.6,
                    }}
                  />
                )}
                <TabIcon
                  className={`relative z-10 w-3 h-3 sm:w-3.5 sm:h-3.5 transition-colors duration-150 ${
                    isActive ? "text-[#1c2a5e]" : "text-zinc-600"
                  }`}
                />
                <span className="relative z-10">{cat.category}</span>
              </button>
            );
          })}
        </div>

        {/* ── Main Showcase Grid (Left: Active Stack Info | Right: 3D Perspective Grid & Floating Pins) ── */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-4 sm:pt-4.5 min-h-[320px] sm:min-h-[380px]">
          {/* LEFT COLUMN: Active Category Info + Technology Names */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <AnimatePresence mode="popLayout">
              <motion.div
                key={currentCategory.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <span
                    className="card-gradient text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] px-3 py-1 rounded-full shadow-2xs"
                    style={{ color: NAVY }}
                  >
                    {currentCategory.category}
                  </span>
                  <span className="text-[10px] sm:text-xs font-medium px-2.5 py-0.5 rounded-full bg-zinc-100 text-zinc-600 border border-zinc-200/60">
                    {currentCategory.items.length} technologies
                  </span>
                </div>

                <h3 className="mt-2 sm:mt-2.5 text-lg sm:text-2xl lg:text-[26px] font-bold font-urbanist uppercase tracking-tight text-[var(--theme-black)]">
                  {currentCategory.tagline}
                </h3>

                <p className="ty-body mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-zinc-600 font-normal max-w-md">
                  {currentCategory.description}
                </p>

                {/* Technology Tags (Sharp Industrial Style) */}
                <div className="mt-3.5 sm:mt-4 pt-3 sm:pt-3.5 border-t border-zinc-200/80">
                  <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-[#ff9d31] mb-2 sm:mb-2.5">
                    Supported Stacks &amp; Frameworks
                  </p>
                  
                  {/* Sharp Tag Pills */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {currentCategory.items.map((item) => (
                      <span
                        key={item.name}
                        className="rounded-full bg-white hover:bg-zinc-50 border border-black/8 text-[10px] sm:text-xs font-semibold px-2.5 sm:px-3 py-0.5 sm:py-1 transition-all shadow-2xs hover:border-[#ff9d31]"
                        style={{ color: NAVY }}
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: 3D Perspective Wireframe Grid & Floating Tech Logo Pins */}
          <div className="lg:col-span-7 relative h-[280px] sm:h-[350px] lg:h-[400px] w-full flex items-center justify-center overflow-hidden lg:overflow-visible">
            {/* 3D Perspective Grid Floor */}
            <div className="absolute inset-0 flex items-end justify-center pointer-events-none overflow-hidden pb-3 sm:pb-4">
              <div
                className="w-[140%] sm:w-[120%] h-[220px] sm:h-[280px] lg:h-[320px] opacity-70"
                style={{
                  perspective: "600px",
                  perspectiveOrigin: "50% 10%",
                }}
              >
                <div
                  className="w-full h-full"
                  style={{
                    transform: "rotateX(68deg)",
                    transformOrigin: "bottom center",
                    backgroundImage: `
                      linear-gradient(to right, rgba(0, 0, 0, 0.08) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(0, 0, 0, 0.08) 1px, transparent 1px)
                    `,
                    backgroundSize: "44px 44px",
                    maskImage:
                      "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 40%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.7) 40%, transparent 100%)",
                  }}
                />
              </div>
            </div>

            {/* Dynamic Animated Floating Tech Pins (Soft & Visible Cascading Emergence) */}
            <div className="relative w-full h-full z-10">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={currentCategory.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 will-change-transform transform-gpu"
                >
                  {currentCategory.items.map((item, index) => {
                    const cardClass = CARD_SIZES[item.size] || CARD_SIZES.md;
                    const logoClass = LOGO_SIZES[item.size] || LOGO_SIZES.md;

                    return (
                      <motion.div
                        key={item.name}
                        initial={{
                          opacity: 0,
                          y: 65,
                          scale: 0.75,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                        }}
                        transition={{
                          duration: 0.85,
                          delay: index * 0.065,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="absolute flex flex-col items-center group cursor-pointer will-change-transform transform-gpu"
                        style={{
                          left: `${item.x}%`,
                          top: `${item.y}%`,
                          transform: "translate(-50%, -50%)",
                        }}
                      >
                        {/* Floating Tech Logo Card with Soft GPU Floating */}
                        <div
                          style={{
                            animationDelay: `${(index % 4) * 0.55}s`,
                          }}
                          className={`animate-soft-float relative ${cardClass} rounded-xl sm:rounded-2xl bg-white border border-zinc-200/90 shadow-[0_6px_18px_rgba(0,0,0,0.06)] sm:shadow-[0_10px_24px_rgba(0,0,0,0.07)] flex items-center justify-center p-1.5 sm:p-2.5 transition-all duration-300 group-hover:scale-120 group-hover:border-[#ff9d31] group-hover:shadow-[0_14px_30px_rgba(255,157,49,0.25)] group-hover:z-30`}
                        >
                          {/* Inner Subtle Surface */}
                          <div className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-white to-zinc-50/60" />

                          {item.IconComponent ? (
                            <item.IconComponent
                              className={`${logoClass} object-contain shrink-0 relative z-10 filter drop-shadow-xs transition-transform duration-200`}
                            />
                          ) : (
                            <img
                              src={item.logo}
                              alt={item.name}
                              loading="eager"
                              className={`${logoClass} object-contain shrink-0 relative z-10 filter drop-shadow-xs transition-transform duration-200`}
                              onError={(e) => {
                                e.currentTarget.style.display = "none";
                              }}
                            />
                          )}

                          {/* Hover Tooltip showing Tech Name & Role */}
                          <div className="pointer-events-none absolute -top-9 sm:-top-10 left-1/2 -translate-x-1/2 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-zinc-900 border border-zinc-800 text-[10px] sm:text-[11px] font-bold text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-40">
                            {item.name}
                            <span className="text-[8px] sm:text-[9px] text-zinc-400 font-normal ml-1 sm:ml-1.5">
                              ({item.role})
                            </span>
                          </div>
                        </div>

                        {/* Vertical Stem Line Connecting Logo to 3D Grid Floor */}
                        <motion.div
                          initial={{ scaleY: 0, opacity: 0 }}
                          animate={{ scaleY: 1, opacity: 1 }}
                          transition={{
                            duration: 0.85,
                            delay: index * 0.065,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="w-[1.5px] bg-gradient-to-b from-zinc-400 via-zinc-300 to-transparent origin-bottom transition-opacity group-hover:from-[#ff9d31] group-hover:opacity-100"
                          style={{
                            height: `clamp(35px, 12vw, ${item.stem}px)`,
                          }}
                        />

                        {/* Grid Intersection Ground Pin Dot */}
                        <motion.div
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{
                            duration: 0.6,
                            delay: index * 0.065,
                            ease: "easeOut",
                          }}
                          className="w-1.5 h-1.5 rounded-full bg-zinc-400 shadow-[0_0_6px_rgba(0,0,0,0.12)] group-hover:bg-[#ff9d31] group-hover:scale-150 transition-all"
                        />
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Inverted Curve Cut (Matching Navbar Center Tab Dimensions & Inverted Curvature) ── */}
      <div className="hidden lg:block absolute left-1/2 bottom-0 -translate-x-1/2 z-20 w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] pointer-events-none">
        {/* Left Bottom Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -left-[19.5px] bottom-0 z-10 text-white"
        >
          <path d="M 20 20 L 0 20 C 11.046 20 20 11.046 20 0 Z" fill="currentColor" />
        </svg>

        {/* Right Bottom Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -right-[19.5px] bottom-0 z-10 text-white"
        >
          <path d="M 0 20 L 20 20 C 8.954 20 0 11.046 0 0 Z" fill="currentColor" />
        </svg>

        {/* Central White Cutout Body at Bottom */}
        <div
          className="w-full h-[54px] bg-white"
          style={{
            borderTopLeftRadius: "16px",
            borderTopRightRadius: "16px",
          }}
        />
      </div>
    </section>
  );
}
