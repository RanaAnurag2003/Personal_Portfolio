import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, Star, Sparkles, ChevronDown, RotateCcw } from "lucide-react";
import { api } from "../../api/client";
import { mockProjects } from "../../data/workData";

// Fallback Dropdown Options
const DEFAULT_INDUSTRIES = [
  "Choose Work Industry",
  "Media & Entertainment",
  "Beauty & Luxury",
  "SaaS & Analytics",
  "Sports & Fitness",
  "Legal Tech",
  "Food & Hospitality",
  "Automotive & EV",
  "Health & Wellness",
];

const DEFAULT_SERVICES = [
  "Choose Work Service",
  "Web Design",
  "E-Commerce",
  "SaaS & Web App",
  "Mobile App",
  "Brand & Strategy",
  "AI & Automation",
];

const DEFAULT_WORK_TYPES = [
  "Choose Work Type",
  "Public Case Study",
  "Client Platform",
  "Enterprise Solution",
];

const DEFAULT_COUNTRIES = [
  "Choose Work Country",
  "United Kingdom",
  "United States",
  "United Arab Emirates",
  "Germany",
  "Australia",
  "India",
];

export default function WorkProjectsGridSection({ onNavigate }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [projects, setProjects] = useState(mockProjects);
  const [selectedIndustry, setSelectedIndustry] = useState("Choose Work Industry");
  const [selectedService, setSelectedService] = useState("Choose Work Service");
  const [selectedType, setSelectedType] = useState("Choose Work Type");
  const [selectedCountry, setSelectedCountry] = useState("Choose Work Country");
  const [selectedProject, setSelectedProject] = useState(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const [loading, setLoading] = useState(false);

  // Dynamic lists derived from backend if available
  const [industriesList, setIndustriesList] = useState(DEFAULT_INDUSTRIES);
  const [servicesList, setServicesList] = useState(DEFAULT_SERVICES);

  // Parse location.state or searchParams for pre-selected filters
  useEffect(() => {
    const rawInd =
      location.state?.industry ||
      location.state?.category ||
      searchParams.get("industry") ||
      searchParams.get("category");

    if (!rawInd) return;

    const lowerQuery = String(rawInd).toLowerCase().trim();
    const match = industriesList.find((opt) => {
      const optLower = opt.toLowerCase();
      return (
        optLower === lowerQuery ||
        optLower.includes(lowerQuery) ||
        lowerQuery.includes(optLower) ||
        (lowerQuery.includes("health") && optLower.includes("health")) ||
        (lowerQuery.includes("fintech") && (optLower.includes("fintech") || optLower.includes("saas"))) ||
        (lowerQuery.includes("food") && optLower.includes("food")) ||
        (lowerQuery.includes("sport") && optLower.includes("sport")) ||
        (lowerQuery.includes("legal") && optLower.includes("legal")) ||
        (lowerQuery.includes("auto") && optLower.includes("auto")) ||
        (lowerQuery.includes("beauty") && optLower.includes("beauty")) ||
        (lowerQuery.includes("media") && optLower.includes("media"))
      );
    });

    if (match) {
      setSelectedIndustry(match);
      setVisibleCount(4);
    }
  }, [location.state, searchParams, industriesList]);

  // Fetch projects from Backend REST API on mount
  useEffect(() => {
    let isMounted = true;
    async function loadProjectsFromApi() {
      setLoading(true);
      try {
        const response = await api.getProjects({ limit: 100 });
        const list = response?.projects || (Array.isArray(response) ? response : null);
        if (list && list.length > 0 && isMounted) {
          setProjects(list);

          // Build dynamic filter options from backend documents if present
          const uniqueInds = Array.from(new Set(list.map((p) => p.industry || p.category).filter(Boolean)));
          if (uniqueInds.length > 0) {
            setIndustriesList(["Choose Work Industry", ...uniqueInds]);
          }

          const uniqueServs = Array.from(new Set(list.map((p) => p.service || p.serviceCategory).filter(Boolean)));
          if (uniqueServs.length > 0) {
            setServicesList(["Choose Work Service", ...uniqueServs]);
          }
        }
      } catch (err) {
        console.warn("[WorkProjectsGrid] Backend API unreachable. Using static mock projects fallback:", err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadProjectsFromApi();
  }, []);

  // Filter projects based on dropdown selections
  const filteredProjects = projects.filter((p) => {
    const pInd = (p.industry || p.category || "").toLowerCase();
    const sInd = selectedIndustry.toLowerCase();
    const matchIndustry = selectedIndustry === "Choose Work Industry" || pInd.includes(sInd) || sInd.includes(pInd);

    const pServ = (p.service || p.serviceCategory || "").toLowerCase();
    const sServ = selectedService.toLowerCase();
    const matchService = selectedService === "Choose Work Service" || pServ.includes(sServ) || sServ.includes(pServ);

    const pType = (p.workType || "").toLowerCase();
    const sType = selectedType.toLowerCase();
    const matchType = selectedType === "Choose Work Type" || pType.includes(sType);

    const pCountry = (p.country || "").toLowerCase();
    const sCountry = selectedCountry.toLowerCase();
    const matchCountry = selectedCountry === "Choose Work Country" || pCountry.includes(sCountry);

    return matchIndustry && matchService && matchType && matchCountry;
  });

  const isFiltered = 
    selectedIndustry !== "Choose Work Industry" ||
    selectedService !== "Choose Work Service" ||
    selectedType !== "Choose Work Type" ||
    selectedCountry !== "Choose Work Country";

  const handleResetFilters = () => {
    setSelectedIndustry("Choose Work Industry");
    setSelectedService("Choose Work Service");
    setSelectedType("Choose Work Type");
    setSelectedCountry("Choose Work Country");
    setVisibleCount(4);
    if (searchParams.toString()) {
      setSearchParams({}, { replace: true });
    }
  };

  // Currently displayed batch of projects
  const visibleProjects = filteredProjects.slice(0, visibleCount);

  // Separate visible projects into left and right columns for staggered UK-agency masonry grid
  const leftColProjects = visibleProjects.filter((_, idx) => idx % 2 === 0);
  const rightColProjects = visibleProjects.filter((_, idx) => idx % 2 === 1);

  return (
    <section id="projects-section" className="relative w-full bg-[#f7f4ee] text-zinc-900 font-montserrat pt-16 sm:pt-20 lg:pt-24 pb-6 sm:pb-8 lg:pb-10 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1840px] mx-auto selection:bg-[#ff9d31] selection:text-white">
      
      {/* ── 1. SECTION HEADER & FULL-WIDTH 4-DROPDOWN FILTER BAR ── */}
      <div className="mb-12 sm:mb-16 lg:mb-20 space-y-6 sm:space-y-8">
        
        {/* Section Heading */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
            <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
              Selected Portfolio
            </p>
          </div>
          <h2 className="mt-1 sm:mt-2 uppercase pb-1 font-urbanist font-bold text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-zinc-950">
            Featured <span className="brand-gradient-text">Projects</span>
          </h2>
        </div>

        {/* Clean Filter Bar */}
        <div className="w-full pt-2">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            
            {/* Dropdown 1: Choose Work Industry */}
            <FilterDropdownSelect
              label="Choose Work Industry"
              value={selectedIndustry}
              options={industriesList}
              onChange={(val) => { setSelectedIndustry(val); setVisibleCount(4); }}
            />

            {/* Dropdown 2: Choose Work Service */}
            <FilterDropdownSelect
              label="Choose Work Service"
              value={selectedService}
              options={servicesList}
              onChange={(val) => { setSelectedService(val); setVisibleCount(4); }}
            />

            {/* Dropdown 3: Choose Work Type */}
            <FilterDropdownSelect
              label="Choose Work Type"
              value={selectedType}
              options={DEFAULT_WORK_TYPES}
              onChange={(val) => { setSelectedType(val); setVisibleCount(4); }}
            />

            {/* Dropdown 4: Choose Work Country */}
            <FilterDropdownSelect
              label="Choose Work Country"
              value={selectedCountry}
              options={DEFAULT_COUNTRIES}
              onChange={(val) => { setSelectedCountry(val); setVisibleCount(4); }}
            />

          </div>

          {/* Active Filters Reset */}
          {isFiltered && (
            <div className="mt-3 flex items-center gap-3 text-xs text-zinc-500 font-montserrat">
              <span>Showing {visibleProjects.length} of {filteredProjects.length} filtered projects</span>
              <span className="text-zinc-300">•</span>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 font-semibold text-zinc-800 hover:text-[#ff9d31] transition-colors cursor-pointer underline underline-offset-4 font-montserrat"
              >
                <RotateCcw className="w-3 h-3" />
                Reset Filters
              </button>
            </div>
          )}
        </div>

      </div>

      {/* ── 2. STAGGERED 2-COLUMN MASONRY GRID ── */}
      {loading ? (
        <div className="py-20 text-center text-zinc-500 flex flex-col items-center justify-center gap-3 font-montserrat">
          <div className="w-8 h-8 border-4 border-[#ff9d31] border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-semibold">Loading portfolio projects...</p>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="py-20 text-center text-zinc-500 font-montserrat">
          <p className="text-lg font-semibold">No projects match the selected filter combination.</p>
          <button
            onClick={handleResetFilters}
            className="btn-skew-fill btn-skew-fill-dark mt-4 !py-2.5 !px-5 text-xs font-semibold cursor-pointer"
          >
            <span>Reset Filters</span>
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-16 xl:gap-20 items-start">
            
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-14 sm:gap-16 lg:gap-24">
              {leftColProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug || project.id || index}
                  project={project}
                  index={index}
                  onSelect={() => setSelectedProject(project)}
                />
              ))}
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-14 sm:gap-16 lg:gap-24 lg:pt-12">
              {rightColProjects.map((project, index) => (
                <ProjectCard
                  key={project.slug || project.id || index}
                  project={project}
                  index={index}
                  onSelect={() => setSelectedProject(project)}
                />
              ))}
            </div>

          </div>

          {/* ── SHOW MORE PROJECTS BUTTON ── */}
          {visibleCount < filteredProjects.length && (
            <div className="mt-8 sm:mt-10 lg:mt-12 flex items-center justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 4)}
                className="group inline-flex items-center gap-3 text-lg sm:text-xl font-montserrat font-semibold text-zinc-900 hover:text-[#ff9d31] transition-colors cursor-pointer py-2"
              >
                <span className="tracking-tight group-hover:brand-gradient-text transition-all duration-300">Show More Projects</span>
                <div className="w-9 h-9 rounded-full bg-[#f7f4ee] border border-zinc-300/70 group-hover:border-[#ff9d31] group-hover:bg-[#ff9d31] text-zinc-700 group-hover:text-zinc-950 flex items-center justify-center transition-all duration-300 shadow-2xs group-hover:scale-105">
                  <ChevronDown className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover:translate-y-0.5" />
                </div>
              </button>
            </div>
          )}
        </>
      )}

      {/* ── 3. PROJECT DETAIL MODAL SHOWCASE ── */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-[32px] shadow-2xl text-zinc-900 border border-zinc-200 font-montserrat"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-20 w-11 h-11 rounded-full bg-zinc-100 hover:bg-zinc-200 text-zinc-800 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Banner Image */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900 rounded-t-[32px]">
                <img
                  src={selectedProject.image || selectedProject.heroImage || "/images/work_hero_bg.webp"}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="px-3 py-1 rounded-full bg-[#ff9d31] text-black text-xs font-bold uppercase tracking-wider font-montserrat">
                    {selectedProject.year || "2024"} / {selectedProject.clientName || selectedProject.client || "ProbeySoft"} • {selectedProject.country || "United States"}
                  </span>
                  <h3 className="mt-3 font-urbanist text-2xl sm:text-4xl font-bold uppercase leading-tight">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              {/* Modal Content Details */}
              <div className="p-6 sm:p-10 space-y-8 font-montserrat">
                {/* Metrics Grid */}
                {selectedProject.metrics?.length > 0 && (
                  <div className="grid grid-cols-3 gap-4 p-6 bg-zinc-50 rounded-2xl border border-zinc-100">
                    {selectedProject.metrics.map((m, idx) => (
                      <div key={idx} className="text-center">
                        <p className="font-urbanist text-xl sm:text-3xl font-extrabold text-[#ff9d31]">{m.value}</p>
                        <p className="text-xs font-semibold text-zinc-500 uppercase mt-1 font-montserrat">{m.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Description & Full Story */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                    <h4 className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                      Project Overview
                    </h4>
                  </div>
                  <p className="text-zinc-700 text-sm sm:text-base leading-relaxed font-normal font-montserrat">
                    {selectedProject.fullStory || selectedProject.description || selectedProject.summary}
                  </p>
                </div>

                {/* Tech Stack Tags */}
                {(selectedProject.tags?.length > 0 || selectedProject.technologies?.length > 0) && (
                  <div>
                    <h4 className="font-urbanist text-sm font-bold uppercase tracking-wider text-zinc-900 mb-3">
                      Technologies & Deliverables
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(selectedProject.tags || selectedProject.technologies || []).map((tag, idx) => (
                        <span key={idx} className="px-3.5 py-1.5 rounded-full bg-zinc-100 text-zinc-800 text-xs font-semibold border border-zinc-200 font-montserrat">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer Action */}
                <div className="pt-6 border-t border-zinc-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    onClick={() => {
                      const targetSlug = selectedProject.slug || selectedProject.id;
                      setSelectedProject(null);
                      navigate(`/work/${targetSlug}`);
                    }}
                    className="btn-skew-fill btn-skew-fill-white group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                  >
                    <span>Open Dedicated Page</span>
                    <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>

                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      if (onNavigate) onNavigate("contact");
                    }}
                    className="btn-skew-fill btn-skew-fill-dark group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                  >
                    <span>Start Your Project</span>
                    <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}

// ── CUSTOM DROPDOWN SELECT BOX ──
function FilterDropdownSelect({ label, value, options, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const timeoutRef = useRef(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const isDefault = value === label;

  return (
    <div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative inline-block group"
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border transition-all duration-300 cursor-pointer outline-none flex items-center gap-2.5 ${
          isOpen || !isDefault
            ? "border-[#ff9d31] bg-[#f7f4ee] text-zinc-900 shadow-2xs"
            : "border-zinc-300/70 hover:border-zinc-400 bg-[#f7f4ee] hover:bg-[#eeeae1] text-zinc-700 hover:text-zinc-900"
        }`}
      >
        {/* Dropdown Label */}
        <span className={`text-xs sm:text-sm font-montserrat tracking-tight ${isDefault ? "font-medium text-zinc-700 group-hover:text-zinc-900" : "font-semibold brand-gradient-text"}`}>
          {value}
        </span>
        
        <div className={`transition-transform duration-300 ${
          isOpen ? "rotate-180 text-[#ff9d31]" : "rotate-0 text-zinc-400 group-hover:text-[#ff9d31]"
        }`}>
          <svg className="w-2.5 h-2.5 fill-current" viewBox="0 0 12 8">
            <path d="M6 8L0 0H12L6 8Z" />
          </svg>
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-0 z-40 bg-white border border-zinc-200 rounded-xl shadow-xl py-2 min-w-[240px] max-h-64 overflow-y-auto mt-1 font-montserrat"
          >
            {options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  onChange(opt);
                  setIsOpen(false);
                }}
                className={`w-full text-left px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors hover:bg-zinc-100 ${
                  value === opt ? "bg-zinc-100 brand-gradient-text font-semibold" : "text-zinc-700"
                }`}
              >
                {opt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── INDIVIDUAL PROJECT CARD COMPONENT ──
function ProjectCard({ project, index, onSelect }) {
  const navigate = useNavigate();
  const slug = project.slug || project.id;
  const image = project.cardImage || project.image || project.thumbnailUrl || project.heroImage || "/images/work_hero_bg.webp";
  const clientName = project.clientName || project.client || "ProbeySoft";
  const year = project.year || "2024";
  const tags = (project.tags && project.tags.length > 0) ? project.tags : (project.technologies || []);

  const handleCardClick = (e) => {
    // If middle click or ctrl/cmd click, open page
    if (e.ctrlKey || e.metaKey) {
      window.open(`/work/${slug}`, "_blank");
    } else {
      navigate(`/work/${slug}`);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onClick={handleCardClick}
      className="group relative flex flex-col cursor-pointer"
    >
      {/* 1. Wide Rounded Image Wrapper */}
      <div className="relative w-full aspect-[20/15] rounded-2xl sm:rounded-3xl overflow-hidden bg-zinc-100">
        
        {/* Project Image */}
        <img
          src={image} 
          alt={project.title}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />

        {/* Notch 1: Top-Left Curved Cut Notch with Tags */}
        {tags.length > 0 && (
          <div className="absolute top-0 left-0 z-20 flex items-center gap-2 sm:gap-2.5 pr-4 sm:pr-5 pb-3 pt-2.5 pl-4 sm:pl-5 rounded-br-[24px] bg-[#f7f4ee] opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out pointer-events-none group-hover:pointer-events-auto">
            
            <svg className="absolute top-0 -right-5 w-5 h-5 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16" shapeRendering="geometricPrecision">
              <path d="M16 0 C7.16344 0 0 7.16344 0 16 V0 H16 Z" />
            </svg>

            <svg className="absolute -bottom-5 left-0 w-5 h-5 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16" shapeRendering="geometricPrecision">
              <path d="M0 16 C0 7.16344 7.16344 0 16 0 H0 V16 Z" />
            </svg>

          {/* Tag Pills inside the top-left curved notch (Cream Background) */}
          {tags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#f7f4ee] text-zinc-800 text-[11px] sm:text-xs font-semibold tracking-tight whitespace-nowrap font-montserrat"
            >
              {tag}
            </span>
          ))}
        </div>
        )}

        {/* Notch 2: Bottom-Right Curved Cut Notch with Arrow Button */}
        <div className="absolute bottom-0 right-0 z-20 flex items-center justify-center p-2.5 sm:p-3 rounded-tl-[24px] bg-[#f7f4ee] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out pointer-events-none group-hover:pointer-events-auto">
          
          <svg className="absolute -top-5 right-0 w-5 h-5 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16">
            <path d="M16 0 C16 8.83656 8.83656 16 0 16 H16 V0 Z" />
          </svg>

          <svg className="absolute bottom-0 -left-5 w-5 h-5 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16">
            <path d="M0 16 C8.83656 16 16 8.83656 16 0 V16 H0 Z" />
          </svg>

          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-zinc-900 text-white flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
            <ArrowUpRight className="w-5 sm:w-6 h-5 sm:h-6 stroke-[2.5] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
        </div>

        {/* Soft dark gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* 2. Meta Line */}
      <div className="mt-4 sm:mt-5 flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wider text-zinc-500 uppercase font-montserrat">
        <span className="text-zinc-400 font-medium">{year}</span>
        <span className="text-[#ff9d31] font-semibold">•</span>
        <span className="text-zinc-800 font-montserrat font-semibold tracking-wider">{clientName}</span>
      </div>

      {/* 3. Title / Headline */}
      <h3 className="mt-2 font-urbanist font-bold uppercase text-xl sm:text-2xl lg:text-[28px] text-zinc-900 leading-[1.25] tracking-tight group-hover:brand-gradient-text transition-all duration-300">
        {project.title}
      </h3>
    </motion.div>
  );
}
