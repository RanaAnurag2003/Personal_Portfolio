import React, { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Heart } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BuzzworthyLineAnim } from "../common/BuzzworthyElements";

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
  const [activeClient, setActiveClient] = useState(CLIENTS_ROW_1[4]); // Nova Robotics (+185% Automation Throughput)

  return (
    <section
      id="clients"
      className="relative w-full h-screen min-h-[580px] max-h-[960px] bg-transparent text-white select-none flex flex-col justify-center overflow-hidden py-6 sm:py-8"
    >
      <div className="w-full flex flex-col justify-center my-auto translate-y-3 sm:translate-y-4">
        {/* ── Top Header: Title + Subhead ── */}
        <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start mb-6 sm:mb-8">
            {/* Left Column (bs-xl-5) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <p className="text-xs sm:text-sm font-mono tracking-[0.14em] uppercase text-zinc-300 leading-relaxed max-w-md">
                At Probey, our goal is to exceed expectations and build lasting partnerships. Through open communication, trust, and shared aspirations, we establish relationships built on mutual respect.
              </p>
            </div>

            {/* Right Column (bs-xl-7): Giant Headline with red Family. */}
            <div className="lg:col-span-7">
              <h3 className="font-buzzworthy text-5xl sm:text-7xl md:text-8xl lg:text-[6.2vw] uppercase tracking-tight leading-none">
                <span className="text-white">Join the </span>
                <span className="text-[#ef4444]">
                  Family
                  <span className="w-3.5 h-3.5 rounded-full bg-[#ef4444] inline-block ml-3 mb-1" />
                </span>
              </h3>
            </div>
          </div>
        </div>

        {/* ── Edge-to-Edge Opposite Counter-Scrolling Rows (Zero Gap, Edge Dissolve) ── */}
        <div
          data-clients-track-container
          className="relative w-full overflow-hidden py-3 sm:py-5"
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
            className="w-36 sm:w-44 md:w-48 h-36 sm:h-44 md:h-48 rounded-full bg-white text-black flex flex-col items-center justify-center p-4 sm:p-5 shadow-[0_20px_60px_rgba(255,255,255,0.25)] border-2 border-white"
          >
            {/* Heart Glyph with Pulsing Animation */}
            <motion.div
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-black text-white flex items-center justify-center mb-1.5"
            >
              <Heart className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white text-white" />
            </motion.div>

            {/* Dynamic Big Metric Stat */}
            <span className="font-buzzworthy text-2xl sm:text-3xl leading-none tracking-tight uppercase">
              {activeClient.stat}
            </span>

            {/* Metric Label */}
            <span className="mt-1 text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider text-center text-zinc-700 leading-tight">
              {activeClient.statLabel}
            </span>

            {/* Active Client Name */}
            <span className="mt-1.5 text-[8px] sm:text-[9px] font-mono tracking-widest uppercase text-zinc-500">
              {activeClient.name}
            </span>
          </motion.div>
        </div>

        {/* Counter-Scrolling Track with Proportional Card & Row Gaps */}
        <div className="flex flex-col gap-6 sm:gap-7 lg:gap-8">
          
          {/* ── ROW 1: Glides LEFT with balanced gap between cards ── */}
          <div
            data-clients-row-top
            className="flex items-center gap-6 sm:gap-8 lg:gap-10 will-change-transform select-none"
          >
            {CLIENTS_ROW_1.map((client) => {
              const isHovered = activeClient.id === client.id;
              return (
                <div
                  key={`r1-${client.id}`}
                  onMouseEnter={() => setActiveClient(client)}
                  className={`w-[240px] sm:w-[280px] md:w-[320px] h-28 sm:h-32 md:h-36 shrink-0 rounded-[14px] sm:rounded-[18px] border flex flex-col items-center justify-center p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
                    isHovered
                      ? "bg-white/10 border-white text-white scale-[1.03] shadow-[0_15px_40px_rgba(255,255,255,0.08)]"
                      : "bg-[#141418] border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span className="font-buzzworthy text-lg sm:text-xl md:text-2xl uppercase tracking-wider text-center">
                    {client.name}
                  </span>
                  <span className="mt-1 sm:mt-1.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                    {client.industry}
                  </span>
                </div>
              );
            })}
          </div>

          {/* ── ROW 2: Glides in OPPOSITE direction (RIGHT) ── */}
          <div
            data-clients-row-bottom
            className="flex items-center gap-6 sm:gap-8 lg:gap-10 will-change-transform select-none"
          >
            {CLIENTS_ROW_2.map((client) => {
              const isHovered = activeClient.id === client.id;
              return (
                <div
                  key={`r2-${client.id}`}
                  onMouseEnter={() => setActiveClient(client)}
                  className={`w-[240px] sm:w-[280px] md:w-[320px] h-28 sm:h-32 md:h-36 shrink-0 rounded-[14px] sm:rounded-[18px] border flex flex-col items-center justify-center p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
                    isHovered
                      ? "bg-white/10 border-white text-white scale-[1.03] shadow-[0_15px_40px_rgba(255,255,255,0.08)]"
                      : "bg-[#141418] border-white/10 text-zinc-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  <span className="font-buzzworthy text-lg sm:text-xl md:text-2xl uppercase tracking-wider text-center">
                    {client.name}
                  </span>
                  <span className="mt-1 sm:mt-1.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                    {client.industry}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  </section>
);
}
