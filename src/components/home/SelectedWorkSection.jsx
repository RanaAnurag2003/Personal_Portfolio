import React, { useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initCardReveals, destroyCardReveals } from "../../js/motion/cardReveals";
import { BuzzworthyLineAnim, BuzzworthySectionTag } from "../common/BuzzworthyElements";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: "bloomcare",
    number: "01",
    title: "BloomCare — Mental Health App",
    category: "Full-Stack Web Architecture",
    tags: ["React", "Node.js", "TailwindCSS", "PostgreSQL"],
    image: "/project/bloomcare.jpg",
    link: "/project/bloomcare",
    speed: "0.95",
  },
  {
    id: "fragwater",
    number: "02",
    title: "FragWater — Luxury Fragrance",
    category: "E-Commerce / Kinetic WebGL",
    tags: ["Three.js", "GSAP", "Shopify Headless", "GLSL"],
    image: "/project/fragwater.jpg",
    link: "/project/fragwater",
    speed: "1.0",
  },
  {
    id: "neuropulse",
    number: "03",
    title: "NeuroPulse — AI Intelligence Dashboard",
    category: "SaaS Application / Visual System",
    tags: ["Next.js", "TypeScript", "D3.js", "Tailwind"],
    image: "/project/neuropulse.jpg",
    link: "/project/fragwater",
    speed: "0.9",
  },
  {
    id: "zenith",
    number: "04",
    title: "Zenith Bank — NextGen Fintech OS",
    category: "Financial Ecosystem / Design System",
    tags: ["Design System", "Microfrontends", "Motion"],
    image: "/project/zenith.jpg",
    link: "/project/fragwater",
    speed: "1.05",
  },
];

/**
 * Buzzworthy Studio Project Showcase Card
 * Features signature wavy top SVG curve, 16:10 inner parallax image frame,
 * hover elevation, and monospace technical metadata.
 */
