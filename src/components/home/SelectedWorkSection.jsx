import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initCardReveals } from "../../js/motion/cardReveals";
import {
  BuzzworthyLineAnim,
  BuzzworthyCircleLink,
  BuzzworthyTextReveal,
} from "../common/BuzzworthyElements";

const PROJECTS = [
  {
    id: "bloomcare",
    title: "BloomCare — Mental Health App",
    category: "WEB ARCHITECTURE / PRODUCT DESIGN",
    badge: "FEATURED",
    type: "Real Project",
    tags: ["Landing Page", "Design System", "React"],
    image: "/project/bloomcare.jpg",
    link: "/project/bloomcare",
  },
  {
    id: "fragwater",
    title: "FragWater — Luxury Fragrance",
    category: "E-COMMERCE / 3D INTERACTION",
    badge: "AWWWARDS",
    type: "Real Project",
    tags: ["Brand Identity", "Kinetic Motion", "Shopify"],
    image: "/project/fragwater.jpg",
    link: "/project/fragwater",
  },
  {
    id: "neuropulse",
    title: "NeuroPulse — AI Brainwave Dashboard",
    category: "SAAS APPLICATION / VISUAL SYSTEM",
    badge: "EXPLORATION",
    type: "Exploration",
    tags: ["Web App", "UI/UX Concept", "Analytics"],
    image: "/project/neuropulse.jpg",
    link: "/project/fragwater",
  },
  {
    id: "zenith",
    title: "Zenith Bank — NextGen Fintech",
    category: "FINANCIAL OS / MOBILE DESIGN",
    badge: "ENTERPRISE",
    type: "Real Project",
    tags: ["Mobile App", "Fintech OS", "Design System"],
    image: "/project/zenith.jpg",
    link: "/project/fragwater",
  },
];

const TABS = ["All", "Real Project", "Exploration"];

const STATS = [
  { value: "-34%", label: "BOUNCE RATE REDUCTION", desc: "Across overhauled landing flows" },
  { value: "+240%", label: "TRAFFIC INCREASE", desc: "Organic engagement velocity" },
  { value: "+396%", label: "CONVERSION GROWTH", desc: "Conversion uplift via kinetic UX" },
  { value: "+20K", label: "ACTIVE PLATFORM USERS", desc: "Scaled production deployments" },
];

