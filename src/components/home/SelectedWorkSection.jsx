import React, { useRef, useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initCardReveals, destroyCardReveals } from "../../js/motion/cardReveals";
import { BuzzworthyLineAnim } from "../common/BuzzworthyElements";
import { PROJECTS } from "../../data/projects";

gsap.registerPlugin(ScrollTrigger);


/**
 * Buzzworthy Studio Project Showcase Card
 * Features signature wavy top SVG curve, 16:10 inner parallax image frame,
 * hover elevation, and monospace technical metadata.
 */
function BuzzworthyWorkCard({ project }) {
  const navigate = useNavigate();
  const cardRef = useRef(null);

  return (
    <article
      id={`project-${project.id}`}
      ref={cardRef}
      data-card-reveal
      data-speed={project.speed}
      className="group cursor-pointer select-none w-full"
      onClick={() => navigate(project.link)}
    >
      <div className="relative overflow-hidden rounded-[16px] bg-[#141418] border-0 shadow-[0_20px_60px_rgba(0,0,0,0.7)] transition-all duration-500 group-hover:shadow-[0_25px_80px_rgba(255,255,255,0.06)]">
        {/* 16:10 Aspect Ratio Image Container with Parallax Scrub */}
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-black/70">
          <img
            data-image-parallax
            src={project.image}
            alt={project.title}
            className="w-full h-[120%] -top-[10%] relative object-cover lg:grayscale contrast-110 group-hover:scale-105 lg:group-hover:grayscale-0 transition-all duration-700 ease-out will-change-transform"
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

        {/* Tech tags list & Live URL */}
        <div className="flex items-center gap-2 mt-3 flex-wrap">
          {project.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 group-hover:border-white/20 transition-colors"
            >
              {tag}
            </span>
          ))}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white text-black hover:bg-[#ef4444] hover:text-white transition-colors"
            >
              <span>Live</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          )}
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
  const [activeProjectId, setActiveProjectId] = useState(PROJECTS[0].id);

  // Dynamically calculate which project card is currently focused in the viewport
  const updateActiveProject = useCallback(() => {
    // Focus threshold: upper-middle viewing area (42% of viewport height)
    const focusPoint = window.innerHeight * 0.42;
    let activeId = PROJECTS[0].id;

    for (let i = 0; i < PROJECTS.length; i++) {
      const p = PROJECTS[i];
      const el = document.getElementById(`project-${p.id}`);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= focusPoint) {
        activeId = p.id;
      }
    }

    setActiveProjectId((prev) => (prev !== activeId ? activeId : prev));
  }, []);

  useEffect(() => {
    // 1. Initialize GSAP Card bottom-up scrub reveals
    initCardReveals();

    // 2. Attach scroll listener for 100% reliable project directory active tracking
    window.addEventListener("scroll", updateActiveProject, { passive: true });
    window.addEventListener("resize", updateActiveProject, { passive: true });
    ScrollTrigger.addEventListener("refresh", updateActiveProject);

    let lenisUnsub = null;
    if (window.__lenis) {
      lenisUnsub = window.__lenis.on("scroll", updateActiveProject);
    }

    // Initial check + delayed check after initial layout/animations settle
    updateActiveProject();
    const timer = setTimeout(updateActiveProject, 200);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", updateActiveProject);
      window.removeEventListener("resize", updateActiveProject);
      ScrollTrigger.removeEventListener("refresh", updateActiveProject);
      if (typeof lenisUnsub === "function") lenisUnsub();
      destroyCardReveals();
    };
  }, [updateActiveProject]);

  const scrollToProject = (id) => {
    setActiveProjectId(id);
    const el = document.getElementById(`project-${id}`);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -100 });
      } else {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative w-full bg-transparent text-white pt-6 sm:pt-8 pb-32 sm:pb-44 px-6 sm:px-10 lg:px-16 select-none"
    >
      <div className="max-w-[1440px] mx-auto">

        {/* ── Two-Column Layout: Sticky Left Heading & Right Sequential Cards ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 relative">
          
          {/* ── LEFT COLUMN (bs-xl-5): Sticky Section Heading & Project Directory ── */}
          <div ref={headingWrapperRef} className="lg:col-span-5 relative w-full h-full">
            <div
              ref={headingRef}
              className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center pt-6 pb-0 lg:pt-28 lg:pb-6 [@media(min-width:1024px)_and_(max-height:760px)]:pt-24 will-change-transform"
            >
              <div>
                {/* Giant Anton/Buzzworthy Uppercase Display Title with red Work. */}
                <h3 className="font-buzzworthy text-4xl sm:text-6xl md:text-7xl lg:text-[3.8vw] xl:text-[4.2vw] 2xl:text-[4.6vw] uppercase tracking-tight leading-none mb-6 whitespace-nowrap">
                  <span className="text-white">Recent </span>
                  <span className="text-[#ef4444]">
                    Work
                    <span className="w-3.5 h-3.5 rounded-full bg-[#ef4444] inline-block ml-3 mb-1" />
                  </span>
                </h3>

                {/* Technical Overview Narrative */}
                <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-zinc-400 leading-relaxed max-w-sm mb-2 lg:mb-8 [@media(min-width:1024px)_and_(max-height:760px)]:mb-4">
                  Production Scalable Softwares and Web Applications I've built and shipped with complete frontend and backend systems, used by real people every day.
                </p>

                {/* Interactive Project Index Tracker */}
                <div className="hidden lg:flex flex-col gap-2 [@media(max-height:760px)]:gap-0 pt-6 [@media(max-height:760px)]:pt-4 border-t border-white/10 max-w-sm">
                  <div className="text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-500 mb-2 flex items-center justify-between">
                    <span>PROJECT DIRECTORY</span>
                    <span>[{String(PROJECTS.length).padStart(2, "0")} TOTAL]</span>
                  </div>
                  {PROJECTS.map((p) => {
                    const isActive = activeProjectId === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => scrollToProject(p.id)}
                        className={`group flex items-center justify-between py-2 [@media(max-height:760px)]:py-1 text-left bg-transparent border-none cursor-pointer transition-all duration-300 ${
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

              {/* View All Work CTA Button (desktop: under directory; mobile: after cards) */}
              <div className="hidden lg:block pt-8 sm:pt-10 [@media(max-height:760px)]:pt-5">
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
          <div className="lg:col-span-7 flex flex-col space-y-14 sm:space-y-28 lg:space-y-36 pt-0 lg:pt-6">
            {PROJECTS.map((project) => (
              <BuzzworthyWorkCard
                key={project.id}
                project={project}
              />
            ))}

            {/* Mobile-only View All Work, placed after the project cards */}
            <div className="lg:hidden pt-2">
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
      </div>
    </section>
  );
}
