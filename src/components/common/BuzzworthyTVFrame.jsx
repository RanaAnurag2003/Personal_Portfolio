import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import BuzzworthyLiquidNavbar from "./BuzzworthyLiquidNavbar";

const NAV_LINKS = [
  { id: "work", label: "Work", count: "04" },
  { id: "intro", label: "About", count: "01" },
  { id: "attitude", label: "Attitude", count: "05" },
  { id: "clients", label: "Clients", count: "08" },
  { id: "testimonials", label: "Testimonials", count: "10" },
  { id: "footer", label: "Contact", count: "↗" },
];

export default function BuzzworthyTVFrame({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  // Stop/start Lenis when the navigation menu opens or closes
  React.useEffect(() => {
    if (menuOpen) {
      if (window.__lenis) window.__lenis.stop();
    } else {
      if (window.__lenis) window.__lenis.start();
    }
  }, [menuOpen]);

  const handleNavClick = (id) => {
    setMenuOpen(false);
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
    <>
      {/* ── 1. FIXED TELEVISION SCREEN BEZEL CONTAINER ── */}
      {/* Masks everything outside the rounded TV frame in crisp pure white (#ffffff) */}
      <div
        className="fixed inset-2 sm:inset-3 md:inset-4 lg:inset-5 pointer-events-none rounded-[20px] sm:rounded-[26px] md:rounded-[32px] border-0 border-transparent"
        style={{
          boxShadow: "0 0 0 9999px #ffffff",
          zIndex: 9999,
        }}
        aria-hidden="true"
      />

      {/* ── 2. FIXED TOP-LEFT: BRAND LOGO / MONOGRAM ── */}
      <div className="fixed top-7 sm:top-8 md:top-10 lg:top-12 left-7 sm:left-9 md:left-12 lg:left-14 z-[9500] select-none h-11 flex items-center">
        <button
          onClick={() => handleNavClick("hero")}
          className="group flex items-center gap-3 bg-transparent border-none cursor-pointer p-0 text-left"
          title="Return to top"
        >
          {/* Buzzworthy Circular Brand Mark: White 'P' on dark page, Black 'P' when menu is open */}
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-black font-montserrat text-lg shadow-md group-hover:scale-105 transition-all duration-300 ${
              menuOpen
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            <span>P</span>
          </div>
          <span
            className={`text-xs sm:text-sm font-mono font-bold tracking-widest uppercase hidden sm:inline-block transition-colors duration-300 ${
              menuOpen ? "text-black" : "text-white/90"
            }`}
          >
            PROBEY
          </span>
        </button>
      </div>

      {/* ── 4. FIXED TOP-RIGHT: BUZZWORTHY MENU TOGGLE BUTTON (Smooth 3-line to o-o animation) ── */}
      <div className="fixed top-7 sm:top-8 md:top-10 lg:top-12 right-7 sm:right-9 md:right-12 lg:right-14 z-[9500] select-none h-11 flex items-center">
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`group w-11 h-11 flex items-center justify-center rounded-full transition-all duration-300 cursor-pointer overflow-hidden bg-transparent border-none outline-none ring-0 shadow-none focus:outline-none focus:ring-0 ${
            menuOpen
              ? "text-black hover:text-[#ef4444] p-0 hover:scale-110"
              : "text-white p-0 hover:scale-110 hover:text-zinc-300"
          }`}
          aria-label={menuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
          title={menuOpen ? "Close Menu" : "Open Menu"}
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.div
                key="menu-close-glyph"
                initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center w-full h-full"
              >
                {/* Buzzworthy Exact 'o-o' minimal toggle glyph (Image 2) */}
                <svg
                  width="32"
                  height="20"
                  viewBox="0 0 32 20"
                  fill="none"
                  className="transition-transform group-hover:scale-110"
                >
                  <circle cx="7" cy="10" r="4.5" stroke="currentColor" strokeWidth="2.5" />
                  <line x1="11.5" y1="10" x2="20.5" y2="10" stroke="currentColor" strokeWidth="2.5" />
                  <circle cx="25" cy="10" r="4.5" stroke="currentColor" strokeWidth="2.5" />
                </svg>
              </motion.div>
            ) : (
              <motion.div
                key="menu-open-hamburger"
                initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center justify-center w-full h-full"
              >
                {/* Buzzworthy Exact 3-line Pointed Hamburger SVG (Image 1) */}
                <svg
                  width="22"
                  height="28"
                  viewBox="0 0 30 61"
                  fill="none"
                  className="transition-transform group-hover:scale-105"
                >
                  <path d="M5 11V60" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M15 16V45" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M25 1V50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M5 11L9 8.5V3.5L5 1L1 3.5V8.5L5 11Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M25 60L29 57.5V52.5L25 50L21 52.5V57.5L25 60Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* ── 5. FIXED BOTTOM-RIGHT: BUZZWORTHY FLOATING CONTACT CTA ── */}
      {!menuOpen && (
        <div className="fixed bottom-5 sm:bottom-7 md:bottom-8 right-5 sm:right-8 md:right-10 z-50 select-none">
          <button
            onClick={() => handleNavClick("contact")}
            className="group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-black border-none outline-none ring-0 shadow-[0_10px_30px_rgba(255,255,255,0.18)] flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 active:scale-95"
            title="Contact us"
            data-cursor="link"
          >
            {/* Animated Pencil & Arrow Dual Glyph */}
            <div className="relative w-6 h-6 flex items-center justify-center">
              <motion.div
                animate={{ rotate: [0, 45, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowUpRight className="w-6 h-6 stroke-[2.5] text-black transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.div>
            </div>
          </button>
        </div>
      )}

      {/* ── 6. BUZZWORTHY LIQUID MORPHING NAVBAR (EXACT REPLICA OF IMAGE 1 & 2) ── */}
      <BuzzworthyLiquidNavbar
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onNavigate={handleNavClick}
      />
    </>
  );
}
