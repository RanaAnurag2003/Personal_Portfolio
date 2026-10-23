import React, { useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, Trophy, Award, Star } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { BuzzworthySectionTag, BuzzworthyLineAnim } from "../common/BuzzworthyElements";

const FLOATING_FRAMES = [
  { id: 1, title: "Cyberfiction 3D", offset: "left-[8%]", speed: 60, image: "/project/bloomcare.jpg" },
  { id: 2, title: "NeuroPulse AI", offset: "left-[32%]", speed: -90, image: "/project/neuropulse.jpg" },
  { id: 3, title: "FragWater Liquid", offset: "left-[58%]", speed: 110, image: "/project/fragwater.jpg" },
  { id: 4, title: "Zenith OS", offset: "left-[82%]", speed: -70, image: "/project/zenith.jpg" },
];

/**
 * Buzzworthy Studio Exact Re-creation: #awards (Awards Showcase)
 * Features giant background 'a-w-a-r-d-s' display typography, floating parallax
 * artwork frames drifting at different scroll speeds, and the latest award badge stats.
 */
export default function AwardsSection() {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-90, 90]);
  const y3 = useTransform(scrollYProgress, [0, 1], [110, -110]);
  const y4 = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const transforms = [y1, y2, y3, y4];

  return (
    <section
      id="awards"
      ref={containerRef}
      className="relative w-full bg-[#09090b] text-white pt-28 sm:pt-36 pb-28 sm:pb-36 px-6 sm:px-10 lg:px-16 overflow-hidden select-none border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto">
        
        {/* ── 1. Giant Background Floating Letters: a w a r d s ── */}
        <div className="w-full flex justify-between items-center pointer-events-none select-none overflow-hidden py-6 opacity-15">
          {["A", "W", "A", "R", "D", "S"].map((letter, i) => (
            <span
              key={i}
              className="font-buzzworthy text-7xl sm:text-9xl md:text-[14vw] lg:text-[16vw] text-white leading-none will-change-transform"
            >
              {letter}
            </span>
          ))}
        </div>

        {/* ── 2. Floating Parallax Image Frames ── */}
        <div className="relative h-64 sm:h-80 md:h-96 my-6 pointer-events-none hidden sm:block">
          {FLOATING_FRAMES.map((frame, i) => (
            <motion.div
              key={frame.id}
              style={{ y: transforms[i] }}
              className={`absolute top-0 ${frame.offset} w-44 sm:w-52 md:w-60 aspect-[4/5] rounded-[16px] overflow-hidden bg-[#16161a] border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.8)] will-change-transform`}
            >
              <img
                src={frame.image}
                alt={frame.title}
                className="w-full h-full object-cover grayscale contrast-110 opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* ── 3. Awards Content Block ── */}
        <div className="relative z-10 mt-8">
          {/* Hexagon Line Divider */}
          <BuzzworthyLineAnim className="mb-10 sm:mb-14" />

          <div className="mb-6">
            <BuzzworthySectionTag label="Latest award" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left: Giant Circle Link with Dual Hexagon Arrows */}
            <div className="lg:col-span-6">
              <button
                onClick={() => navigate("/project/bloomcare")}
                className="group flex items-center gap-6 text-left cursor-pointer bg-transparent border-none p-0"
              >
                <h4 className="font-buzzworthy text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase tracking-tight text-white group-hover:text-zinc-300 transition-colors leading-none">
                  BloomCare
                </h4>
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white text-black flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                  <ArrowUpRight className="w-7 h-7 stroke-[2.5]" />
                </div>
              </button>
            </div>

            {/* Right: Verified Award Badge Counters */}
            <div className="lg:col-span-6 flex flex-wrap items-center justify-start lg:justify-end gap-8 sm:gap-12">
              
              {/* Awwwards */}
              <div className="flex items-center gap-3">
                <Trophy className="w-6 h-6 text-white shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">
                    Awwwards
                  </span>
                  <span className="font-buzzworthy text-2xl sm:text-3xl text-white">
                    x 08
                  </span>
                </div>
              </div>

              {/* CSS Design Awards */}
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-white shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">
                    CSSDA
                  </span>
                  <span className="font-buzzworthy text-2xl sm:text-3xl text-white">
                    x 09
                  </span>
                </div>
              </div>

              {/* FWA */}
              <div className="flex items-center gap-3">
                <Star className="w-6 h-6 text-white shrink-0" />
                <div className="flex flex-col">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">
                    The FWA
                  </span>
                  <span className="font-buzzworthy text-2xl sm:text-3xl text-white">
                    x 03
                  </span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
