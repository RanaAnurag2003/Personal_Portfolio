import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { BuzzworthyLineAnim, BuzzworthySectionTag } from "../components/common/BuzzworthyElements";
import ContactSection from "../components/home/ContactSection";
import { PROJECTS } from "../data/projects";
import { CASE_STUDIES } from "../data/caseStudies";

const FILTERS = [
  { id: "all", label: "All", test: () => true },
  { id: "apps", label: "Scalable Softwares", test: (p) => p.platforms.includes("Full Stack") },
  { id: "web", label: "Web Applications", test: (p) => p.platforms.includes("Web") },
];

const Hex = () => (
  <svg width="8" height="9" viewBox="0 0 10 11" fill="none" className="shrink-0 text-zinc-600">
    <path d="M5 0L9.33 2.5V7.5L5 10L0.67 7.5V2.5L5 0Z" fill="currentColor" />
  </svg>
);

/**
 * One project row: image on one side, full details on the other.
 */
function WorkRow({ project, study, index }) {
  const navigate = useNavigate();
  const [name, tagline] = project.title.split("—").map((t) => t.trim());

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: Math.min(index, 3) * 0.06 }}
      className="group grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-start py-8 sm:py-14 border-t border-white/10"
    >
      {/* Image */}
      <button
        type="button"
        onClick={() => navigate(project.link)}
        data-cursor="view"
        className="lg:col-span-6 relative w-full aspect-[16/10] overflow-hidden rounded-[16px] bg-[#141418] shadow-[0_20px_60px_rgba(0,0,0,0.7)] cursor-pointer border-none p-0 text-left"
        aria-label={`Open ${name} case study`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover lg:grayscale contrast-110 lg:group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700 ease-out"
        />
        <span className="absolute bottom-4 left-5 font-mono text-xs font-bold tracking-widest text-white/70">
          [{project.number}]
        </span>
      </button>

      {/* Details */}
      <div className="lg:col-span-6 flex flex-col">
        <div className="flex items-center justify-between gap-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-zinc-500">
          <span>{project.category}</span>
          <span className="shrink-0">{study.date}</span>
        </div>

        <h2 className="mt-3 font-buzzworthy text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-none">
          <Link to={project.link} className="hover:text-zinc-300 transition-colors">
            {name}
          </Link>
        </h2>
        {tagline && <p className="mt-2 text-base sm:text-lg text-zinc-300">{tagline}</p>}

        {/* Platforms */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.platforms.map((pl) => (
            <span
              key={pl}
              className="text-[10px] font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white text-black"
            >
              {pl}
            </span>
          ))}
        </div>

        <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed">{study.theProject}</p>

        {/* Results */}
        <div className="grid grid-cols-2 gap-6 mt-6 pt-6 border-t border-white/10">
          {study.results.map((r) => (
            <div key={r.label}>
              <div className="font-buzzworthy text-4xl sm:text-5xl text-white leading-none">
                {r.value}
                <span className="text-[#ef4444] text-2xl sm:text-3xl ml-0.5">{r.suffix}</span>
              </div>
              <div className="mt-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                {r.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tech */}
        <div className="flex flex-wrap gap-2 mt-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-3 mt-7">
          <Link
            to={project.link}
            className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-white text-black hover:bg-zinc-200 transition-colors"
          >
            <span className="font-mono text-[11px] uppercase font-bold tracking-widest">Case Study</span>
            <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
          </Link>
          {study.links.map((l) => (
            <a
              key={l.label}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-white/20 text-white hover:border-white hover:bg-white/5 transition-colors font-mono text-[11px] uppercase font-bold tracking-widest"
            >
              {l.label}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

/**
 * /work: every project with full details and platform filters.
 */
export default function WorkPage() {
  const [filter, setFilter] = useState("all");

  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((f) => [f.id, PROJECTS.filter(f.test).length])),
    []
  );
  const active = FILTERS.find((f) => f.id === filter);
  const list = PROJECTS.filter(active.test);

  return (
    <div className="relative w-full bg-transparent text-white font-sans selection:bg-white selection:text-black">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto pt-[88px] sm:pt-[100px] lg:pt-8 px-4 sm:px-8 lg:pl-[200px] min-[1700px]:pl-8 flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 select-none"
      >
        <Link to="/" className="hover:text-white transition-colors">ANURAG RANA</Link>
        <Hex />
        <span className="text-white font-bold flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
          WORK
        </span>
      </nav>

      {/* Header */}
      <section className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 pt-6 sm:pt-20 pb-4 sm:pb-8 select-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <h1 className="lg:col-span-7 font-buzzworthy text-[52px] min-[380px]:text-6xl sm:text-8xl lg:text-[8.5vw] 2xl:text-[150px] uppercase tracking-tight leading-[0.9] whitespace-nowrap">
            <span className="text-white">All </span>
            <span className="text-[#ef4444]">
              Work
              <span className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full bg-[#ef4444] inline-block ml-3 mb-1 sm:mb-2" />
            </span>
          </h1>
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.18em] text-zinc-400 leading-relaxed max-w-md">
              Every Scalable Software and Web Application I've built and shipped with complete frontend and backend systems. Tap any
              project for the full case study.
            </p>
            <div className="mt-4 sm:mt-6 text-[11px] font-mono uppercase tracking-[0.25em] text-zinc-500">
              [{String(PROJECTS.length).padStart(2, "0")} PROJECTS]
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 sm:gap-2.5 mt-8 sm:mt-14 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto sm:flex-wrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => {
            const on = f.id === filter;
            return (
              <button
                key={f.id}
                role="tab"
                aria-selected={on}
                onClick={() => setFilter(f.id)}
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full font-mono text-[10px] sm:text-xs uppercase font-bold tracking-wider sm:tracking-widest border transition-colors cursor-pointer ${
                  on ? "bg-white text-black border-white" : "bg-transparent text-zinc-300 border-white/20 hover:border-white"
                }`}
              >
                {f.label}
                <span className={on ? "text-zinc-500" : "text-zinc-500"}>{String(counts[f.id]).padStart(2, "0")}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Project list */}
      <section className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8 pb-16 sm:pb-28">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <WorkRow key={p.id} project={p} study={CASE_STUDIES[p.id]} index={i} />
          ))}
        </AnimatePresence>
      </section>

      <div className="w-full max-w-[1360px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-8">
        <BuzzworthyLineAnim />
      </div>

      <footer id="footer" className="w-full">
        <ContactSection />
      </footer>
    </div>
  );
}
