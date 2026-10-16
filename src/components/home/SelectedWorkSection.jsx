import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";

const PROJECTS = [
  {
    id: "bloomcare",
    title: "BloomCare - Mental Health App Landing Page",
    badge: "REAL PROJECT",
    type: "Real Project",
    tags: ["Landing Page", "Kumpin Studio"],
    image: "/project/bloomcare.jpg",
    link: "/project/fragwater",
  },
  {
    id: "fragwater",
    title: "FragWater - Luxury Fragrance Landing Page",
    badge: "REAL PROJECT",
    type: "Real Project",
    tags: ["Landing Page", "Kumpin Studio"],
    image: "/project/fragwater.jpg",
    link: "/project/fragwater",
  },
  {
    id: "neuropulse",
    title: "NeuroPulse - AI Brainwave Dashboard",
    badge: "EXPLORATION",
    type: "Exploration",
    tags: ["Web App", "UI/UX Concept"],
    image: "/project/neuropulse.jpg",
    link: "/project/fragwater",
  },
  {
    id: "zenith",
    title: "Zenith Bank - NextGen Fintech Mobile App",
    badge: "REAL PROJECT",
    type: "Real Project",
    tags: ["Mobile App", "Fintech Design"],
    image: "/project/zenith.jpg",
    link: "/project/fragwater",
  },
];

const TABS = ["All", "Real Project", "Exploration"];

function ProjectCard({ project, index }) {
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

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col"
    >
      {/* Image Showcase Frame */}
      <div
        ref={cardRef}
        onClick={() => navigate(project.link || `/project/${project.id}`)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full aspect-[16/10] sm:aspect-[16/10.5] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-zinc-950 shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-shadow duration-500 cursor-pointer"
      >
        {/* Project Thumbnail Image with Subtle Zoom */}
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 select-none"
        />

        {/* Top-Left Pill Badge (REAL PROJECT / EXPLORATION) */}
        <div className="absolute top-4 left-4 sm:top-5 sm:left-5 z-20">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[#111111] text-[11px] font-bold tracking-wider uppercase shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
            {project.badge}
          </span>
        </div>

        {/* Floating Magnetic Hover Circle Button with ↗ */}
        <motion.div
          animate={{
            x: isHovered ? mousePos.x - 30 : "50%",
            y: isHovered ? mousePos.y - 30 : "50%",
            scale: isHovered ? 1 : 0,
            opacity: isHovered ? 1 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 350,
            damping: 25,
            mass: 0.5,
          }}
          className="absolute top-0 left-0 pointer-events-none z-30 w-16 h-16 rounded-full bg-white text-zinc-950 shadow-2xl flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
        >
          <ArrowUpRight className="w-6 h-6 text-[#111111] stroke-[2.5]" />
        </motion.div>
      </div>

      {/* Card Info Details */}
      <div className="pt-5 sm:pt-6 pb-2 px-1 flex flex-col gap-3">
        <h3 className="text-xl sm:text-2xl font-bold text-[#111111] tracking-tight font-montserrat leading-snug group-hover:text-zinc-700 transition-colors">
          {project.title}
        </h3>

        {/* Tag Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1.5 rounded-full bg-zinc-100 hover:bg-zinc-200/80 text-zinc-700 text-xs font-medium transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function SelectedWorkSection({ onNavigate }) {
  const [activeTab, setActiveTab] = useState("All");
  const sectionRef = useRef(null);

  // Modern scroll parallax on background watermark text
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const watermarkX = useTransform(smoothProgress, [0, 1], ["-4%", "4%"]);

  const filteredProjects =
    activeTab === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.type === activeTab);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full bg-white text-zinc-950 pt-20 sm:pt-28 pb-28 sm:pb-36 px-6 sm:px-10 lg:px-14 overflow-hidden rounded-t-[44px] sm:rounded-t-[60px] shadow-[0_-35px_90px_rgba(0,0,0,0.18)] border-t border-zinc-200/80 z-20"
    >
      {/* ── 1. Giant Background Watermark Text: PORTFOLIO ── */}
      <div className="w-full relative flex justify-center items-center pointer-events-none select-none overflow-hidden">
        <motion.span
          style={{ x: watermarkX }}
          className="uppercase font-black tracking-tight leading-none text-[17vw] lg:text-[15vw] text-zinc-100/90 font-montserrat select-none whitespace-nowrap will-change-transform"
        >
          PORTFOLIO
        </motion.span>
      </div>

      {/* ── 2. Foreground Title: /SELECTED WORK ── */}
      <div className="relative -mt-10 sm:-mt-14 md:-mt-20 lg:-mt-24 z-10 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#111111] uppercase tracking-tight font-montserrat"
        >
          /SELECTED WORK
        </motion.h2>
      </div>

      {/* ── 3. Filters & View All Work Action Bar ── */}
      <div className="max-w-[1450px] mx-auto mt-12 sm:mt-16 mb-10 sm:mb-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10 border-b border-zinc-100 pb-6">
        
        {/* Left Filter Tabs */}
        <div className="flex items-center gap-6 sm:gap-8">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative text-sm sm:text-base font-semibold transition-colors cursor-pointer border-none bg-transparent py-1 ${
                  isActive ? "text-[#111111]" : "text-zinc-400 hover:text-zinc-700"
                }`}
              >
                <span>{tab}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeFilterUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#111111] rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Action Button: View All Work ↗ */}
        <a
          href="#projects"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              onNavigate("projects");
            }
          }}
          className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-zinc-200/90 hover:border-zinc-900 bg-white hover:bg-zinc-50 text-zinc-900 text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all group cursor-pointer"
        >
          <span>View All Work</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>

      {/* ── 4. Project Showcase 2-Column Grid ── */}
      <div className="max-w-[1450px] mx-auto relative z-10">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 lg:gap-14"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

    </section>
  );
}
