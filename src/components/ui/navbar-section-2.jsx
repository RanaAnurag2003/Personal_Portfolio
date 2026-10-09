"use client";

import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight, Sparkles, Mail, User, Code, Briefcase, Layers, Cpu, Phone } from "lucide-react";

export default function NavbarTwo({ onNavigate, currentPage }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home", sectionId: "home" },
    { label: "About", href: "#about", sectionId: "about" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Projects", href: "#projects", sectionId: "projects" },
    { label: "Skills", href: "#skills", sectionId: "skills" },
    { label: "Services", href: "#services", sectionId: "services" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ];

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setMobileOpen(false);
    
    // Check if target section exists on current page
    const targetEl = document.getElementById(item.sectionId);
    if (targetEl) {
      if (window.__lenis) {
        window.__lenis.scrollTo(targetEl, { offset: -80 });
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    } else if (onNavigate) {
      onNavigate(item.sectionId);
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
      scrolled 
        ? "bg-[#09090b]/90 backdrop-blur-md border-b border-white/10 shadow-2xl py-3" 
        : "bg-transparent py-4 sm:py-5"
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand / Owner Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, { sectionId: "home" })}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-gradient-to-br from-[#E5871F] via-[#F27A45] to-[#B8441A] flex items-center justify-center font-extrabold text-white text-sm sm:text-base tracking-wider shadow-lg group-hover:scale-105 transition-transform duration-300 border border-white/20">
              PKP
            </div>
            <div className="flex flex-col">
              <span className="text-white font-bold text-base sm:text-lg tracking-tight group-hover:text-[#F27A45] transition-colors">
                Prince Kumar Patel
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium text-zinc-400 -mt-1 tracking-wide uppercase">
                Full-Stack Developer
              </span>
            </div>
          </a>

          {/* Desktop Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-4 py-1.5 shadow-inner">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className="px-3.5 py-1.5 text-xs xl:text-sm font-medium text-zinc-300 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, { sectionId: "contact" })}
              className="btn-skew-fill btn-skew-fill-white group text-xs font-semibold uppercase tracking-wider py-2.5 px-5 shadow-lg"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-2 lg:hidden">
            <button 
              onClick={() => setMobileOpen((open) => !open)} 
              className="grid size-10 place-items-center rounded-xl bg-white/10 border border-white/15 text-white active:scale-95 transition-all"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: "auto" }} 
            exit={{ opacity: 0, height: 0 }} 
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 z-[110] bg-[#09090b]/95 backdrop-blur-2xl border-b border-zinc-800 shadow-2xl lg:hidden overflow-hidden"
          >
            <div className="flex flex-col gap-2 p-5 max-w-md mx-auto">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-zinc-200 hover:bg-white/10 hover:text-white transition-all border border-transparent hover:border-white/10"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500" />
                </a>
              ))}
              
              <div className="pt-3 mt-2 border-t border-zinc-800 flex flex-col gap-2">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, { sectionId: "contact" })}
                  className="btn-skew-fill btn-skew-fill-white group w-full text-center justify-center py-3 text-xs font-semibold uppercase tracking-wider shadow-lg"
                >
                  <span>Let's Talk</span>
                  <ArrowUpRight className="btn-arrow w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
