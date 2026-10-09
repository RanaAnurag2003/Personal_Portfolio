import React, { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  Check,
  X,
} from "lucide-react";

import ServiceHeroSection from "./ServiceHeroSection";
import SolutionDeliveryTimeline from "../solutions/shared/SolutionDeliveryTimeline";
import FaqSection from "../home/FaqSection";
import { api } from "../../api/client";
import NotFoundPage from "../../pages/NotFoundPage";

// Smooth Count-Up Animation Component on Viewport Entrance
function AnimatedCountUp({
  to,
  prefix = "",
  suffix = "",
  decimals = 0,
  className = "",
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const isInView = useInView(ref, { amount: 0.4 });
  const count = useMotionValue(reduce ? to : 0);
  const controls = useRef(null);

  const format = (n) => {
    const formattedNum = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toString();
    return `${prefix}${formattedNum}${suffix}`;
  };

  const text = useTransform(count, (v) => format(v));

  useEffect(() => {
    if (reduce) {
      count.set(to);
      return;
    }
    if (isInView && count.get() !== to) {
      controls.current = animate(count, to, {
        duration: 1.8,
        ease: [0.16, 1, 0.3, 1],
        onComplete: () => {
          controls.current = null;
        },
      });
    } else if (!isInView) {
      controls.current?.stop();
      controls.current = null;
      count.set(0);
    }
  }, [isInView, reduce, to, count]);

  return (
    <span ref={ref} className={`inline-block whitespace-nowrap ${className}`}>
      <motion.span>{text}</motion.span>
    </span>
  );
}

// Timeline steps matching FoodDeliveryPage timeline pattern
const AI_AGENT_TIMELINE_STEPS = [
  {
    number: "01",
    duration: "WEEK 1–2",
    label: "DISCOVERY & ARCHITECTURE",
    title: "Discovery, Workflow Mapping & Topology Setup",
    description: "Deconstruct business operations into deterministic steps, map API touchpoints, establish security compliance rules, and select optimal agent topology.",
    details: [
      "Agent architecture blueprint & supervisor-worker topology setup",
      "API & database connector mapping (REST, GraphQL, SQL, Vector DBs)",
      "Task decomposition schema & function-calling execution rules",
      "Security compliance & prompt injection guardrail spec definition",
    ],
  },
  {
    number: "02",
    duration: "WEEK 3–5",
    label: "LOGIC & MEMORY BUILD",
    title: "Agent Logic, Tool Connectors & Memory RAG Layer",
    description: "Configure agent roles, system prompts, function schemas, vector databases, and episodic memory layers using LangGraph & CrewAI.",
    details: [
      "Multi-agent state graph & LangGraph orchestration pipeline build",
      "Pinecone / Qdrant vector DB indexing & hybrid RAG search setup",
      "Bi-directional API connectors for ERP, CRM & database tools",
      "NeMo / Llama Guard prompt injection & cost limit engines",
    ],
  },
  {
    number: "03",
    duration: "WEEK 6–8",
    label: "TESTING & MLOPS LAUNCH",
    title: "Trajectory Evaluation, MLOps Observability & Launch",
    description: "Conduct trajectory evaluation, stress testing, and edge-case validation. Deploy agent microservices to AWS/GCP GPU clusters with real-time observability.",
    details: [
      "Production container deployment via Docker & Kubernetes clusters",
      "LangSmith / Arize Phoenix trajectory monitoring dashboard",
      "Human-in-the-loop (HITL) approval gate UI interface",
      "Automated regression test suite & team operational handoff",
    ],
  },
];

const DEFAULT_BUILD_VS_BUY = [
  {
    feature: "Time to launch",
    scratch: "6–9 months",
    probey: "6–8 weeks",
    saas: "1–2 weeks",
  },
  {
    feature: "Upfront cost",
    scratch: "$200K – $500K",
    probey: "$35K – $80K",
    saas: "$500 – $2,000/mo",
  },
  {
    feature: "Customization ceiling",
    scratch: "Unlimited",
    probey: "Unlimited (Full Source Code)",
    saas: "Rigid Config Only",
  },
  {
    feature: "Code & Data Ownership",
    scratch: "100% yours",
    probey: "100% yours + Transferable IP",
    saas: "Vendor's platform lock-in",
  },
  {
    feature: "Ongoing cost",
    scratch: "Full ML engineering team ($30k+/mo)",
    probey: "Retainer or Self-Managed",
    saas: "API markup + seat fees",
  },
];

const DEFAULT_GOOD_FIT = [
  {
    title: "Complex multi-step workflows",
    desc: "Operations requiring branching logic, API calls, tool execution, and state persistence.",
  },
  {
    title: "Proprietary database integrations",
    desc: "Connecting AI agents directly to PostgreSQL, Snowflake, Salesforce, and internal APIs.",
  },
  {
    title: "High compliance requirements",
    desc: "SOC2, HIPAA, or strict audit trail mandates requiring human-in-the-loop validation gates.",
  },
];

const DEFAULT_NOT_FIT = [
  {
    title: "Simple single-prompt chatbots",
    desc: "Basic Q&A bots without tool execution or state graph requirements.",
  },
  {
    title: "Zero IT / Developer resources",
    desc: "Teams needing no-code web wrappers rather than custom-built agent microservices.",
  },
  {
    title: "No structured data or APIs",
    desc: "Workflows that rely entirely on unstructured manual physical paperwork without digitized APIs.",
  },
];

export default function ServiceDetailPage({ onNavigate }) {
  const { slug } = useParams();
  const currentSlug = slug || 'ai-agent-development';
  const [dbService, setDbService] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTelemetryTab, setActiveTelemetryTab] = useState("trajectories");
  const [hitlApproved, setHitlApproved] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);
    api.getServiceBySlug(currentSlug)
      .then((data) => {
        if (isMounted) setDbService(data?.data || data);
      })
      .catch((err) => {
        console.error("Failed to fetch service:", err);
        if (isMounted) setDbService(null);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [currentSlug]);

  const heroBadge = dbService?.badge || dbService?.hero?.badge || "SERVICE";
  const heroTitle = dbService?.title || dbService?.hero?.heading || "";
  const heroDescription = dbService?.hero?.description || dbService?.description || "";
  const heroBgImage = dbService?.hero?.bgImage || dbService?.heroImage || "/images/ai_agent_hero_robot_avatar.webp";
  const categoryName = dbService?.category || "";
  const subcategoryName = dbService?.subcategory || "";

  // Dynamic SEO Metadata & JSON-LD Injection Effect
  useEffect(() => {
    if (!dbService) return;
    window.scrollTo({ top: 0, behavior: "smooth" });

    const metaTitle = dbService?.seo?.metaTitle || `${heroTitle} | Probesoft Services`;
    const metaDesc = dbService?.seo?.metaDescription || heroDescription || `Explore ${heroTitle} services by Probesoft. Enterprise software solutions.`;
    const canonical = dbService?.seo?.canonicalUrl || `https://probsoft.probeyservices.tech/services/${currentSlug}`;

    document.title = metaTitle;

    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement("meta");
      descMeta.name = "description";
      document.head.appendChild(descMeta);
    }
    descMeta.content = metaDesc;

    // OpenGraph
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.content = metaTitle;

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement("meta");
      ogDesc.setAttribute("property", "og:description");
      document.head.appendChild(ogDesc);
    }
    ogDesc.content = metaDesc;

    // JSON-LD Structured Data Schema (Service & BreadcrumbList)
    const jsonLdId = "service-jsonld-schema";
    let scriptEl = document.getElementById(jsonLdId);
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = jsonLdId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }

    const schemaGraph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://probsoft.probeyservices.tech" },
            { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://probsoft.probeyservices.tech/services" },
            { "@type": "ListItem", "position": 3, "name": categoryName, "item": `https://probsoft.probeyservices.tech/services#${categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}` },
            { "@type": "ListItem", "position": 4, "name": heroTitle, "item": canonical }
          ]
        },
        {
          "@type": "Service",
          "name": heroTitle,
          "provider": {
            "@type": "Organization",
            "name": "Probesoft",
            "url": "https://probsoft.probeyservices.tech"
          },
          "serviceType": categoryName,
          "description": metaDesc,
          "url": canonical
        }
      ]
    };
    scriptEl.textContent = JSON.stringify(schemaGraph);
  }, [currentSlug, dbService, heroTitle, heroDescription, categoryName]);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] w-full items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#ff9d31] border-t-transparent"></div>
      </div>
    );
  }

  if (!dbService) {
    return <NotFoundPage />;
  }

  const overviewTitle = dbService.overview?.heading || "";
  const overviewParagraphs = dbService.overview?.paragraphs || [];

  const quickAnswer = dbService.quickAnswer || {
    title: `What is ${heroTitle}?`,
    description: heroDescription
  };

  const metrics1 = dbService.hero?.stats?.map(s => {
    const valueStr = s.value || "0";
    const prefixMatch = valueStr.match(/^[^0-9]+/);
    const suffixMatch = valueStr.match(/[^0-9.]+$/);
    const numMatch = valueStr.match(/[0-9.]+/);
    return {
      value: numMatch ? parseFloat(numMatch[0]) : 0,
      label: s.label,
      prefix: prefixMatch ? prefixMatch[0] : "",
      suffix: suffixMatch ? suffixMatch[0] : ""
    };
  }) || [];

  const whatWeDeliver = dbService.capabilities?.map(c => ({
    title: c.title,
    desc: c.description
  })) || [];

  const goodFit = (dbService.goodFit && dbService.goodFit.length > 0)
    ? dbService.goodFit
    : (dbService.whyUs && dbService.whyUs.length > 0
        ? dbService.whyUs.map(w => ({ title: w.title, desc: w.desc }))
        : DEFAULT_GOOD_FIT);

  const notFit = (dbService.notFit && dbService.notFit.length > 0)
    ? dbService.notFit
    : DEFAULT_NOT_FIT;
  
  const techStack = dbService.technologies ? [
    { category: "Frameworks", items: dbService.technologies.frameworks?.join(" · ") || "" },
    { category: "Models & Infra", items: dbService.technologies.models?.join(" · ") || "" },
    { category: "Databases", items: dbService.technologies.vectorDatabases?.join(" · ") || "" },
    { category: "Observability", items: dbService.technologies.mlopsObservability?.join(" · ") || "" }
  ].filter(t => t.items) : [];

  const timelineSteps = dbService.process?.map((p, idx) => ({
    number: p.step || `0${idx + 1}`,
    duration: p.duration,
    label: p.title?.toUpperCase(),
    title: p.title,
    description: p.description,
    details: p.deliverables || []
  })) || [];

  const buildVsBuy = (dbService.buildVsBuy && dbService.buildVsBuy.length > 0)
    ? dbService.buildVsBuy
    : DEFAULT_BUILD_VS_BUY;
  const faqs = dbService.faqs || [];
  const siblingServices = dbService.relatedServices || [];



  return (
    <div className="w-full bg-white text-black font-valley antialiased selection:bg-[#F4784B] selection:text-white overflow-x-clip relative">
      
      {/* ── 1. THEME-ALIGNED STICKY HERO SECTION ── */}
      <ServiceHeroSection
        badge={heroBadge}
        title={heroTitle}
        description={heroDescription}
        breadcrumb={[
          { label: "Home", page: "home" },
          { label: "Services", page: "services" },
          ...(categoryName ? [{ label: categoryName, page: "services" }] : []),
          { label: heroTitle }
        ]}
        primaryCtaText="Schedule a strategy call"
        secondaryCtaText="Explore capabilities"
        bgImage={heroBgImage}
        onPrimaryClick={() => onNavigate && onNavigate("contact")}
        onSecondaryClick={() => {
          const el = document.getElementById("pricing-section");
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }}
        onNavigate={onNavigate}
      />

      {/* ── 2. SCROLLING CONTENT WRAPPER ── */}
      <div className="relative z-20 bg-white">

        {/* ── BLENND SECTION 1: OVERVIEW & META SIDEBAR HEADER ── */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-0 font-valley">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              
              {/* Left Meta Sidebar */}
              <div className="lg:col-span-4 flex flex-col gap-8 pt-1">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                    <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                      CATEGORY
                    </p>
                  </div>
                  <span className="text-base sm:text-lg font-urbanist font-bold text-zinc-900 block">
                    {categoryName} {subcategoryName ? `/ ${subcategoryName.replace(/CORE AI & AGENTS/i, 'Core AI')}` : ""}

                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                    <p className="text-[#ff9d31] text-xs font-semibold uppercase tracking-[0.15em]">
                      {currentSlug === 'ai-agent-development' ? 'AGENT SUITE MODULES' : 'CAPABILITIES & MODULES'}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {whatWeDeliver.slice(0, 5).map((srv, idx) => (
                      <span key={idx} className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700">

                        <span className="w-1.5 h-1.5 rounded-full bg-[#F4784B]" />
                        {srv.title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Overview Paragraphs */}
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                  <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                    SERVICE OVERVIEW
                  </p>
                </div>
                <h2 className="mt-2 font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal mb-6">
                  {(() => {
                    const text = String(overviewTitle);
                    const upper = text.toUpperCase();
                    if (upper.includes("ZERO VENDOR LOCK-IN")) {
                      const parts = upper.split("ZERO VENDOR LOCK-IN");
                      return (
                        <>
                          {parts[0]}
                          <span className="brand-gradient-text block">ZERO VENDOR LOCK-IN.</span>
                        </>
                      );
                    } else if (upper.includes("ZERO LOCK-IN")) {
                      const parts = upper.split("ZERO LOCK-IN");
                      return (
                        <>
                          {parts[0]}
                          <span className="brand-gradient-text block">ZERO VENDOR LOCK-IN.</span>
                        </>
                      );
                    } else if (text.includes(",")) {
                      const lastCommaPos = text.lastIndexOf(",");
                      const firstPart = text.substring(0, lastCommaPos + 1).toUpperCase();
                      const secondPart = text.substring(lastCommaPos + 1).trim().toUpperCase();
                      return (
                        <>
                          {firstPart}{" "}
                          <span className="brand-gradient-text block">{secondPart}</span>
                        </>
                      );
                    }
                    return upper;
                  })()}
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal">
                  {overviewParagraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}

                </div>
              </div>

            </div>
          </div>
        </section>

        
        {/* ── PROTOTYPE SECTION: QUICK ANSWER ── */}
        <section className="py-16 sm:py-20 lg:py-24 bg-zinc-50/80 border-y border-zinc-200/80 font-valley">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                  <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                    QUICK ANSWER
                  </p>
                </div>
                <h2 className="font-urbanist font-bold uppercase text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-zinc-950">
                  {quickAnswer.title || `What is ${heroTitle}?`}
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-zinc-700 leading-relaxed font-normal">
                <p className="text-lg sm:text-xl font-medium text-zinc-900 leading-snug">
                  {quickAnswer.description}

                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. METRIC / COUNTER CARDS GRID 1 ── */}
        {metrics1.length > 0 && (
        <section className="py-6 sm:py-8 bg-white border-0 font-valley">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {metrics1.map((m, idx) => (
                <div key={idx} className="bg-white rounded-2xl sm:rounded-3xl p-8 border-0 shadow-none outline-none text-center group transition-all duration-300">
                  <AnimatedCountUp
                    to={m.value || 0}
                    decimals={m.decimals || 0}
                    prefix={m.prefix || ""}
                    suffix={m.suffix || ""}
                    className="text-3xl sm:text-4xl lg:text-5xl font-urbanist font-extrabold brand-gradient-text block mb-2.5 leading-none tracking-tight"
                  />
                  <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xs mx-auto">
                    {m.label}
                  </p>
                </div>
              ))}

            </div>
          </div>
        </section>
        )}

        
        {/* ── PROTOTYPE SECTION: WHAT WE DELIVER ── */}
        {whatWeDeliver.length > 0 && (
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-0 font-valley">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col mb-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                  WHAT WE DELIVER
                </p>
              </div>
              <h2 className="font-urbanist font-bold uppercase text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-zinc-950">
                Our {heroTitle} services <span className="brand-gradient-text">include:</span>

              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {whatWeDeliver.map((item, idx) => (
                <div key={idx} className="p-7 rounded-3xl bg-[#faf9f6] border border-zinc-200/60 transition-all duration-300 hover:-translate-y-1">
                  <h3 className="font-urbanist font-bold text-xl text-zinc-950 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed font-valley">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}

        {/* ── 3. HERO FULL-WIDTH LAPTOP SHOWCASE WITH INTERACTIVE STATE OVERLAY ── */}
        <section className="py-4 sm:py-5 bg-white border-0 font-valley">
          <div className="w-[85vw] max-w-none mx-auto">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-0 shadow-none outline-none bg-[#09090b] group">
              <img
                src="/images/ai_agent_hero_laptop_mockup.webp"
                alt="Probey AI Agent Development Platform Showcase"
                className="w-full h-auto aspect-[16/7.5] object-cover object-[center_20%] group-hover:scale-[1.01] transition-transform duration-700"
              />
              
              {/* Interactive Floating Pill Badges Overlay */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap gap-2.5 z-20">
                <button
                  type="button"
                  onClick={() => setActiveTelemetryTab("trajectories")}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] font-valley transition-all cursor-pointer shadow-sm backdrop-blur-md ${
                    activeTelemetryTab === "trajectories"
                      ? "bg-white text-zinc-950 border border-zinc-200/90 shadow-md"
                      : "bg-black/75 text-zinc-300 border border-white/15 hover:bg-black/90 hover:text-white"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${activeTelemetryTab === "trajectories" ? "bg-[#ff9d31] animate-pulse" : "bg-zinc-500"}`} />
                  LangGraph Node Graph: Active
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTelemetryTab("rag")}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] font-valley transition-all cursor-pointer shadow-sm backdrop-blur-md ${
                    activeTelemetryTab === "rag"
                      ? "bg-white text-zinc-950 border border-zinc-200/90 shadow-md"
                      : "bg-black/75 text-zinc-300 border border-white/15 hover:bg-black/90 hover:text-white"
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${activeTelemetryTab === "rag" ? "bg-[#ff9d31] animate-pulse" : "bg-zinc-500"}`} />
                  Pinecone RAG Vector Retrieval
                </button>
              </div>

              {/* Interactive Telemetry Inspector Drawer Overlay */}
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 bg-zinc-950/90 backdrop-blur-xl border-0 outline-none rounded-2xl p-4 sm:p-5 max-w-xs sm:max-w-sm text-white shadow-none hidden sm:block font-valley">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white border border-white/15 backdrop-blur-md font-valley">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff9d31] animate-pulse" aria-hidden="true" />
                    Live Agent Telemetry
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider font-valley">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                    99.4% Pass
                  </span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed font-normal font-valley">
                  {activeTelemetryTab === "trajectories"
                    ? "Supervisor Agent executing multi-branch API tool call sequence across 4 worker nodes."
                    : "Hybrid RAG search querying 2,450 enterprise vector embeddings with zero hallucinations."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. THE CHALLENGE (LEFT ALIGNED) ── */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-0 font-valley">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-[950px] mx-auto text-left">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                  THE CHALLENGE
                </p>
              </div>
              <h2 className="mt-2 font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal mb-6">
                Overcoming static prompt bottlenecks and eliminating hallucination risks,{" "}
                <span className="brand-gradient-text">
                  real-time autonomous execution.
                </span>
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal font-valley">
                <p>
                  Most companies attempting to implement generative AI get stuck in single-prompt chat interfaces. These basic LLM setups cannot execute complex multi-step procedures: they lack transactional API access, forget past operational context, fail on edge cases, and run the risk of generating inaccurate outputs directly to customers or systems.
                </p>
                <p>
                  Enterprise workflows demand deterministic reliability: agents must reason through logical branches, query vector databases for verified knowledge, obtain explicit human approval when dealing with sensitive operations, and record every step in audited telemetry dashboards.
                </p>
              </div>
            </div>
          </div>
        </section>

        
        {/* ── PROTOTYPE SECTION: WHO THIS IS FOR (GOOD FIT VS NOT A FIT) ── */}
        {(goodFit.length > 0 || notFit.length > 0) && (
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-0 font-valley">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
              <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                FEASIBILITY &amp; EVALUATION
              </p>
            </div>
            <h2 className="mt-2 font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal mb-12">
              Is AI development{" "}
              <span className="brand-gradient-text">
                right for your business?
              </span>
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Card 1: Good Fit */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group relative flex flex-col justify-between rounded-[28px] sm:rounded-[32px] transition-all duration-300"
              >
                <div className="relative flex flex-col justify-between h-full w-full overflow-hidden rounded-[28px] sm:rounded-[32px] p-8 sm:p-10 bg-white border border-zinc-200/80 shadow-none">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 text-emerald-700 px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] mb-6 font-valley">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      YOU'RE A GOOD FIT IF
                    </span>
                    <h3 className="text-xl sm:text-2xl font-urbanist font-bold uppercase tracking-tight text-[#09090b] mb-4">
                      PRODUCTION READY USE-CASES
                    </h3>
                    <ul className="space-y-4 text-xs sm:text-sm text-zinc-700 mb-8">
                      {goodFit.map((gf, idx) => {
                        const title = typeof gf === "string" ? gf : gf?.title || gf?.desc || "";
                        const desc = typeof gf === "object" ? gf?.desc : "";
                        return (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold text-zinc-900">{title}</span>
                              {desc && desc !== title && <p className="text-zinc-600 text-xs mt-0.5">{desc}</p>}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <button
                    onClick={() => onNavigate && onNavigate("contact")}
                    className="w-full py-3.5 px-6 rounded-full bg-[#09090b] hover:bg-[#F4784B] text-white font-valley font-bold text-xs sm:text-sm transition-all duration-300 border-0 shadow-md cursor-pointer flex items-center justify-between group/btn"
                  >
                    <span>Book a Free Scoping Call</span>
                    <div className="w-7 h-7 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4 text-zinc-900 stroke-[2.3]" />
                    </div>
                  </button>
                </div>
              </motion.div>

              {/* Card 2: Not a Fit */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group relative flex flex-col justify-between rounded-[28px] sm:rounded-[32px] transition-all duration-300"
              >
                <div className="relative flex flex-col justify-between h-full w-full overflow-hidden rounded-[28px] sm:rounded-[32px] p-8 sm:p-10 bg-[#09090b] text-white border-0 shadow-none">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-rose-500/15 text-rose-400 px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] mb-6 border border-rose-500/20 font-valley">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-400 animate-pulse" />
                      YOU'RE NOT A FIT IF
                    </span>
                    <h3 className="text-xl sm:text-2xl font-urbanist font-bold uppercase tracking-tight text-white mb-4">
                      ALTERNATIVE SCOPE REQUIRED
                    </h3>
                    <ul className="space-y-4 text-xs sm:text-sm text-zinc-300 mb-8">
                      {notFit.map((nf, idx) => {
                        const title = typeof nf === "string" ? nf : nf?.title || nf?.desc || "";
                        const desc = typeof nf === "object" ? nf?.desc : "";
                        return (
                          <li key={idx} className="flex items-start gap-3">
                            <X className="w-4.5 h-4.5 text-rose-400 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-bold text-white">{title}</span>
                              {desc && desc !== title && <p className="text-zinc-300 text-xs mt-0.5">{desc}</p>}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <button
                    onClick={() => onNavigate && onNavigate("contact")}
                    className="w-full py-3.5 px-6 rounded-full bg-white text-[#09090b] hover:bg-zinc-100 font-valley font-bold text-xs sm:text-sm transition-all duration-300 border-0 shadow-md cursor-pointer flex items-center justify-between group/btn"
                  >
                    <span>Talk to an Engineer First</span>
                    <div className="w-7 h-7 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4 text-zinc-900 stroke-[2.3]" />
                    </div>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        )}

        {/* ── 5. FULL-WIDTH TELEMETRY DESKTOP MONITOR SHOWCASE WITH INTERACTIVE METRIC HOTSPOTS ── */}
        <section className="pt-4 pb-2 sm:pt-5 sm:pb-2.5 bg-white border-0 font-valley">
          <div className="w-[85vw] max-w-none mx-auto">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-0 shadow-none outline-none bg-[#faf9f6] group">
              <img
                src="/images/ai_agent_telemetry_dashboard.webp"
                alt="AI Agent Telemetry Control Center Desktop Monitor"
                className="w-full h-auto aspect-[16/7.5] object-cover object-[center_20%] group-hover:scale-[1.01] transition-transform duration-700"
              />

              {/* Interactive Hotspot Badges Overlaid on Monitor UI */}
              <div className="absolute top-1/4 left-1/3 z-20">
                <div className="group/spot relative flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-6 w-6 rounded-full bg-orange-400 opacity-75" />
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-[#ff9d31] text-zinc-950 text-[10px] font-bold shadow-md cursor-pointer font-valley">
                    1
                  </span>
                  <div className="absolute left-7 top-0 w-48 bg-zinc-950/90 backdrop-blur-md border-0 outline-none p-2.5 rounded-xl text-white text-[11px] opacity-0 group-hover/spot:opacity-100 transition-opacity pointer-events-none shadow-none font-valley">
                    <p className="font-urbanist font-bold text-orange-400">Trajectory Graph</p>
                    <p className="text-zinc-300 font-valley">Live multi-branch execution path visualization.</p>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/3 right-1/4 z-20">
                <div className="group/spot relative flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-6 w-6 rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white text-[10px] font-bold shadow-md cursor-pointer font-valley">
                    2
                  </span>
                  <div className="absolute right-7 top-0 w-48 bg-zinc-950/90 backdrop-blur-md border-0 outline-none p-2.5 rounded-xl text-white text-[11px] opacity-0 group-hover/spot:opacity-100 transition-opacity pointer-events-none shadow-none font-valley">
                    <p className="font-urbanist font-bold text-emerald-400">99.4% Accuracy</p>
                    <p className="text-zinc-300 font-valley">Pass rate on automated regression prompt suites.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── 6. DUAL DEVICE GALLERY ROW (TABLET + MOBILE WITH INTERACTIVE CONTROLS) ── */}
        <section className="pt-2 pb-4 sm:pt-2.5 sm:pb-5 bg-white border-0 font-valley">
          <div className="w-[85vw] max-w-none mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              
              {/* Left Device: Tablet Workflow Builder */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-0 shadow-none outline-none bg-[#faf9f6] group aspect-[16/10] sm:aspect-[16/9.5]">
                <img
                  src="/images/ai_agent_workflow_tablet.webp"
                  alt="Multi-Agent Execution Tablet Interface"
                  className="w-full h-full object-cover object-[center_20%] group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-black/80 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-white border border-white/15 shadow-sm font-valley">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff9d31] shrink-0" aria-hidden="true" />
                  <span>LangGraph Supervisor Workflow Builder</span>
                </div>
              </div>

              {/* Right Device: Mobile Workspace App */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-0 shadow-none outline-none bg-[#faf9f6] group aspect-[16/10] sm:aspect-[16/9.5]">
                <img
                  src="/images/ai_agent_mobile_app.webp"
                  alt="AI Agent Mobile Workspace App"
                  className="w-full h-full object-cover object-[center_20%] group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-black/80 backdrop-blur-md px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-white border border-white/15 shadow-sm font-valley">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff9d31] shrink-0" aria-hidden="true" />
                  <span>Mobile Copilot Real-Time Tool Execution</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── 7. THE SOLUTION (RIGHT ALIGNED) ── */}
        <section className="pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-12 lg:pb-14 bg-white border-0 font-valley">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-[950px] mx-auto text-left">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                  THE SOLUTION
                </p>
              </div>
              <h2 className="mt-2 font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal mb-6">
                A multi-agent swarm architecture engineered for enterprise operations,{" "}
                <span className="brand-gradient-text">
                  built around task execution.
                </span>
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal font-valley">
                <p>
                  Probey Services structures AI agents around how actual human teams execute work. We deploy supervisor-worker agent networks built on LangGraph where specialized domain agents handle discrete steps — such as data extraction, API tool execution, validation, and notification broadcast.
                </p>
                <p>
                  Every agent is equipped with episodic memory, vector document retrieval, NeMo prompt injection guardrails, and automated cost limiters to guarantee maximum accuracy and security.
                </p>
              </div>
            </div>
          </div>
        </section>

        
        {/* ── PROTOTYPE SECTION: TECH STACK ── */}
        <section className="pt-8 sm:pt-10 lg:pt-12 pb-16 sm:pb-20 lg:pb-24 bg-white border-0 font-valley">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col mb-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                  TECH STACK
                </p>
              </div>
              <h2 className="font-urbanist font-bold uppercase text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-zinc-950">
                Technologies we use for <span className="brand-gradient-text">AI development.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {techStack.map((tech, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-[#faf9f6]">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#F4784B] mb-3">
                    {tech.category}
                  </p>
                  <p className="text-sm font-medium text-zinc-800 leading-relaxed">
                    {tech.items}
                  </p>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* ── 8. FULL-WIDTH KDS OPS CONSOLE SHOWCASE WITH INTERACTIVE HITL BUTTON ── */}
        <section className="py-4 sm:py-5 bg-white border-0 font-valley">
          <div className="w-[85vw] max-w-none mx-auto">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border-0 shadow-none outline-none bg-[#faf9f6] group">
              <img
                src="/images/ai_agent_kds_console.webp"
                alt="AI Agent Human-In-The-Loop Approval Ops Console"
                className="w-full h-auto aspect-[16/7.5] object-cover object-[center_20%] group-hover:scale-[1.01] transition-transform duration-700"
              />

              {/* Interactive Human-In-The-Loop Approval Action Drawer */}
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 bg-zinc-950/90 backdrop-blur-xl border-0 outline-none rounded-2xl p-4 sm:p-5 max-w-sm text-white shadow-none font-valley">
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white border border-white/15 backdrop-blur-md font-valley">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff9d31] animate-pulse" aria-hidden="true" />
                    Human-In-The-Loop Gate
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff9d31]/15 text-[#ff9d31] border border-[#ff9d31]/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider font-valley">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff9d31]" aria-hidden="true" />
                    Awaiting Review
                  </span>
                </div>
                <p className="text-xs text-zinc-300 mb-4 leading-relaxed font-valley">
                  Task <span className="font-mono text-white bg-white/10 px-1.5 py-0.5 rounded">#AGENT-ORBIT</span> requested transactional write access to Production DB.
                </p>

                {hitlApproved !== null ? (
                  <div className={`p-2.5 rounded-full text-center text-[11px] font-bold uppercase tracking-wider font-valley ${
                    hitlApproved ? "bg-emerald-950/90 border border-emerald-600 text-emerald-400" : "bg-rose-950/90 border border-rose-600 text-rose-400"
                  }`}>
                    {hitlApproved ? "✓ Transaction Authorized" : "✕ Action Denied By Admin"}
                  </div>
                ) : (
                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      onClick={() => setHitlApproved(true)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#ff9d31] hover:bg-[#f4784b] text-zinc-950 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm hover:scale-[1.02] active:scale-[0.98] font-valley"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Approve</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setHitlApproved(false)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-zinc-800/90 hover:bg-zinc-700 text-white border border-white/15 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-sm hover:scale-[1.02] active:scale-[0.98] font-valley"
                    >
                      <X className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Deny</span>
                    </button>
                  </div>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* ── 9. THE RESULTS & IMPACT (RIGHT ALIGNED) ── */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-0 font-valley">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="max-w-[950px] mx-auto text-left">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                  THE RESULTS &amp; IMPACT
                </p>
              </div>
              <h2 className="mt-2 font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal mb-6">
                Launch production AI agents in 6–8 weeks with complete engineering autonomy,{" "}
                <span className="brand-gradient-text">
                  100% source code ownership.
                </span>
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-zinc-600 leading-relaxed font-normal font-valley">
                <p>
                  Our agent development model delivers immediate speed-to-value. Enterprises transition from proof-of-concept to live operational deployment in 6 to 8 weeks, with 100% ownership of state graph code, tool schemas, and custom prompts.
                </p>
                <p>
                  With zero vendor lock-in or recurring per-seat API markups, you maintain total control over model providers, vector indexing databases, and private cloud deployment.
                </p>
              </div>
            </div>
          </div>
        </section>

        
        {/* ── PROTOTYPE SECTION: METRIC-LED AI CASE STUDIES ── */}
        <section className="py-16 sm:py-20 lg:py-24 bg-zinc-50/80 border-y border-zinc-200/80 font-valley">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col mb-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                  AI DEVELOPMENT PROJECTS
                </p>
              </div>
              <h2 className="font-urbanist font-bold uppercase text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-zinc-950">
                Work we've shipped in this category. <span className="brand-gradient-text">Metric-led.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-valley">
              <div className="p-8 rounded-3xl bg-white border border-zinc-200/70 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 text-zinc-800 text-[11px] font-bold uppercase tracking-wider mb-4 font-valley">
                    Legal AI · UK · 8 weeks
                  </span>
                  <h3 className="font-urbanist font-bold text-2xl text-zinc-950 mb-3">
                    22 hours a week saved for a 40-person legal team.
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-6 font-valley">
                    Cited-answer RAG on contract library. Audit-logged. Zero hallucinated citations in 12 months of production.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#F4784B] font-valley">
                  <span>View Case Study Outcome</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </div>

              <div className="p-8 rounded-3xl bg-white border border-zinc-200/70 shadow-xs flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-zinc-100 text-zinc-800 text-[11px] font-bold uppercase tracking-wider mb-4 font-valley">
                    D2C Support · US · 6 weeks
                  </span>
                  <h3 className="font-urbanist font-bold text-2xl text-zinc-950 mb-3">
                    64% ticket deflection for a US D2C beauty brand.
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-6 font-valley">
                    GPT-4o + product catalog RAG + human handoff. Escalation logic tuned per intent type with zero error rate.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#F4784B] font-valley">
                  <span>View Case Study Outcome</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 10. METRIC / COUNTER CARDS GRID 2 ── */}
        <section className="py-6 sm:py-8 bg-white font-valley border-0">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              
              <div className="bg-white rounded-2xl sm:rounded-3xl p-8 border-0 shadow-none outline-none text-center group transition-all duration-300">
                <AnimatedCountUp
                  to={78}
                  suffix="%"
                  className="text-3xl sm:text-4xl lg:text-5xl font-urbanist font-extrabold brand-gradient-text block mb-2.5 leading-none tracking-tight"
                />
                <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xs mx-auto font-valley">
                  Automated ticket &amp; workflow resolution rate
                </p>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-8 border-0 shadow-none outline-none text-center group transition-all duration-300">
                <AnimatedCountUp
                  to={99.2}
                  decimals={1}
                  suffix="%"
                  className="text-3xl sm:text-4xl lg:text-5xl font-urbanist font-extrabold brand-gradient-text block mb-2.5 leading-none tracking-tight"
                />
                <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xs mx-auto font-valley">
                  Financial &amp; compliance verification accuracy
                </p>
              </div>

              <div className="bg-white rounded-2xl sm:rounded-3xl p-8 border-0 shadow-none outline-none text-center group transition-all duration-300">
                <AnimatedCountUp
                  to={4.2}
                  decimals={1}
                  prefix=""
                  suffix="x"
                  className="text-3xl sm:text-4xl lg:text-5xl font-urbanist font-extrabold brand-gradient-text block mb-2.5 leading-none tracking-tight"
                />
                <p className="text-sm sm:text-base text-zinc-700 font-medium leading-relaxed max-w-xs mx-auto font-valley">
                  Faster operational workflow execution speed
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ── 11. EXPLORE MORE RELATED SERVICES CARDS GRID ── */}
        <section className="relative overflow-hidden w-full py-16 sm:py-20 lg:py-24 bg-[#f7f4ee] border-0 font-valley">
          {/* ── Top Inverted Curve Cut (Matching Food Delivery & FAQ Section Design) ── */}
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

            {/* Central Cutout Body */}
            <div
              className="w-full h-[54px] bg-white"
              style={{
                borderBottomLeftRadius: "16px",
                borderBottomRightRadius: "16px",
              }}
            />
          </div>

          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 sm:mb-12 gap-4 pb-6 border-b border-black/10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
                  <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                    RELATED AI SERVICES
                  </p>
                </div>
                <h2 className="uppercase font-urbanist font-bold text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px]">
                  Explore sibling <span className="brand-gradient-text">AI capabilities</span>.
                </h2>
              </div>
              
              <button
                onClick={() => onNavigate && onNavigate("services")}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-900 transition-colors hover:text-[#ff9d31] cursor-pointer font-valley"
              >
                <span>View All Services</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-9 md:gap-10 lg:gap-12 xl:gap-14">
              {siblingServices.map((sib, sIdx) => {
                const targetUrl = `/services/${sib.slug || sib.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
                return (
                  <div
                    key={sIdx}
                    onClick={() => onNavigate && onNavigate(targetUrl)}
                    className="group flex flex-col cursor-pointer text-left"
                  >
                    <div className="relative w-full transition-all duration-700 ease-out group-hover:-translate-y-2.5">
                      <div
                        className="relative h-[340px] sm:h-[380px] md:h-[400px] w-full overflow-hidden rounded-[28px] sm:rounded-[32px] border-0 outline-none shadow-none isolate"
                        style={{ transform: "translate3d(0,0,0)", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}
                      >
                        <img
                          src={sib.image || "/images/ai_rag_vector_db_card.webp"}
                          alt={sib.name}
                          className="h-full w-full object-cover object-center border-0 outline-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />

                        {/* Bottom Bar: Arrow Button (Right - visible when not hovering bottom notch) */}
                        <div className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-10 flex items-center justify-end pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
                          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-all duration-400 ease-out group-hover:rotate-45 group-hover:scale-105 shadow-none border-0 outline-none pointer-events-auto">
                            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-900 stroke-[2.3]" />
                          </div>
                        </div>
                      </div>

                      {/* Bottom-Right Cutout Notch Tag (Blog Card Architecture) */}
                      <div className="absolute -bottom-[2px] -right-[2px] z-20 bg-[#f7f4ee] rounded-br-[28px] sm:rounded-br-[32px] rounded-tl-[24px] pt-3.5 pr-5 pb-4 pl-5 sm:pt-4 sm:pr-5.5 sm:pb-4.5 sm:pl-5.5 text-left translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto border-0 shadow-none outline-none">
                        <svg
                          width="28"
                          height="28"
                          viewBox="0 0 28 28"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="pointer-events-none absolute right-[calc(100%-1px)] bottom-0 text-[#f7f4ee] block border-none outline-none"
                          shapeRendering="geometricPrecision"
                        >
                          <path
                            d="M 28 28 L 0 28 C 15.464 28 28 15.464 28 0 Z"
                            fill="currentColor"
                          />
                        </svg>
                        <div className="inline-flex items-center gap-2.5 pl-4 sm:pl-5 pr-1.5 py-1.5 sm:py-2 rounded-full bg-black text-white font-urbanist font-semibold text-xs sm:text-sm tracking-wide border-0 outline-none shadow-none">
                          <span>Explore Capability</span>
                          <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#ff9d31] text-white flex items-center justify-center shrink-0">
                            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                          </span>
                        </div>
                      </div>
                    </div>
                    <h3 className="font-urbanist font-bold text-lg sm:text-xl text-zinc-950 mt-3.5 group-hover:text-[#ff9d31] transition-colors duration-300">
                      {sib.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 font-normal mt-1">
                      {sib.subtitle}
                    </p>
                  </div>
                );
              })}

            </div>

          </div>
        </section>

        {/* ── 12. BUILD VS BUY COMPARISON TABLE ── */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-0 font-valley">
          <div className="w-[90vw] max-w-none mx-auto">
            
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 px-2 sm:px-4">
              <div>
                <span className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] block mb-2 font-valley">
                  BUY VS BUILD COMPARISON
                </span>
                <h2 className="font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-zinc-950">
                  Build from scratch or buy a SaaS,{" "}
                  <span className="brand-gradient-text">or start from our AI agent platform?</span>
                </h2>
              </div>
            </div>

            <div className="relative group font-valley">
              <div className="relative isolate w-full overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12 text-zinc-900 bg-[#fcfaf5] border-0 shadow-none transition-all duration-500">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-separate border-spacing-y-3 min-w-[700px]">
                    <thead>
                      <tr className="text-[11px] sm:text-xs font-urbanist font-bold uppercase tracking-[0.15em] text-[#ff9d31]">
                        <th className="py-3 px-5">COMPARE ON</th>
                        <th className="py-3 px-5">BUILD FROM SCRATCH</th>
                        <th className="py-3 px-5">PROBEY AI PLATFORM</th>
                        <th className="py-3 px-5">GENERIC SAAS</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm sm:text-base">
                      {buildVsBuy.map((row, rIdx) => {

                        const isFeatured = row.feature === "Code & Data Ownership";
                        return (
                          <tr
                            key={rIdx}
                            className={
                              isFeatured
                                ? "bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-amber-200/30 backdrop-blur-md border-0 rounded-2xl transition-all duration-300 shadow-none"
                                : "bg-white border-0 transition-all duration-200 hover:bg-amber-50/50 rounded-2xl"
                            }
                          >
                            <td className="py-4.5 px-5 font-bold text-zinc-950 text-base sm:text-lg font-urbanist rounded-l-2xl">
                              <div>{row.feature}</div>
                              {isFeatured && (
                                <span className="inline-block mt-1 px-2.5 py-0.5 rounded brand-gradient text-white text-[9.5px] font-extrabold uppercase tracking-wider shadow-xs font-valley">
                                  KEY ADVANTAGE
                                </span>
                              )}
                            </td>
                            <td className="py-4.5 px-5 font-medium text-zinc-600 font-valley">
                              {row.scratch}
                            </td>
                            <td className="py-4.5 px-5 font-bold brand-gradient-text text-base sm:text-lg font-montserrat">
                              {row.probey}
                            </td>
                            <td className="py-4.5 px-5 font-medium text-zinc-600 rounded-r-2xl font-valley">
                              {row.saas}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ── 13. LAUNCH TIMELINE ── */}
        <SolutionDeliveryTimeline steps={timelineSteps} />

        
        {/* ── PROTOTYPE SECTION: PRICING GUIDANCE TIERS ── */}
        <section className="py-16 sm:py-20 lg:py-24 bg-white border-0 font-valley">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
              <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em] font-valley">
                TRANSPARENT ESTIMATES
              </p>
            </div>
            <h2 className="mt-2 font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal mb-12">
              How much does{" "}
              <span className="brand-gradient-text">
                AI development cost?
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Tier 1: Starter */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group relative flex flex-col justify-between rounded-[28px] sm:rounded-[32px] transition-all duration-300"
              >
                <div className="relative flex flex-col justify-between h-full w-full overflow-hidden rounded-[28px] sm:rounded-[32px] p-8 sm:p-10 bg-white border border-zinc-200/80 shadow-none">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-zinc-100 text-zinc-900 px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] mb-6 font-valley">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff9d31]" />
                      3–5 WEEKS SPRINT
                    </span>
                    <h3 className="text-xl sm:text-2xl font-urbanist font-bold uppercase tracking-tight text-[#09090b] mb-2">
                      STARTER PLATFORM
                    </h3>
                    <p className="text-3xl sm:text-4xl font-urbanist font-extrabold brand-gradient-text mb-4">
                      $8K–$25K
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-6 font-valley">
                      Single LLM call, prompt engineering, structured output, basic guardrails. Perfect for FAQ bots, docs Q&amp;A, internal tools.
                    </p>
                    <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-700 mb-8 font-valley">
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Single LLM &amp; Prompt Pipeline</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Structured Output &amp; Basic Guardrails</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Internal Q&amp;A Docs Integration</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => onNavigate && onNavigate("contact")}
                    className="w-full py-3.5 px-6 rounded-full bg-[#09090b] hover:bg-[#F4784B] text-white font-valley font-bold text-xs sm:text-sm transition-all duration-300 border-0 shadow-md cursor-pointer flex items-center justify-between group/btn"
                  >
                    <span>Get Starter Estimate</span>
                    <div className="w-7 h-7 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4 text-zinc-900 stroke-[2.3]" />
                    </div>
                  </button>
                </div>
              </motion.div>

              {/* Tier 2: Standard (Dark Featured Card) */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group relative flex flex-col justify-between rounded-[28px] sm:rounded-[32px] transition-all duration-300"
              >
                <div className="relative flex flex-col justify-between h-full w-full overflow-hidden rounded-[28px] sm:rounded-[32px] p-8 sm:p-10 bg-[#09090b] text-white border-0 shadow-none">
                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 text-white px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] mb-6 border border-white/20 shadow-sm font-valley">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff9d31] animate-pulse" />
                      MOST POPULAR · 6–10 WEEKS
                    </span>
                    <h3 className="text-xl sm:text-2xl font-urbanist font-bold uppercase tracking-tight text-white mb-2">
                      STANDARD RAG &amp; AGENT
                    </h3>
                    <p className="text-3xl sm:text-4xl font-urbanist font-extrabold text-white mb-4">
                      $25K–$75K
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6 font-valley">
                      RAG with citations, multi-step reasoning, tool execution, full evaluation suite. Most production projects sit here.
                    </p>
                    <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-300 mb-8 font-valley">
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Multi-Step Reasoning &amp; Tool Calling</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>RAG Search with Document Citations</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Full Eval Suite &amp; MLOps Observability</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => onNavigate && onNavigate("contact")}
                    className="relative z-10 w-full py-3.5 px-6 rounded-full bg-white text-[#09090b] hover:bg-zinc-100 font-valley font-bold text-xs sm:text-sm transition-all duration-300 shadow-md cursor-pointer flex items-center justify-between group/btn"
                  >
                    <span>Choose Standard RAG</span>
                    <div className="w-7 h-7 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4 text-zinc-900 stroke-[2.3]" />
                    </div>
                  </button>
                </div>
              </motion.div>

              {/* Tier 3: Enterprise */}
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="group relative flex flex-col justify-between rounded-[28px] sm:rounded-[32px] transition-all duration-300"
              >
                <div className="relative flex flex-col justify-between h-full w-full overflow-hidden rounded-[28px] sm:rounded-[32px] p-8 sm:p-10 bg-white border border-zinc-200/80 shadow-none">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-zinc-100 text-zinc-900 px-3.5 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] mb-6 font-valley">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff9d31]" />
                      10+ WEEKS DEPLOYMENT
                    </span>
                    <h3 className="text-xl sm:text-2xl font-urbanist font-bold uppercase tracking-tight text-[#09090b] mb-2">
                      ENTERPRISE SYSTEM
                    </h3>
                    <p className="text-3xl sm:text-4xl font-urbanist font-extrabold brand-gradient-text mb-4">
                      $75K+
                    </p>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-6 font-valley">
                      Fine-tuning, custom infrastructure, SOC 2 aware, multi-tenant, audit trail. AI governance work package included.
                    </p>
                    <ul className="space-y-3.5 text-xs sm:text-sm text-zinc-700 mb-8 font-valley">
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Fine-Tuned Custom Model Weights</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>Dedicated Private Cloud / On-Premise</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#F4784B] shrink-0" />
                        <span>SOC 2 &amp; Governance Work Package</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    onClick={() => onNavigate && onNavigate("contact")}
                    className="w-full py-3.5 px-6 rounded-full bg-[#09090b] hover:bg-[#F4784B] text-white font-valley font-bold text-xs sm:text-sm transition-all duration-300 border-0 shadow-md cursor-pointer flex items-center justify-between group/btn"
                  >
                    <span>Request Enterprise Proposal</span>
                    <div className="w-7 h-7 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4 text-zinc-900 stroke-[2.3]" />
                    </div>
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>



        {/* ── 15. FREQUENTLY ASKED QUESTIONS (FAQS) ── */}
        <FaqSection
          category="Services"
          onNavigate={onNavigate}
          data={{
            eyebrow: "FREQUENTLY ASKED",
            titlePrefix: `${heroTitle} — `,
            titleHighlight: "FAQs",
            titleSuffix: ".",
            items: faqs,
            support: {
              title: `Still have questions about ${heroTitle}?`,
              body: "Speak with our technical team to discuss your project requirements.",
              cta: "Get in touch",
              href: "#contact",
            },
          }}
        />

        {/* ── 16. FINAL CALL-TO-ACTION BANNER ── */}
        <div className="w-full bg-white py-16 sm:py-20 lg:py-24 relative z-30 font-valley">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-50">
            <div className="bg-[#000000] text-white rounded-[28px] p-10 sm:p-16 text-center relative overflow-hidden shadow-2xl">
              <div className="max-w-3xl mx-auto relative z-10">
                <div className="font-valley text-xs uppercase tracking-widest text-zinc-400 mb-4 font-medium">
                  Collaborate With Probey
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-[38px] leading-[44px] font-bold tracking-tight text-white mb-6 font-urbanist uppercase">
                  Let&apos;s build your <span className="brand-gradient-text">AI platform</span>.
                </h2>
                <p className="text-base sm:text-xl text-zinc-400 max-w-xl mx-auto mb-8 font-normal font-valley">
                  Partner with our team of AI architects and engineers to launch your custom autonomous AI agent platform.
                </p>
                <button
                  onClick={() => onNavigate && onNavigate("contact")}
                  className="group inline-flex items-center gap-2 bg-white hover:bg-[#F4784B] hover:text-white text-black px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 no-underline cursor-pointer font-valley"
                >
                  <span>Book a strategy call</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              <img
                src="/images/mountain_range_sketch.webp"
                alt=""
                className="absolute inset-0 w-full h-full object-cover object-bottom pointer-events-none z-0 opacity-30 mix-blend-screen"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
