import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Maximize2, X, MapPin, Layers, ArrowRight } from "lucide-react";
import { api } from "../../api/client";

const DEFAULT_CATEGORIES = [
  "All Photos",
  "Innovation Hubs",
  "Team Culture",
  "Project Highlights",
  "Client Summits",
];

const GALLERY_ITEMS = [
  {
    id: "gal-1",
    title: "Global Tech Hub & AI Innovation Center",
    category: "Innovation Hubs",
    location: "Bengaluru & San Francisco",
    date: "2026",
    tag: "HQ Innovation Lab",
    description: "Our core engineering floor where senior AI researchers and full-stack architects build autonomous multi-agent pipelines.",
    image: "/images/gallery_office_innovation.jpg",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gal-2",
    title: "Hackathon Victory & Sprint Celebration",
    category: "Team Culture",
    location: "Global Engineering Pods",
    date: "2026",
    tag: "Team Hackathon",
    description: "Celebrating our quarterly sprint hackathon winners delivering zero-downtime microservices ahead of schedule.",
    image: "/images/gallery_team_event.jpg",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gal-3",
    title: "Autonomous AI Agent Control Console",
    category: "Project Highlights",
    location: "Enterprise AI Client",
    date: "2026",
    tag: "AI Architecture",
    description: "Custom RAG LLM engine deployed for real-time document intelligence and sub-second automated workflow dispatch.",
    image: "/images/ai_agent_hero_laptop_mockup.webp",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gal-4",
    title: "Real-Time Telemetry & Operations Center",
    category: "Project Highlights",
    location: "London Cloud Hub",
    date: "2025",
    tag: "DevOps Center",
    description: "High-throughput streaming dashboard monitoring 10M+ daily events across distributed Kubernetes clusters.",
    image: "/images/ai_agent_telemetry_dashboard.webp",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gal-5",
    title: "On-Demand Super App Dispatch Architecture",
    category: "Project Highlights",
    location: "Dubai & Singapore",
    date: "2025",
    tag: "SuperApp Platform",
    description: "Turnkey multi-service dispatch architecture with sub-second driver matching and real-time wallet settlement.",
    image: "/images/ondemand_hero_multiservice.webp",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gal-6",
    title: "Executive Client Strategy Summit",
    category: "Client Summits",
    location: "London & New York",
    date: "2026",
    tag: "Strategy Session",
    description: "Quarterly architectural alignment and technology roadmap session with enterprise CTOs and product directors.",
    image: "/images/contact_meeting_bg.webp",
    aspect: "aspect-[16/9]",
  },
  {
    id: "gal-7",
    title: "HIPAA Compliant Telehealth Consultation Portal",
    category: "Project Highlights",
    location: "Boston MedTech",
    date: "2025",
    tag: "MedTech Suite",
    description: "Encrypted video consultation portal integrated with EHR, electronic prescriptions, and automated billing.",
    image: "/images/telehealth_card.webp",
    aspect: "aspect-[4/3]",
  },
  {
    id: "gal-8",
    title: "PaceX High-Performance Gaming & Sports Engine",
    category: "Project Highlights",
    location: "Berlin Esports League",
    date: "2025",
    tag: "Web3 & Sports",
    description: "Scalable live matchmaking backend and Web3 esports tournament platform built for high concurrency.",
    image: "/project/pacexsports.webp",
    aspect: "aspect-[4/3]",
  },
];