function ProjectCard({ project, index, isOffset = false }) {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const isEven = index % 2 === 1; // odd index = right column
  const speed = isEven ? "1.25" : "0.9";

  return (
    <div
      data-card-reveal
      data-speed={speed}
      data-cursor="view"
      className={`group flex flex-col will-change-transform ${isOffset ? "sm:mt-16 lg:mt-24" : ""}`}
    >
      {/* ── Image Showcase Frame ── */}
      <div
        ref={cardRef}
        data-image-container
        onClick={() => navigate(project.link || `/project/${project.id}`)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full aspect-[16/10.5] sm:aspect-[16/10] rounded-[28px] sm:rounded-[36px] overflow-hidden bg-black shadow-[0_20px_50px_rgba(0,0,0,0.6)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.8)] transition-all duration-700 cursor-pointer border border-white/10 group-hover:border-white/25 will-change-transform"
      >
        {/* Project Thumbnail Image with Continuous Window Parallax Scrub */}
        <img
          data-image-parallax
          src={project.image}
          alt={project.title}
          className="w-full h-[120%] -top-[10%] left-0 absolute object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 select-none will-change-transform"
        />

        {/* Top-Left Pill Badge with Buzzworthy Double-Dot */}
        <div className="absolute top-5 left-5 sm:top-6 sm:left-6 z-20 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/90 backdrop-blur-md text-white text-[11px] font-mono tracking-wider uppercase border border-white/20 shadow-md">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            {project.badge}
          </span>
        </div>

        {/* Top-Right Index Pill */}
        <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20">
          <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-white text-[11px] font-mono font-bold border border-white/15">
            0{index + 1}
          </span>
        </div>

        {/* Floating Magnetic Hover Circle Button with ↗ */}
        <motion.div
          animate={{
            x: isHovered ? mousePos.x - 32 : "50%",
            y: isHovered ? mousePos.y - 32 : "50%",
            scale: isHovered ? 1 : 0,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 380,
            damping: 26,
            mass: 0.5,
          }}
          className="absolute top-0 left-0 pointer-events-none z-30 w-16 h-16 rounded-full bg-white text-black shadow-2xl flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        >
          <ArrowUpRight className="w-6 h-6 stroke-[2.5]" />
        </motion.div>
      </div>

      {/* Card Info Details */}
      <div className="pt-6 pb-2 px-1 flex flex-col gap-3">
        <div className="flex items-center justify-between text-xs font-mono text-zinc-400 uppercase tracking-widest font-bold">
          <span>{project.category}</span>
          <span>{project.type}</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-montserrat uppercase leading-tight group-hover:text-zinc-300 transition-colors">
          {project.title}
        </h3>

        {/* Tag Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3.5 py-1 rounded-full bg-white/10 hover:bg-white/15 text-zinc-300 text-xs font-mono font-medium transition-colors border border-white/5"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SelectedWorkSection({ onNavigate }) {
  const [activeTab, setActiveTab] = useState("All");
  const sectionRef = useRef(null);

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.type === activeTab);

  useEffect(() => {
    // Re-initialize card entrance reveals when tab filter changes
    const timer = setTimeout(() => {
      initCardReveals();
      ScrollTrigger.refresh();
    }, 60);
    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full bg-[#09090b] text-white pt-16 sm:pt-24 pb-28 sm:pb-36 px-6 sm:px-10 lg:px-16 overflow-hidden select-none"
    >
      {/* ── 1. Giant Background Watermark Text: PORTFOLIO ── */}
      <div
        className="w-[calc(100%+3rem)] sm:w-[calc(100%+5rem)] lg:w-[calc(100%+8rem)] -mx-6 sm:-mx-10 lg:-mx-16 relative flex justify-start items-center pointer-events-none select-none overflow-hidden pt-6 sm:pt-8 md:pt-10 pb-4 z-0"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 80px, black calc(100% - 80px), transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 80px, black calc(100% - 80px), transparent 100%)",
        }}
      >
        {/* Left & Right Edge Dissolve Gradients */}
        <div className="absolute inset-y-0 left-0 w-16 sm:w-28 md:w-40 bg-gradient-to-r from-[#09090b] to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-28 md:w-40 bg-gradient-to-l from-[#09090b] to-transparent pointer-events-none z-10" />

        <div
          data-watermark-track
          data-watermark-speed="32"
          className="flex whitespace-nowrap will-change-transform text-[#222226]"
        >
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="uppercase font-black tracking-tight leading-[1.08] text-[15vw] lg:text-[13.5vw] font-montserrat whitespace-nowrap shrink-0 pr-16 sm:pr-24 lg:pr-32"
            >
              PORTFOLIO PROJECTS
            </span>
          ))}
        </div>
      </div>

      <div className="max-w-[1450px] mx-auto relative z-10 -mt-6 sm:-mt-10 md:-mt-14">
        
        {/* ── 2. Buzzworthy Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-4">
          <div>
            <BuzzworthyTextReveal as="div">
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white uppercase tracking-tight font-montserrat">
                RECENT WORK<span className="text-zinc-400 font-mono text-2xl sm:text-4xl ml-3">[04]</span>
              </h2>
            </BuzzworthyTextReveal>
          </div>

          <p data-reveal="paragraph" className="text-zinc-400 font-mono text-xs sm:text-sm max-w-sm uppercase tracking-wider font-semibold">
            CRAFTING DIGITAL EXPERIENCES THAT ARE EMOTIONAL, MEANINGFUL, AND HIGHLY CONVERTING.
          </p>
        </div>

        {/* Buzzworthy Signature Line Divider */}
        <BuzzworthyLineAnim className="py-4" />

        {/* ── 3. Filters & View All Work Action Bar ── */}
        <div className="mt-8 mb-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10 border-b border-zinc-800 pb-6">
          {/* Left Filter Tabs */}
          <div className="flex items-center gap-6 sm:gap-8">
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`relative text-xs sm:text-sm font-mono uppercase tracking-widest font-bold transition-colors cursor-pointer border-none bg-transparent py-1 ${
                    isActive ? "text-white" : "text-zinc-500 hover:text-white"
                  }`}
                >
                  <span>{tab}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterUnderline"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-white rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Action: Buzzworthy Circle Link */}
          <BuzzworthyCircleLink
            text="EXPLORE ALL WORK"
            onClick={() => onNavigate && onNavigate("projects")}
          />
        </div>

        {/* ── 4. Project Showcase 2-Column Staggered Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 lg:gap-16">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isEven = index % 2 === 1;
              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  isOffset={isEven}
                />
              );
            })}
          </AnimatePresence>
        </div>

        {/* ── 5. Buzzworthy Signature Client Metric Badges Strip ── */}
        <div className="mt-20 sm:mt-28">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            {STATS.map((stat, idx) => (
              <motion.div
                key={idx}
                data-stat-card
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.1 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 sm:p-8 rounded-[24px] bg-[#16161a] border border-white/10 hover:border-white/25 transition-all hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <span data-count={stat.value} className="text-3xl sm:text-5xl font-extrabold text-white font-montserrat tracking-tight block">
                  {stat.value}
                </span>
                <span className="text-xs font-mono text-zinc-300 uppercase tracking-wider font-bold block mt-2">
                  {stat.label}
                </span>
                <p className="text-zinc-400 text-xs font-mono mt-1 font-medium">
                  {stat.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
