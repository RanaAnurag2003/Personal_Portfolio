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
          window.__lenis.scrollTo(el, { offset: -20 });
        } else {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  return (
    <header className="w-full bg-white border-b border-zinc-100 z-50 select-none">
      <div className="max-w-[1550px] mx-auto px-6 sm:px-10 lg:px-14 py-5 sm:py-6 flex items-center justify-between">
        
        {/* Left: Available for New Project Pill */}
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-zinc-200/90 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.03)] hover:border-zinc-300 transition-colors">
          <span className="w-2.5 h-2.5 rounded-full bg-[#10b981] shrink-0" />
          <span className="text-zinc-800 text-xs sm:text-sm font-medium tracking-tight">
            Available for New Project
          </span>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12">
          <button
            onClick={() => scrollTo("projects")}
            className="text-sm font-medium text-zinc-900 hover:text-black transition-colors bg-transparent border-none cursor-pointer p-0 flex items-center gap-1.5"
          >
            <span>Work</span>
            <span className="text-zinc-400 font-normal text-xs">[40]</span>
          </button>

          <button
            onClick={() => scrollTo("services")}
            className="text-sm font-medium text-zinc-900 hover:text-black transition-colors bg-transparent border-none cursor-pointer p-0 flex items-center gap-1.5"
          >
            <span>Service</span>
            <span className="text-zinc-400 font-normal text-xs">[4]</span>
          </button>

          <button
            onClick={() => scrollTo("experience")}
            className="text-sm font-medium text-zinc-900 hover:text-black transition-colors bg-transparent border-none cursor-pointer p-0 flex items-center gap-1.5"
          >
            <span>Experience</span>
            <span className="text-zinc-400 font-normal text-xs">[9y+]</span>
          </button>

          <button
            onClick={() => scrollTo("contact")}
            className="text-sm font-medium text-zinc-900 hover:text-black transition-colors bg-transparent border-none cursor-pointer p-0"
          >
            Contact
          </button>
        </nav>

        {/* Right: Let's Talk Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollTo("contact")}
            className="px-5 sm:px-6 py-2.5 rounded-full bg-[#111111] hover:bg-black text-white text-xs sm:text-sm font-medium flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition-all active:scale-95 cursor-pointer border-none group"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
            className="md:hidden border-t border-zinc-100 bg-white px-6 py-4 flex flex-col gap-3"
          >
            <button
              onClick={() => scrollTo("projects")}
              className="flex items-center justify-between py-2 text-sm font-medium text-zinc-800 text-left bg-transparent border-none cursor-pointer"
            >
              <span>Work</span>
              <span className="text-zinc-400 text-xs">[40]</span>
            </button>
            <button
              onClick={() => scrollTo("services")}
              className="flex items-center justify-between py-2 text-sm font-medium text-zinc-800 text-left bg-transparent border-none cursor-pointer"
            >
              <span>Service</span>
              <span className="text-zinc-400 text-xs">[4]</span>
            </button>
            <button
              onClick={() => scrollTo("experience")}
              className="flex items-center justify-between py-2 text-sm font-medium text-zinc-800 text-left bg-transparent border-none cursor-pointer"
            >
              <span>Experience</span>
              <span className="text-zinc-400 text-xs">[9y+]</span>
            </button>
            <button
              onClick={() => scrollTo("contact")}
              className="flex items-center justify-between py-2 text-sm font-medium text-zinc-800 text-left bg-transparent border-none cursor-pointer"
            >
              <span>Contact</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