function BuzzworthyWorkCard({ project, onActive }) {
  const navigate = useNavigate();
  const cardRef = useRef(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || !onActive) return;

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top center",
      end: "bottom center",
      onEnter: () => onActive(project.id),
      onEnterBack: () => onActive(project.id),
    });

    return () => {
      trigger.kill();
    };
  }, [project.id, onActive]);

  return (
    <article
      id={`project-${project.id}`}
      ref={cardRef}
      data-card-reveal
      data-speed={project.speed}
      className="group cursor-pointer select-none w-full"
      onClick={() => navigate(project.link)}
    >
      <div className="relative overflow-hidden rounded-[16px] bg-[#141418] border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.7)] transition-all duration-500 group-hover:border-white/30 group-hover:shadow-[0_25px_80px_rgba(255,255,255,0.06)]">
        
        {/* Buzzworthy Signature Wavy Top Border Curve SVG */}
        <div className="absolute top-0 inset-x-0 z-20 pointer-events-none overflow-hidden h-3 sm:h-4 text-white/30">
          <svg viewBox="0 0 660 20" fill="none" className="w-full h-full" preserveAspectRatio="none">
            <path
              d="M0 0.5C0 0.22 0.22 0 0.5 0H659.5C659.78 0 660 0.22 660 0.5C653.06 1 577.31 1 528 1C476.45 1 447.55 1 396 1C344.45 1 315.55 1 264 1C212.45 1 183.55 1 132 1C82.69 1 6.94 1 0.45 1C0.17 1 0 0.78 0 0.5Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* 16:10 Aspect Ratio Image Container with Parallax Scrub */}
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-black/70">
          <img
            data-image-parallax
            src={project.image}
            alt={project.title}
            className="w-full h-[120%] -top-[10%] relative object-cover grayscale contrast-110 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out will-change-transform"
          />
          {/* Subtle dark gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />

          {/* Magnetic Follower / Corner Hover Glyph */}
          <div className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 shadow-xl">
            <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
          </div>

          {/* Project Number Watermark in image corner */}
          <div className="absolute bottom-4 left-5 z-20 font-mono text-xs font-bold tracking-widest text-white/60 uppercase">
            [{project.number}]
          </div>
        </div>
      </div>

      {/* Buzzworthy Technical Title, Category & Tech Stack */}
      <div className="mt-5 sm:mt-6">
        <div className="flex items-baseline justify-between gap-4 flex-wrap">
          <h4 className="font-buzzworthy text-2xl sm:text-3xl lg:text-4xl uppercase tracking-tight text-white group-hover:text-zinc-300 transition-colors">
            {project.title}
          </h4>
          <span className="text-xs font-mono tracking-[0.2em] uppercase text-zinc-400 font-bold shrink-0">
            {project.category}
          </span>
        </div>

        {/* Tech tags list */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 group-hover:border-white/20 transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

/**
 * Buzzworthy Studio Exact Re-creation: #work (Recent Work Section)
 * Features sticky left column heading and sequential one-by-one project cards
 * on the right side scrolling with bottom-up sliding animations.
 */
export default function SelectedWorkSection({ onNavigate }) {
  const containerRef = useRef(null);
  const headingWrapperRef = useRef(null);
  const headingRef = useRef(null);
  const navigate = useNavigate();
  const [activeProjectId, setActiveProjectId] = useState("bloomcare");

  useEffect(() => {
    // 1. Initialize GSAP Card bottom-up scrub reveals
    initCardReveals();

    // 2. Setup GSAP ScrollTrigger desktop pinning for the left heading
    const section = containerRef.current;
    const heading = headingRef.current;
    if (!section || !heading) return;

    let pinTrigger = null;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      pinTrigger = ScrollTrigger.create({
        trigger: section,
        start: "top top+=100",
        end: "bottom bottom-=80",
        pin: heading,
        pinSpacing: false,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      });
    });

    return () => {
      mm.revert();
      if (pinTrigger) pinTrigger.kill();
      destroyCardReveals();
    };
  }, []);

  const scrollToProject = (id) => {
    const el = document.getElementById(`project-${id}`);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -120 });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  };

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative w-full bg-[#09090b] text-white pt-20 sm:pt-28 pb-32 sm:pb-44 px-6 sm:px-10 lg:px-16 select-none"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Top Hexagon Line Divider */}
        <BuzzworthyLineAnim className="mb-14 sm:mb-20" />

        {/* ── Two-Column Layout: Sticky Left Heading & Right Sequential Cards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 relative">
          
          {/* ── LEFT COLUMN (bs-xl-5): Sticky Section Heading & Project Directory ── */}
          <div ref={headingWrapperRef} className="lg:col-span-5 relative w-full h-full">
            <div
              ref={headingRef}
              className="lg:sticky lg:top-28 flex flex-col justify-between py-2 will-change-transform"
            >
              <div>
                <BuzzworthySectionTag label="Projects" />
                
                {/* Giant Anton/Buzzworthy Uppercase Display Title with red dot */}
                <h3 className="font-buzzworthy text-5xl sm:text-7xl md:text-8xl lg:text-[6.2vw] uppercase tracking-tight text-white leading-none mt-4 mb-6">
                  Recent Work
                  <span className="w-3.5 h-3.5 rounded-full bg-white inline-block ml-3 mb-1" />
                </h3>

                {/* Technical Overview Narrative */}
                <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-zinc-400 leading-relaxed max-w-sm mb-8 hidden lg:block">
                  A curated sequence of high-performance web products, interactive WebGL platforms, and fintech systems engineered for scale.
                </p>

                {/* Interactive Project Index Tracker */}
                <div className="hidden lg:flex flex-col gap-2 pt-6 border-t border-white/10 max-w-sm">
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-500 mb-2 flex items-center justify-between">
                    <span>PROJECT DIRECTORY</span>
                    <span>[04 TOTAL]</span>
                  </div>
                  {PROJECTS.map((p) => {
                    const isActive = activeProjectId === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => scrollToProject(p.id)}
                        className={`group flex items-center justify-between py-2 text-left bg-transparent border-none cursor-pointer transition-all duration-300 ${
                          isActive ? "text-white translate-x-2" : "text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                              isActive ? "bg-white scale-125" : "bg-transparent border border-zinc-600"
                            }`}
                          />
                          <span className="text-xs font-mono font-bold tracking-wider uppercase">
                            {p.number}. {p.title.split("—")[0].trim()}
                          </span>
                        </span>
                        <span
                          className={`text-xs font-mono transition-opacity duration-300 ${
                            isActive ? "opacity-100 text-white" : "opacity-0 group-hover:opacity-100"
                          }`}
                        >
                          ↗
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* View All Work CTA Button */}
              <div className="pt-8 sm:pt-10">
                <button
                  onClick={() => navigate("/work")}
                  className="group flex items-center gap-3 text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.2em] text-white hover:text-zinc-300 transition-colors cursor-pointer bg-transparent border-none p-0"
                >
                  <span className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center group-hover:border-white transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span>View All Work</span>
                </button>
              </div>
            </div>
          </div>

          {/* ── RIGHT COLUMN (bs-xl-7): Sequential Cards Sliding Up One by One ── */}
          <div className="lg:col-span-7 flex flex-col space-y-20 sm:space-y-28 lg:space-y-36 pt-2 lg:pt-6">
            {PROJECTS.map((project) => (
              <BuzzworthyWorkCard
                key={project.id}
                project={project}
                onActive={setActiveProjectId}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
