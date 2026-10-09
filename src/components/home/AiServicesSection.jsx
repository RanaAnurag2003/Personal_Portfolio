import React from "react";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const GRADIENT = "bg-[linear-gradient(135deg,#ff9d31_22%,#e869f2_100%)]";
const NAVY = "#1c2a5e";

const UNSPLASH = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=70`;
const IMG_FALLBACK = "/hero-bg/hero-bg.webp";

// ── Content sourced from probey-prototype AI section (image 1) ──
const SERVICES = [
  {
    badge: "Most requested",
    title: "AI Agents, Copilots & Generative RAG",
    desc: "Multi-step workflow agents and long-context RAG systems that call your tools, cite enterprise docs, and execute real tasks without hallucinations.",
    image: UNSPLASH("photo-1485827404703-89b55fcc595e"),
    color: "#7C3AED", // violet
  },
  {
    badge: "40+ shipped",
    title: "ML, Vision & Model Guardrails",
    desc: "Forecasting, vision, and scoring models backed by evaluation harnesses, hallucination guardrails, and cost ceilings on every release.",
    image: UNSPLASH("photo-1531746790731-6c087fecd65a"),
    color: "#EA580C", // orange
  },
  {
    badge: "Enterprise-ready",
    title: "AI Integration & Platforms",
    desc: "LLM capability wired into your existing systems with end-to-end MLOps deployment, monitoring, and retraining pipelines.",
    image: UNSPLASH("photo-1558494949-ef010cbdcc31"),
    color: "#1C2A5E", // navy
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

function ServiceCard({ badge, title, desc, image, color }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="card-gradient relative isolate overflow-hidden rounded-3xl p-3 sm:p-4 transition-all duration-300 hover:scale-[1.01]"
    >
      {/* Cover image — inset with rounded corners, badge pill overlaid */}
      <div className="relative z-10 overflow-hidden rounded-2xl">
        <img
          src={image}
          alt=""
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = IMG_FALLBACK;
          }}
          className="w-full h-44 sm:h-98 object-cover"
        />
        <span
          className="absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white shadow-md"
          style={{ backgroundColor: color }}
        >
          {badge}
        </span>
      </div>

      <div className="relative z-10 px-2 pt-4 pb-2">
        <h3
          className="uppercase font-bold text-lg sm:text-md leading-[1.05] tracking-[2px]"
          style={{ color: NAVY }}
        >      
          {title}
        </h3>
        <p className="ty-body mt-2.5 text-sm leading-relaxed text-black/75">{desc}</p>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
            Probey · AI
          </span>
          <button
            type="button"
            className="btn-skew-fill group"
          >
            <span>Explore</span>
            <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function AiServicesSection({ onNavigate, sectionData }) {
  const d = sectionData || {};
  return (
    <section 
      id="ai-services"
      className="relative overflow-x-clip w-full bg-[#f7f4ee] pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24"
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

      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-8 lg:px-14">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* ── LEFT: Fixed / Sticky Text on scroll (Un-transformed wrapper for true CSS sticky) ── */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 xl:top-32 self-start lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto scrollbar-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
              AI that ships
            </p>
            <h2 className="mt-2 pb-1 font-urbanist font-medium max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-[var(--theme-black)]">
              AI That Ships To Production — Not{" "}
              <span className="brand-gradient-text">
                Proofs Of Concept
              </span>{" "}
              That Stall.
            </h2>

            <div className="ty-body mt-6 max-w-md space-y-4 text-sm sm:text-[15px]">
              <p>
                We build and integrate specialized machine learning models,
                autonomous agents, and long-context RAG engines that solve
                narrow, high-value workflow problems.
              </p>
              <p>
                Every deployment includes automated regression testing, data
                privacy guardrails, and deterministic fallbacks.
              </p>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate && onNavigate("services")}
                className="btn-skew-fill group"
              >
                <span>Explore AI services</span>
                <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate("contact")}
                className="text-sm font-semibold border-b border-black/20 pb-0.5 transition-colors hover:border-black/60 cursor-pointer"
                style={{ color: NAVY }}
              >
                Talk to an AI engineer
              </button>
            </div>
          </div>

          {/* ── RIGHT: Cards keep coming as user scrolls down ── */}
          <div className="lg:col-span-7 flex flex-col gap-6 sm:gap-8">
            {SERVICES.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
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