export default function GalleryGridSection({ onNavigate }) {
  const [items, setItems] = useState(GALLERY_ITEMS);
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [activeCategory, setActiveCategory] = useState("All Photos");
  const [activeLightbox, setActiveLightbox] = useState(null);

  useEffect(() => {
    let isMounted = true;
    api.getGalleryItems()
      .then((res) => {
        const fetchedList = res?.items || (Array.isArray(res) ? res : null);
        if (fetchedList && fetchedList.length > 0 && isMounted) {
          setItems(fetchedList);
        }
        const fetchedCats = res?.categories;
        if (fetchedCats && fetchedCats.length > 0 && isMounted) {
          setCategories(fetchedCats);
        }
      })
      .catch((err) => {
        console.warn("[GalleryGridSection] Using default fallback items:", err.message);
      });
    return () => { isMounted = false; };
  }, []);

  const filteredItems =
    activeCategory === "All Photos"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section id="gallery-grid-section" className="relative w-full bg-[#f7f4ee] text-zinc-900 pt-4 sm:pt-6 lg:pt-8 pb-16 sm:pb-20 lg:pb-24 px-4 sm:px-8 lg:px-12 xl:px-16 max-w-[1840px] mx-auto selection:bg-[#ff9d31] selection:text-white">
      {/* ── 1. SECTION HEADER & GALLERY FILTER TABS ── */}
      <div className="mb-10 sm:mb-14 lg:mb-16 space-y-6 sm:space-y-8">
        {/* Section Heading — left-aligned matching Work/Blog pages */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
            <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
              Visual Exhibition
            </p>
          </div>
          <h2 className="mt-1 sm:mt-2 uppercase pb-1 font-urbanist font-bold text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-zinc-950">
            Photo <span className="brand-gradient-text">Gallery</span>
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-zinc-600 font-montserrat font-normal max-w-2xl">
            Explore photographs from our global development hubs, team hackathons, client strategy summits, and engineering milestones.
          </p>
        </div>

        {/* Filter Pills — left-aligned */}
        <div className="w-full overflow-x-auto no-scrollbar pb-1">
          <div className="flex items-center justify-start gap-2.5 sm:gap-3 w-max px-0">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-montserrat font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap border-none shadow-sm ${
                    isSelected
                      ? "card-gradient text-[#141414] scale-[1.02]"
                      : "bg-white text-[#666666] hover:text-[#141414] hover:bg-[#FAF8F5]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── 2. STAGGERED 2-COLUMN GALLERY CARDS GRID (Matching Blog Page Card Dimensions & Layout) ── */}
      <AnimatePresence mode="wait">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-16 xl:gap-20 items-start">
          {/* LEFT COLUMN */}
          <div className="flex flex-col gap-14 sm:gap-16 lg:gap-24">
            {filteredItems.filter((_, idx) => idx % 2 === 0).map((item, idx) => (
              <GalleryCardItem key={item.id} item={item} index={idx * 2} onSelect={setActiveLightbox} />
            ))}
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-14 sm:gap-16 lg:gap-24 lg:pt-12">
            {filteredItems.filter((_, idx) => idx % 2 === 1).map((item, idx) => (
              <GalleryCardItem key={item.id} item={item} index={idx * 2 + 1} onSelect={setActiveLightbox} />
            ))}
          </div>
        </div>
      </AnimatePresence>

      {/* ── 3. FULLSCREEN LIGHTBOX MODAL (Matching Website Theme) ── */}
      <AnimatePresence>
        {activeLightbox && (
          <div
            onClick={() => setActiveLightbox(null)}
            className="fixed inset-0 z-[200] bg-zinc-950/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#FFFDF9] rounded-3xl overflow-hidden shadow-2xl border-none flex flex-col md:flex-row font-urbanist"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveLightbox(null)}
                className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-white/90 text-zinc-700 hover:bg-zinc-900 hover:text-white transition-all cursor-pointer shadow-md border-none"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Side */}
              <div className="w-full md:w-3/5 h-[300px] sm:h-[420px] md:h-[520px] relative bg-zinc-100 shrink-0 overflow-hidden">
                <img
                  src={activeLightbox.image}
                  alt={activeLightbox.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info Side */}
              <div className="w-full md:w-2/5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between bg-[#FFFDF9] text-zinc-900">
                <div>
                  <div className="flex items-center gap-2 mb-3.5">
                    <span className="px-3.5 py-1 rounded-full bg-[#ff9d31]/12 text-[#c2691a] text-xs font-montserrat font-extrabold uppercase tracking-wider">
                      {activeLightbox.tag || activeLightbox.category}
                    </span>
                    {activeLightbox.date && (
                      <span className="text-xs text-zinc-400 font-montserrat font-semibold">
                        {activeLightbox.date}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold font-urbanist text-zinc-950 leading-snug mb-3 tracking-tight">
                    {activeLightbox.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-600 font-montserrat leading-relaxed mb-6 font-medium">
                    {activeLightbox.description}
                  </p>

                  <div className="space-y-3 pt-5 border-t border-zinc-200/80">
                    <div className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-600 font-montserrat">
                      <MapPin className="w-4 h-4 text-[#ff9d31] shrink-0" />
                      <span>Location: <strong className="text-zinc-950 font-bold">{activeLightbox.location || "Global"}</strong></span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-600 font-montserrat">
                      <Layers className="w-4 h-4 text-[#ff9d31] shrink-0" />
                      <span>Category: <strong className="text-zinc-950 font-bold">{activeLightbox.category}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-zinc-200/80 mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveLightbox(null);
                      if (onNavigate) onNavigate("contact");
                    }}
                    className="w-full py-3.5 px-6 rounded-2xl brand-gradient hover:opacity-95 text-white font-montserrat font-bold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-md active:scale-98 group"
                  >
                    <span>Schedule Strategy Meeting</span>
                    <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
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

// ── INDIVIDUAL GALLERY CARD ITEM COMPONENT (Matching Blog Cards Aspect Ratio & Grid Structure) ──
function GalleryCardItem({ item, index, onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(item)}
      className="group relative flex flex-col cursor-pointer"
    >
      {/* 1. Wide Rounded Image Wrapper (Matching Blog Section: aspect-[20/15], rounded-2xl sm:rounded-3xl) */}
      <div className="relative w-full aspect-[20/15] rounded-2xl sm:rounded-3xl overflow-hidden bg-zinc-900">
        {/* Full Cover Image — 100% full coverage with zero empty black space */}
        <img
          src={item.image}
          alt={item.title}
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />

        {/* Notch 1: Top-Left Curved Cut Notch with Tag */}
        <div className="absolute top-0 left-0 z-20 flex items-center gap-2 sm:gap-2.5 pr-4 sm:pr-5 pb-3 pt-2.5 pl-4 sm:pl-5 rounded-br-[24px] bg-[#f7f4ee] opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out pointer-events-none group-hover:pointer-events-auto">
          <svg className="absolute top-0 -right-5 w-5 h-5 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16" shapeRendering="geometricPrecision">
            <path d="M16 0 C7.16344 0 0 7.16344 0 16 V0 H16 Z" />
          </svg>

          <svg className="absolute -bottom-5 left-0 w-5 h-5 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16" shapeRendering="geometricPrecision">
            <path d="M0 16 C0 7.16344 7.16344 0 16 0 H0 V16 Z" />
          </svg>

          <span className="px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#f7f4ee] text-zinc-800 text-[11px] sm:text-xs font-semibold tracking-tight whitespace-nowrap font-montserrat">
            {item.tag}
          </span>
        </div>

        {/* Notch 2: Bottom-Right Curved Cut Notch with Circle Maximize Button */}
        <div className="absolute bottom-0 right-0 z-20 flex items-center justify-center p-2.5 sm:p-3 rounded-tl-[24px] bg-[#f7f4ee] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 ease-out pointer-events-none group-hover:pointer-events-auto">
          <svg className="absolute -top-5 right-0 w-5 h-5 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16">
            <path d="M16 0 C16 8.83656 8.83656 16 0 16 H16 V0 Z" />
          </svg>

          <svg className="absolute bottom-0 -left-5 w-5 h-5 text-[#f7f4ee] fill-current stroke-none pointer-events-none" viewBox="0 0 16 16">
            <path d="M0 16 C8.83656 16 16 8.83656 16 0 V16 H0 Z" />
          </svg>

          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-zinc-900 text-white flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105">
            <Maximize2 className="w-5 sm:w-6 h-5 sm:h-6 text-white stroke-[2]" />
          </div>
        </div>

        {/* Soft dark gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* 2. Meta Line (YEAR • LOCATION / CATEGORY) */}
      <div className="mt-4 sm:mt-5 flex items-center gap-2 text-xs sm:text-sm font-montserrat font-semibold tracking-wider text-zinc-500 uppercase">
        <span className="text-zinc-400 font-medium">{item.date || "2026"}</span>
        <span className="text-[#ff9d31] font-semibold">•</span>
        <span className="text-zinc-800 font-semibold tracking-wider">{item.location || item.category}</span>
      </div>

      {/* 3. Title (Matching Blog Card Title) */}
      <h3 className="mt-2 font-urbanist font-bold text-xl sm:text-2xl lg:text-[28px] text-zinc-900 leading-[1.25] tracking-tight group-hover:brand-gradient-text transition-all duration-300">
        {item.title}
      </h3>

      {/* 4. Description */}
      {item.description && (
        <p className="mt-2 text-sm sm:text-base text-zinc-600 font-montserrat leading-relaxed line-clamp-2 font-normal">
          {item.description}
        </p>
      )}
    </motion.div>
  );
}

