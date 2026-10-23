import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BuzzworthySectionTag, BuzzworthyLineAnim } from "../common/BuzzworthyElements";

gsap.registerPlugin(ScrollTrigger);

const CLIENTS_ROW_1 = [
  {
    id: 1,
    name: "Ocean Agency",
    stat: "-34%",
    statLabel: "Bounce Rate Reduction",
    industry: "Environmental Tech",
  },
  {
    id: 2,
    name: "WeWork Global",
    stat: "+20k",
    statLabel: "Active Sign Ups",
    industry: "Co-Working & Real Estate",
  },
  {
    id: 3,
    name: "Selene Aviation",
    stat: "+241%",
    statLabel: "Organic Traffic Increase",
    industry: "Private Aerospace",
  },
  {
    id: 4,
    name: "Hoboken Yogi",
    stat: "+396%",
    statLabel: "Direct Bookings Growth",
    industry: "Wellness & Lifestyle",
  },
  {
    id: 5,
    name: "Nova Robotics",
    stat: "+185%",
    statLabel: "Automation Throughput",
    industry: "Autonomous Systems",
  },
  {
    id: 6,
    name: "Apex Capital",
    stat: "+520%",
    statLabel: "Platform Execution Speed",
    industry: "Quantitative Finance",
  },
  {
    id: 7,
    name: "Horizon Media",
    stat: "+88%",
    statLabel: "Audience Retention Rate",
    industry: "Digital Production",
  },
];

const CLIENTS_ROW_2 = [
  {
    id: 8,
    name: "Modern MD",
    stat: "+433%",
    statLabel: "Platform User Base",
    industry: "Healthcare Infrastructure",
  },
  {
    id: 9,
    name: "Sling Shot Intergalactic",
    stat: "+300%",
    statLabel: "Monthly Inquiries",
    industry: "Creative Studio",
  },
  {
    id: 10,
    name: "Helias Oils",
    stat: "+113%",
    statLabel: "Sales Increase YOY",
    industry: "Luxury E-Commerce",
  },
  {
    id: 11,
    name: "Awestruck Agency",
    stat: "+37%",
    statLabel: "Conversion Rate Uplift",
    industry: "Digital Marketing",
  },
  {
    id: 12,
    name: "Vortex Audio",
    stat: "+160%",
    statLabel: "Daily Active Listeners",
    industry: "Acoustic Engineering",
  },
  {
    id: 13,
    name: "Lumina Bio",
    stat: "+290%",
    statLabel: "Genomic Ingestion Rate",
    industry: "Bioinformatics Platform",
  },
  {
    id: 14,
    name: "Echo Spatial",
    stat: "+410%",
    statLabel: "Spatial Session Length",
    industry: "Spatial Computing",
  },
];

/**
 * Buzzworthy Studio Exact Re-creation: #clients (True Partnership / Join the Family)
 * Pinned full-screen experience with edge-to-edge counter-scrolling rows:
 * - Edge-to-edge layout with zero side gaps, dissolving seamlessly into TV viewport edges
 * - Row 1 scrolls left; Row 2 scrolls right in opposite directions
 * - All cards scroll fully into view before the section completes
 * - Center interactive pulsing heart badge showing dynamic verified client metrics
 */
