import React from "react";
import { motion } from "motion/react";
import { Sparkles, Trophy, Cpu, Zap, ArrowUpRight } from "lucide-react";
import {
  BuzzworthySectionTag,
  BuzzworthyLineAnim,
  BuzzworthyTextReveal,
} from "../common/BuzzworthyElements";

const METRICS = [
  {
    num: "9Y+",
    label: "YEARS OF EXPERIENCE",
    desc: "Delivering architectural excellence and full-stack solutions",
  },
  {
    num: "25+",
    label: "PRODUCTION PLATFORMS",
    desc: "Shipped across fintech, SaaS, e-commerce, and creative tech",
  },
  {
    num: "-34%",
    label: "BOUNCE RATE REDUCTION",
    desc: "Achieved through kinetic onboarding and friction-free UX",
  },
  {
    num: "+240%",
    label: "ORGANIC ENGAGEMENT",
    desc: "Measurable user session duration and retention acceleration",
  },
  {
    num: "+113%",
    label: "CONVERSION VELOCITY",
    desc: "Direct conversion rate optimization on core landing surfaces",
  },
  {
    num: "100%",
    label: "PERFORMANCE & ACCESSIBILITY",
    desc: "Full WCAG AA compliance and sub-second Core Web Vitals",
  },
];

const TECH_ECOSYSTEM = [
  "REACT 19",
  "NEXT.JS 15",
  "TYPESCRIPT",
  "TAILWIND CSS",
  "THREE.JS",
  "GSAP 3",
  "LENIS SCROLL",
  "NODE.JS",
  "POSTGRESQL",
  "GRAPHQL",
  "DOCKER",
  "AWS CLOUD",
  "VITE",
  "PYTHON",
  "REDIS",
];

const CLIENT_PARTNERS = [
  "THE OCEAN AGENCY",
  "WEWORK",
  "SELENE AVIATION",
  "HOBOKEN YOGI",
  "KINRGY MOVEMENT",
  "MODERN MD",
  "SLING SHOT 3D",
  "HELIAS OILS",
  "AWESTRUCK MEDIA",
  "BLOOMCARE HEALTH",
];

export default function EcosystemMetricsSection() {
  return (
    <section
      id="ecosystem"
      className="relative w-full bg-[#09090b] text-white pt-20 sm:pt-28 pb-24 sm:pb-32 px-6 sm:px-10 lg:px-16 overflow-hidden select-none border-t border-zinc-800"
    >
      {/* ── 1. Background Watermark: IMPACT ECOSYSTEM ── */}
      <div className="w-full relative flex justify-start items-center pointer-events-none select-none overflow-hidden pt-4 pb-2 z-0">
        <span
          data-watermark-text
          className="uppercase font-black tracking-tight leading-[1.05] text-[15vw] lg:text-[13.5vw] text-[#1c1c20] font-montserrat whitespace-nowrap will-change-transform block"
        >
          MEASURABLE IMPACT
        </span>
      </div>

      <div className="max-w-[1450px] mx-auto relative z-10 -mt-6 sm:-mt-12 md:-mt-16">
        
        {/* ── 2. SECTION 7: SECTION HEADER & VERIFIED METRICS ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <BuzzworthySectionTag label="CHAPTER 04 // VERIFIED OUTCOMES" />
            <div className="mt-4">
              <BuzzworthyTextReveal as="div">
                <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white uppercase tracking-tight font-montserrat">
                  METRICS &amp; IMPACT<span className="text-zinc-400 font-mono text-2xl sm:text-4xl ml-3">[06]</span>
                </h2>
              </BuzzworthyTextReveal>
            </div>
          </div>

          <p className="text-zinc-400 font-mono text-xs sm:text-sm max-w-sm uppercase tracking-wider font-semibold">
            PROVEN PERFORMANCE METRICS DOCUMENTED ACROSS REAL-WORLD PRODUCTION ARCHITECTURE.
          </p>
        </div>

        {/* Buzzworthy Signature Line Divider */}
        <BuzzworthyLineAnim className="py-2 mb-12 sm:mb-16" />

        {/* Six High-Contrast Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20 sm:mb-28">
          {METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group p-7 sm:p-8 rounded-[24px] bg-[#141418] border border-white/10 hover:border-white/30 transition-all duration-300 hover:-translate-y-1 shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex flex-col justify-between min-h-[220px]"
            >
              <div className="w-full flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-zinc-500 group-hover:text-zinc-300 transition-colors">
                  [0{idx + 1}]
                </span>
                <span className="w-2 h-2 rounded-full bg-white/40 group-hover:bg-white transition-colors" />
              </div>

              <div className="my-auto py-3">
                <span
                  data-count={item.num}
                  className="text-4xl sm:text-5xl md:text-6xl font-black text-white font-montserrat tracking-tight block group-hover:scale-105 transition-transform origin-left"
                >
                  {item.num}
                </span>
                <span className="text-xs font-mono text-zinc-300 uppercase tracking-widest font-bold block mt-2">
                  {item.label}
                </span>
              </div>

              <p className="text-zinc-400 text-xs font-mono border-t border-white/10 pt-3">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ── 3. SECTION 8: TECHNOLOGY ECOSYSTEM & PARTNER MARQUEES ── */}
        <div className="pt-8 border-t border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <span className="text-[11px] font-mono tracking-[0.25em] text-zinc-400 uppercase font-bold flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-white" />
              <span>STACK &amp; COLLABORATION ECOSYSTEM</span>
            </span>
            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
              CONTINUOUS WRAPPING MONOCHROME TICKER
            </span>
          </div>

          {/* Dual Opposing Continuous Infinite Marquee Strip */}
          <div className="relative w-[calc(100%+3rem)] sm:w-[calc(100%+5rem)] lg:w-[calc(100%+8rem)] -mx-6 sm:-mx-10 lg:-mx-16 overflow-hidden flex flex-col gap-4 py-4">
            {/* Left & Right Edge Gradients for Smooth In/Out Fades */}
            <div className="absolute inset-y-0 left-0 w-20 sm:w-32 md:w-44 bg-gradient-to-r from-[#09090b] to-transparent pointer-events-none z-10" />
            <div className="absolute inset-y-0 right-0 w-20 sm:w-32 md:w-44 bg-gradient-to-l from-[#09090b] to-transparent pointer-events-none z-10" />

            {/* Row 1: Technologies Gliding Leftward */}
            <div className="flex overflow-hidden group">
              <div className="animate-marquee flex items-center gap-4 sm:gap-6 whitespace-nowrap will-change-transform">
                {[...TECH_ECOSYSTEM, ...TECH_ECOSYSTEM].map((tech, idx) => (
                  <div
                    key={idx}
                    className="px-5 sm:px-7 py-3 rounded-full bg-[#141418] border border-white/10 hover:border-white/30 text-white font-mono text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors shrink-0 flex items-center gap-2.5 shadow-md"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2: Client & Brand Partners Gliding Rightward */}
            <div className="flex overflow-hidden group">
              <div
                className="flex items-center gap-4 sm:gap-6 whitespace-nowrap will-change-transform"
                style={{
                  animation: "marquee 42s linear infinite reverse",
                }}
              >
                {[...CLIENT_PARTNERS, ...CLIENT_PARTNERS].map((client, idx) => (
                  <div
                    key={idx}
                    className="px-5 sm:px-7 py-3 rounded-full bg-white text-black font-sans text-xs sm:text-sm font-black tracking-widest uppercase transition-all duration-300 hover:scale-105 shrink-0 flex items-center gap-2 shadow-lg"
                  >
                    <span>{client}</span>
                    <span className="text-[10px] font-mono">↗</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
