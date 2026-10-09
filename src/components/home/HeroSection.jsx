import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles, Code2, CheckCircle2, Star, Award, Layers } from "lucide-react";
import Earth3D from "./Earth3D";

const STAT_BADGES = [
  {
    number: "5+",
    label: "Years Experience",
    subtext: "Full-Stack Development",
  },
  {
    number: "20+",
    label: "Digital Solutions",
    subtext: "Enterprise & Web Apps",
  },
  {
    number: "100%",
    label: "Client Satisfaction",
    subtext: "Clean Code & Delivery",
  },
];

export default function HeroSection({ onNavigate }) {
  const handleScrollTo = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else if (onNavigate) {
      onNavigate(sectionId);
    }
  };

  return (
    <div id="home" className="relative bg-[#09090b] text-white pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-24 overflow-hidden">
      
      {/* Background Radial Glow & Gradient Grid Decorative Patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_35%,rgba(229,135,31,0.12),transparent_40%),radial-gradient(circle_at_75%_60%,rgba(242,122,69,0.08),transparent_45%)] pointer-events-none" />
      
      {/* Subtle Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '48px 48px'
        }}
      />

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[580px] lg:min-h-[640px]">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left z-20">
            
            {/* Eyebrow Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center justify-center lg:justify-start self-center lg:self-start gap-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-4 py-1.5 mb-6 shadow-md"
            >
              <span className="flex h-2 w-2 rounded-full bg-[#ff9d31] animate-ping" />
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-zinc-200 uppercase">
                Personal Portfolio
              </span>
              <Sparkles className="w-3.5 h-3.5 text-[#ff9d31]" />
            </motion.div>

            {/* Owner Name Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.05]"
            >
              Prince <span className="brand-gradient-text">Kumar Patel</span>
            </motion.h1>

            {/* Supporting Headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="mt-3 text-lg sm:text-2xl font-medium text-zinc-200 tracking-tight max-w-2xl"
            >
              Building Digital Experiences Through Technology & Innovation
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="mt-4 text-sm sm:text-base lg:text-lg text-zinc-400 font-normal leading-relaxed max-w-xl self-center lg:self-start"
            >
              Explore my professional journey, technical expertise, selected projects, and the digital solutions I create.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => handleScrollTo("projects")}
                className="btn-skew-fill btn-skew-fill-white group py-3 px-7 text-xs sm:text-sm font-semibold uppercase tracking-wider w-full sm:w-auto shadow-xl cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="btn-arrow w-4 h-4" />
              </button>

              <button
                onClick={() => handleScrollTo("contact")}
                className="btn-skew-fill btn-skew-fill-dark group py-3 px-7 text-xs sm:text-sm font-semibold uppercase tracking-wider w-full sm:w-auto cursor-pointer"
              >
                <span>Let's Connect</span>
                <ArrowUpRight className="btn-arrow w-4 h-4" />
              </button>
            </motion.div>

            {/* Highlight Badges / Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.8 }}
              className="mt-10 grid grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto lg:mx-0"
            >
              {STAT_BADGES.map((badge, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center lg:items-start p-3 sm:p-3.5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all shadow-md"
                >
                  <span className="text-xl sm:text-2xl lg:text-3xl font-bold text-[#ff9d31]">
                    {badge.number}
                  </span>
                  <span className="text-[11px] sm:text-xs font-semibold text-white mt-0.5 leading-tight text-center lg:text-left">
                    {badge.label}
                  </span>
                  <span className="text-[9.5px] sm:text-[10px] text-zinc-400 leading-tight hidden sm:block mt-0.5">
                    {badge.subtext}
                  </span>
                </div>
              ))}
            </motion.div>

          </div>

          {/* Right Column: 3D Globe Interactive Canvas */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[340px] sm:min-h-[420px] lg:min-h-[540px]">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full absolute inset-0 flex items-center justify-center pointer-events-auto z-10"
            >
              <Earth3D />
            </motion.div>
          </div>

        </div>
      </section>
    </div>
  );
}
