"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navItems = [
  { label: "Home", sectionId: "home" },
  { label: "About", sectionId: "about" },
  { label: "Experience", sectionId: "experience" },
  { label: "Projects", sectionId: "projects" },
  { label: "Skills", sectionId: "skills" },
  { label: "Services", sectionId: "services" },
];

export default function NavbarTwo({ onNavigate }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 220;
      const sections = navItems
        .map((item) => document.getElementById(item.sectionId))
        .filter(Boolean);

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    setActiveSection(sectionId);
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        if (window.__lenis) {
          window.__lenis.scrollTo(el, { offset: -80 });
        } else {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full font-montserrat bg-white transition-all duration-300 border-none outline-none ${
        isScrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="w-full h-[58px] relative flex items-center justify-between px-4 sm:px-6 lg:px-10 max-w-[1500px] mx-auto border-none outline-none">
        {/* ── Left Side: Brand Logo ── */}
        <div className="flex items-center gap-4 z-10">
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2.5 cursor-pointer bg-transparent border-none p-0 text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-zinc-950 text-white font-bold text-xs flex items-center justify-center font-urbanist shadow-sm">
              PKP
            </div>
            <div className="flex flex-col">
              <span className="text-zinc-950 font-extrabold text-sm leading-tight tracking-tight font-urbanist">
                Prince Kumar Patel
              </span>
              <span className="text-[10px] font-bold text-zinc-500 leading-none tracking-wider uppercase">
                Senior Portfolio
              </span>
            </div>
          </button>
        </div>

        {/* ── Center: Floating Black Curved Navigation Bar ── */}
        <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-0 h-[58px] items-stretch pointer-events-auto border-none outline-none">
          {/* Left Inverted Corner Cutout SVG (overlapping 1px to eliminate seam line) */}
          <svg
            width="40"
            height="58"
            viewBox="0 0 40 58"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 text-black fill-black pointer-events-none stroke-none block -mr-[1px]"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <path
              d="M 0 0 C 14.5 0 26 11.5 26 26 L 26 32 C 26 46.5 37.5 58 41 58 L 41 0 Z"
              fill="currentColor"
            />
          </svg>

          {/* Central Black Bar Content */}
          <div className="bg-black px-4 flex items-center gap-1 font-montserrat border-none outline-none">
            {navItems.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <button
                  key={item.sectionId}
                  onClick={() => handleNavClick(item.sectionId)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-zinc-800 text-white font-bold shadow-xs"
                      : "text-zinc-300 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Inverted Corner Cutout SVG (overlapping 1px to eliminate seam line) */}
          <svg
            width="40"
            height="58"
            viewBox="0 0 40 58"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 text-black fill-black pointer-events-none stroke-none block -ml-[1px]"
            shapeRendering="geometricPrecision"
            aria-hidden="true"
          >
            <path
              d="M 40 0 C 25.5 0 14 11.5 14 26 L 14 32 C 14 46.5 2.5 58 -1 58 L -1 0 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* ── Right Side: Contact Us Button & Mobile Menu Trigger ── */}
        <div className="flex items-center gap-3 z-10">
          <button
            onClick={() => handleNavClick("contact")}
            className="hidden sm:flex items-center gap-1.5 px-4.5 py-2 rounded-full bg-zinc-950 text-white text-xs font-bold hover:bg-zinc-800 transition-all cursor-pointer shadow-xs tracking-wider uppercase font-montserrat"
          >
            <span>Contact Us</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => handleNavClick("contact")}
            className="flex sm:hidden items-center gap-1 px-3 py-1.5 rounded-full bg-zinc-950 text-white text-xs font-bold hover:bg-zinc-800 transition-all cursor-pointer"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex lg:hidden p-2 rounded-lg text-zinc-900 hover:text-black bg-zinc-100 border border-zinc-200 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black text-white border-t border-zinc-800 px-6 py-5 font-montserrat shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                  key={item.sectionId}
                  onClick={() => handleNavClick(item.sectionId)}
                  className={`text-left py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                    activeSection === item.sectionId
                      ? "bg-zinc-800 text-white font-bold"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
