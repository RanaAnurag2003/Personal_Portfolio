import React, { useState, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import {
  BuzzworthySectionTag,
  BuzzworthyLineAnim,
  BuzzworthyCircleLink,
  BuzzworthyTextReveal,
} from "../common/BuzzworthyElements";

const SERVICES_DATA = [
  {
    id: "uiux",
    num: "01",
    title: "UI/UX ARCHITECTURE",
    role: "Product Strategy & Visual Systems",
    desc: "Designing high-conversion digital experiences, scalable design systems, and responsive web applications with uncompromising structural fidelity.",
    badge: "STRATEGY & DESIGN",
    image: "/services/uiux.jpg",
  },
  {
    id: "webdev",
    num: "02",
    title: "FRONT-END ENGINEERING",
    role: "Creative Engineering & Motion Dev",
    badge: "REACT & NEXT.JS",
    desc: "Developing ultra-fast, kinetic web experiences using modern React, Vite, and buttery GSAP / Framer Motion micro-interactions.",
    image: "/services/webdev.jpg",
  },
  {
    id: "backend",
    num: "03",
    title: "BACKEND & CLOUD ARCHITECTURE",
    role: "Distributed Services & High-Concurrency APIs",
    badge: "NODE.JS & REST/GRAPHQL",
    desc: "Architecting resilient serverless endpoints, streaming event pipelines, and secure microservices with zero downtime tolerance.",
    image: "/services/branding.jpg",
  },
  {
    id: "database",
    num: "04",
    title: "DATABASES & DEVOPS INFRASTRUCTURE",
    role: "Database Modeling & CI/CD Pipelines",
    badge: "POSTGRESQL & DOCKER/AWS",
    desc: "Structuring relational databases, Redis caching layers, Docker containerization, and automated cloud deployment workflows.",
    image: "/services/motion.jpg",
  },
  {
    id: "motion",
    num: "05",
    title: "3D WEBGL & CREATIVE COMPUTING",
    role: "Custom Shaders & Real-time Canvas",
    badge: "THREE.JS & SHADERS",
    desc: "Infusing web applications with living 3D canvas visuals, procedural noise deformation, and visceral kinetic momentum.",
    image: "/services/motion.jpg",
  },
  {
    id: "tokens",
    num: "06",
    title: "PERFORMANCE & DESIGN SYSTEMS",
    role: "Mathematical Tokens & Web Vitals",
    badge: "TAILWIND & 100/100 AUDIT",
    desc: "Engineering atomic design tokens, sub-second First Contentful Paint, tree-shaken bundles, and fully accessible WCAG AA interfaces.",
    image: "/services/branding.jpg",
  },
];

export default function ServicesSection({ onNavigate }) {
  const [activeId, setActiveId] = useState(null);
  const sectionRef = useRef(null);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full bg-[#09090b] text-white pt-16 sm:pt-24 pb-32 sm:pb-40 px-6 sm:px-10 lg:px-16 overflow-visible select-none border-t border-zinc-800"
    >
      {/* ── 1. Giant Background Watermark Text: SERVICES ── */}
      <div className="w-full relative flex justify-start items-center pointer-events-none select-none overflow-hidden pt-6 sm:pt-8 md:pt-10 pb-4 px-6 sm:px-10 lg:px-16 z-0">
        <span
          data-watermark-text
          className="uppercase font-black tracking-tight leading-[1.08] text-[15vw] lg:text-[13.5vw] text-[#222226] font-montserrat whitespace-nowrap will-change-transform block"
        >
          SERVICES CAPABILITIES
        </span>
      </div>

      <div className="max-w-[1450px] mx-auto relative z-10 -mt-6 sm:-mt-10 md:-mt-14">
        
        {/* ── 2. Header Block ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
          <div>
            <BuzzworthySectionTag label="CORE EXPERTISE & SERVICES" />
            <div className="mt-4">
              <BuzzworthyTextReveal as="div">
                <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white uppercase tracking-tight font-montserrat">
                  SERVICES<span className="text-zinc-400 font-mono text-2xl sm:text-4xl ml-3">[06]</span>
                </h2>
              </BuzzworthyTextReveal>
            </div>
          </div>

          <BuzzworthyCircleLink
            text="START A PROJECT"
            onClick={() => onNavigate && onNavigate("contact")}
          />
        </div>

        {/* Buzzworthy Signature Line Divider */}
        <BuzzworthyLineAnim className="py-4" />

        {/* ── 3. Interactive Services Rows (Sized & Styled Identically to ExperienceSection) ── */}
        <div
          onMouseLeave={() => setActiveId(null)}
          className="relative z-10 flex flex-col overflow-visible"
        >
          {SERVICES_DATA.map((srv, idx) => {
            const isHovered = activeId === srv.id;

            return (
              <motion.div
                key={srv.id}
                data-service-item
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                onMouseEnter={() => setActiveId(srv.id)}
                onClick={() => setActiveId((prev) => (prev === srv.id ? null : srv.id))}
                className="relative w-full cursor-pointer select-none py-8 sm:py-10 px-4 sm:px-6 border-b border-zinc-800 group transition-colors duration-200 hover:bg-zinc-900/40"
                data-cursor="view"
              >
                {/* Row Content */}
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 w-full">
                  {/* Left: Number, Title, Subtitle, Description */}
                  <div className="flex items-start gap-4 sm:gap-8">
                    <span className="text-xs sm:text-sm font-mono text-zinc-400 group-hover:text-white font-bold pt-1 transition-colors">
                      {srv.num}
                    </span>
                    <div>
                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white uppercase font-montserrat transition-colors group-hover:text-zinc-300">
                        {srv.title}
                      </h3>
                      <p className="text-zinc-300 text-sm sm:text-base font-medium mt-1">
                        {srv.role}
                      </p>
                      <p className="text-zinc-400 text-xs sm:text-sm mt-1 max-w-md hidden sm:block">
                        {srv.desc}
                      </p>
                    </div>
                  </div>

                  {/* Right: Badge Pill + Arrow */}
                  <div className="shrink-0 flex items-center gap-4">
                    <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-white text-xs sm:text-sm font-mono uppercase tracking-wider whitespace-nowrap font-semibold flex items-center gap-2 group-hover:bg-white group-hover:text-black transition-all">
                      <span>{srv.badge}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                  </div>
                </div>

                {/* ── Floating Tilted Mockup Preview Card ── */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.88, y: 18, rotate: 2 }}
                      animate={{ opacity: 1, scale: 1, y: 0, rotate: 6 }}
                      exit={{ opacity: 0, scale: 0.88, y: 12, rotate: 2 }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 24,
                        mass: 0.65,
                      }}
                      className="absolute right-12 sm:right-24 md:right-36 lg:right-48 -top-14 sm:-top-18 md:-top-24 z-40 pointer-events-none hidden sm:block will-change-transform"
                    >
                      <div className="w-60 sm:w-72 md:w-80 lg:w-92 aspect-[16/10] rounded-[22px] sm:rounded-[26px] overflow-hidden shadow-[0_35px_80px_rgba(0,0,0,0.8)] border-4 sm:border-[6px] border-zinc-800 bg-[#16161a]">
                        <img
                          src={srv.image}
                          alt={`${srv.title} Preview`}
                          className="w-full h-full object-cover object-center select-none"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