export default function ClientsSection() {
  const [activeClient, setActiveClient] = useState(CLIENTS_ROW_1[2]); // Selene Aviation (+241%)
  const sectionRef = useRef(null);
  const rowTopRef = useRef(null);
  const rowBottomRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const rowTop = rowTopRef.current;
    const rowBottom = rowBottomRef.current;

    if (!section || !rowTop || !rowBottom) return;

    let pinTrigger = null;
    let timeline = null;

    const mm = gsap.matchMedia();

    // Desktop: Pin section so all cards in both rows travel fully across the screen
    mm.add("(min-width: 769px)", () => {
      const getContainerWidth = () => section.clientWidth;
      
      const getTopScrollDistance = () => {
        return Math.max(800, rowTop.scrollWidth - getContainerWidth() + 120);
      };

      const getBottomScrollDistance = () => {
        return Math.max(800, rowBottom.scrollWidth - getContainerWidth() + 120);
      };

      const getPinDuration = () => {
        return Math.max(1500, Math.round(getTopScrollDistance() * 1.15));
      };

      // Set initial positions:
      // Row 1 starts with Card 1 at the left edge
      // Row 2 starts with Card 14 at the right edge
      gsap.set(rowTop, { x: 30 });
      gsap.set(rowBottom, { x: () => -getBottomScrollDistance() });

      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          pin: true,
          pinSpacing: true,
          start: "top top",
          end: () => `+=${getPinDuration()}`,
          scrub: 1.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Row 1 sweeps left until all 7 cards have fully passed through
      timeline.fromTo(
        rowTop,
        { x: 30 },
        {
          x: () => -getTopScrollDistance(),
          ease: "none",
        },
        0
      );

      // Row 2 sweeps right in the exact opposite direction until all 7 cards have passed through
      timeline.fromTo(
        rowBottom,
        { x: () => -getBottomScrollDistance() },
        {
          x: 30,
          ease: "none",
        },
        0
      );

      pinTrigger = timeline.scrollTrigger;
    });

    // Mobile / Tablet: Smooth unpinned scrub
    mm.add("(max-width: 768px)", () => {
      gsap.fromTo(
        rowTop,
        { x: 20 },
        {
          x: -320,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        rowBottom,
        { x: -320 },
        {
          x: 20,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    });

    return () => {
      mm.revert();
      if (timeline) timeline.kill();
      if (pinTrigger) pinTrigger.kill();
    };
  }, []);

  return (
    <section
      id="clients"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#09090b] text-white pt-14 sm:pt-20 pb-16 sm:pb-24 select-none border-t border-white/10 flex flex-col justify-between overflow-hidden"
    >
      {/* ── Top Header: Line divider + Title + Subhead ── */}
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <BuzzworthyLineAnim className="mb-10 sm:mb-14" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start mb-8 sm:mb-12">
          {/* Left Column (bs-xl-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <BuzzworthySectionTag label="True partnership" />
            <p className="mt-4 text-xs sm:text-sm font-mono tracking-[0.14em] uppercase text-zinc-300 leading-relaxed max-w-md">
              At Probey, our goal is to exceed expectations and build lasting partnerships. Through open communication, trust, and shared aspirations, we establish relationships built on mutual respect.
            </p>
          </div>

          {/* Right Column (bs-xl-7): Giant Headline */}
          <div className="lg:col-span-7">
            <h3 className="font-buzzworthy text-5xl sm:text-7xl md:text-8xl lg:text-[6.2vw] uppercase tracking-tight text-white leading-none">
              Join the Family
              <span className="w-3.5 h-3.5 rounded-full bg-white inline-block ml-3 mb-1" />
            </h3>
          </div>
        </div>
      </div>

      {/* ── Edge-to-Edge Opposite Counter-Scrolling Rows (Zero Gap, Edge Dissolve) ── */}
      <div
        className="relative w-full overflow-hidden py-8 sm:py-12 my-auto"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 48px, black calc(100% - 48px), transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 48px, black calc(100% - 48px), transparent 100%)",
        }}
      >
        
        {/* Center Floating Stat Badge (Buzzworthy .client-stat) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
          <motion.div
            key={activeClient.id}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="w-48 sm:w-56 h-48 sm:h-56 rounded-full bg-white text-black flex flex-col items-center justify-center p-6 shadow-[0_20px_60px_rgba(255,255,255,0.25)] border-2 border-white"
          >
            {/* Heart Glyph with Pulsing Animation */}
            <motion.div
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center mb-2"
            >
              <Heart className="w-4 h-4 fill-white text-white" />
            </motion.div>

            {/* Dynamic Big Metric Stat */}
            <span className="font-buzzworthy text-3xl sm:text-4xl leading-none tracking-tight uppercase">
              {activeClient.stat}
            </span>

            {/* Metric Label */}
            <span className="mt-1 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider text-center text-zinc-700 leading-tight">
              {activeClient.statLabel}
            </span>

            {/* Active Client Name */}
            <span className="mt-2 text-[9px] font-mono tracking-widest uppercase text-zinc-500">
              {activeClient.name}
            </span>
          </motion.div>
        </div>

        {/* Counter-Scrolling Track */}
        <div className="flex flex-col space-y-5 sm:space-y-7">
          
          {/* ── ROW 1: Glides LEFT until all cards have fully passed through ── */}
          <div
            ref={rowTopRef}
            data-clients-row-top
            className="flex items-center gap-5 sm:gap-7 will-change-transform select-none"
          >
            {CLIENTS_ROW_1.map((client) => {
              const isHovered = activeClient.id === client.id;
              return (
                <div
                  key={`r1-${client.id}`}
                  onMouseEnter={() => setActiveClient(client)}
                  className={`w-[280px] sm:w-[330px] md:w-[370px] h-36 sm:h-44 shrink-0 rounded-[18px] border flex flex-col items-center justify-center p-6 transition-all duration-300 cursor-pointer ${
                    isHovered
                      ? "bg-white/10 border-white text-white scale-[1.03] shadow-[0_15px_40px_rgba(255,255,255,0.08)]"
                      : "bg-[#141418] border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span className="font-buzzworthy text-xl sm:text-2xl uppercase tracking-wider text-center">
                    {client.name}
                  </span>
                  <span className="mt-2 text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                    {client.industry}
                  </span>
                </div>
              );
            })}
          </div>

          {/* ── ROW 2: Glides in the OPPOSITE direction (RIGHT) until all cards have fully passed through ── */}
          <div
            ref={rowBottomRef}
            data-clients-row-bottom
            className="flex items-center gap-5 sm:gap-7 will-change-transform select-none"
          >
            {CLIENTS_ROW_2.map((client) => {
              const isHovered = activeClient.id === client.id;
              return (
                <div
                  key={`r2-${client.id}`}
                  onMouseEnter={() => setActiveClient(client)}
                  className={`w-[280px] sm:w-[330px] md:w-[370px] h-36 sm:h-44 shrink-0 rounded-[18px] border flex flex-col items-center justify-center p-6 transition-all duration-300 cursor-pointer ${
                    isHovered
                      ? "bg-white/10 border-white text-white scale-[1.03] shadow-[0_15px_40px_rgba(255,255,255,0.08)]"
                      : "bg-[#141418] border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span className="font-buzzworthy text-xl sm:text-2xl uppercase tracking-wider text-center">
                    {client.name}
                  </span>
                  <span className="mt-2 text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500">
                    {client.industry}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* ── Bottom Subtext Indicator ── */}
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-zinc-500">
        <span>[02 OPPOSE TRACKS]</span>
        <span>SCROLL TO EXPLORE ALL PARTNERS</span>
        <span>[14 TOTAL CLIENTS]</span>
      </div>
    </section>
  );
}
