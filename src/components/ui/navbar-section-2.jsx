"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function NavbarTwo({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        if (window.__lenis) {
          window.__lenis.scrollTo(el, { offset: -30 });
        } else {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b border-zinc-200/80 z-50 select-none sticky top-0">
      <div className="max-w-[1550px] mx-auto px-6 sm:px-10 lg:px-14 py-4 sm:py-5 flex items-center justify-between">
        
        {/* Left: Available for New Project Pill with Buzzworthy Double Dot */}
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-zinc-200 bg-zinc-50/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-zinc-300 transition-colors cursor-default">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full border border-zinc-400 bg-transparent" />
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
          </span>
          <span className="text-zinc-800 text-xs sm:text-[13px] font-mono tracking-tight font-medium uppercase">
            AVAILABLE FOR COMMISSIONS
          </span>
        </div>

        {/* Center: Buzzworthy Signature Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-10">
          <button
            onClick={() => scrollTo("projects")}
            className="text-xs lg:text-sm font-mono uppercase tracking-widest font-semibold text-zinc-800 hover:text-black transition-colors bg-transparent border-none cursor-pointer p-0 flex items-center gap-1.5"
          >
            <span>WORK</span>
            <span className="text-zinc-400 text-xs font-normal">[04]</span>
          </button>

          <button
            onClick={() => scrollTo("attitude-section")}
            className="text-xs lg:text-sm font-mono uppercase tracking-widest font-semibold text-zinc-800 hover:text-black transition-colors bg-transparent border-none cursor-pointer p-0 flex items-center gap-1.5"
          >
            <span>ATTITUDE</span>
            <span className="text-zinc-400 text-xs font-normal">[05]</span>
          </button>

          <button
            onClick={() => scrollTo("services")}
            className="text-xs lg:text-sm font-mono uppercase tracking-widest font-semibold text-zinc-800 hover:text-black transition-colors bg-transparent border-none cursor-pointer p-0 flex items-center gap-1.5"
          >
            <span>SERVICES</span>
            <span className="text-zinc-400 text-xs font-normal">[04]</span>
          </button>

          <button
            onClick={() => scrollTo("experience")}
            className="text-xs lg:text-sm font-mono uppercase tracking-widest font-semibold text-zinc-800 hover:text-black transition-colors bg-transparent border-none cursor-pointer p-0 flex items-center gap-1.5"
          >
            <span>EXPERIENCE</span>
            <span className="text-zinc-400 text-xs font-normal">[9Y+]</span>
          </button>

          <button
            onClick={() => scrollTo("testimonials-section")}
            className="text-xs lg:text-sm font-mono uppercase tracking-widest font-semibold text-zinc-800 hover:text-black transition-colors bg-transparent border-none cursor-pointer p-0"
          >
            REVIEWS
          </button>
        </nav>

        {/* Right: Buzzworthy Magnetic "LET'S TALK" Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollTo("contact")}
            className="px-5 sm:px-6 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs sm:text-sm font-mono uppercase tracking-wider font-semibold flex items-center gap-2 shadow-[0_4px_14px_rgba(0,0,0,0.15)] transition-all active:scale-95 cursor-pointer border-none group"
          >
            <span>LET'S TALK</span>
            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center transition-transform group-hover:rotate-45">
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-800 bg-white cursor-pointer hover:bg-zinc-50"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-zinc-200 bg-white px-6 py-5 flex flex-col gap-3 font-mono"
          >
            <button
              onClick={() => scrollTo("projects")}
              className="flex items-center justify-between py-2.5 text-xs tracking-wider uppercase font-semibold text-zinc-800 text-left bg-transparent border-none cursor-pointer border-b border-zinc-100"
            >
              <span>WORK</span>
              <span className="text-zinc-400">[04]</span>
            </button>
            <button
              onClick={() => scrollTo("attitude-section")}
              className="flex items-center justify-between py-2.5 text-xs tracking-wider uppercase font-semibold text-zinc-800 text-left bg-transparent border-none cursor-pointer border-b border-zinc-100"
            >
              <span>ATTITUDE</span>
              <span className="text-zinc-400">[05]</span>
            </button>
            <button
              onClick={() => scrollTo("services")}
              className="flex items-center justify-between py-2.5 text-xs tracking-wider uppercase font-semibold text-zinc-800 text-left bg-transparent border-none cursor-pointer border-b border-zinc-100"
            >
              <span>SERVICES</span>
              <span className="text-zinc-400">[04]</span>
            </button>
            <button
              onClick={() => scrollTo("experience")}
              className="flex items-center justify-between py-2.5 text-xs tracking-wider uppercase font-semibold text-zinc-800 text-left bg-transparent border-none cursor-pointer border-b border-zinc-100"
            >
              <span>EXPERIENCE</span>
              <span className="text-zinc-400">[9Y+]</span>
            </button>
            <button
              onClick={() => scrollTo("testimonials-section")}
              className="flex items-center justify-between py-2.5 text-xs tracking-wider uppercase font-semibold text-zinc-800 text-left bg-transparent border-none cursor-pointer border-b border-zinc-100"
            >
              <span>REVIEWS</span>
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="flex items-center justify-between py-2.5 text-xs tracking-wider uppercase font-semibold text-black text-left bg-transparent border-none cursor-pointer"
            >
              <span>LET'S TALK</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
