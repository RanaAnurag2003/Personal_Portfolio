import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from "motion/react";
import { ArrowUpRight, X, Send } from "lucide-react";
import BuzzworthyLiquidNavbar from "./BuzzworthyLiquidNavbar";
import { flightAt } from "./flightPath";

const NAV_LINKS = [
  { id: "work", label: "Work", count: "04" },
  { id: "intro", label: "About", count: "01" },
  { id: "attitude", label: "Journey", count: "05" },
  { id: "clients", label: "Tech Stack", count: "08" },
  { id: "testimonials", label: "Why Hire Me", count: "06" },
  { id: "footer", label: "Contact", count: "↗" },
];

/**
 * Paper plane in the floating contact button. One progress value (0 -> 1) drives position,
 * heading, size and colour along a smooth spline, so the flight never stutters.
 */
function FlyingPlane() {
  const progress = useMotionValue(0);
  // Shrink the whole flight on narrow screens so it always stays on screen (path is ~400px wide)
  const fitRef = React.useRef(1);
  React.useEffect(() => {
    const fit = () => {
      fitRef.current = Math.min(1, Math.max(0.5, (window.innerWidth - 70) / 400));
    };
    fit();
    window.addEventListener("resize", fit, { passive: true });
    return () => window.removeEventListener("resize", fit);
  }, []);
  const x = useTransform(progress, (p) => flightAt(p).x * fitRef.current);
  const y = useTransform(progress, (p) => flightAt(p).y * fitRef.current);
  const rotate = useTransform(progress, (p) => flightAt(p).rotate);
  const scale = useTransform(progress, [0, 0.05, 0.95, 1], [1, 1.15, 1.15, 1]);
  const color = useTransform(progress, [0, 0.03, 0.97, 1], ["#0a0a0b", "#ffffff", "#ffffff", "#0a0a0b"]); // dark on the glass, white in the sky

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const controls = animate(progress, [0, 1], {
      duration: 6,
      ease: [0.45, 0, 0.4, 1], // gentle take-off and landing, steady cruise in between
      repeat: Infinity,
      repeatDelay: 5,
      delay: 2.5,
    });
    return () => controls.stop();
  }, [progress]);

  // Smoke trail: while flying, drop a puff behind the tail every ~28ms; each puff slowly
  // grows, drifts up a little and fades out, then is removed.
  const [puffs, setPuffs] = useState([]);
  React.useEffect(() => {
    let last = 0;
    let n = 0;
    const unsub = progress.on("change", (p) => {
      if (p < 0.03 || p > 0.96) return;
      const now = performance.now();
      if (now - last < 28) return;
      last = now;
      const { x: fx, y: fy, rotate: r } = flightAt(p);
      const px = fx * fitRef.current;
      const py = fy * fitRef.current;
      const heading = ((r - 45) * Math.PI) / 180; // icon nose = rotate - 45deg
      const id = ++n;
      const puff = {
        id,
        x: px - Math.cos(heading) * 11,
        y: py - Math.sin(heading) * 11,
        size: 11 + Math.random() * 7,
        drift: -6 - Math.random() * 8,
      };
      setPuffs((cur) => [...cur.slice(-90), puff]);
      setTimeout(() => setPuffs((cur) => cur.filter((q) => q.id !== id)), 2300);
    });
    return unsub;
  }, [progress]);

  return (
    <>
      {/* smoke puffs (behind the plane) */}
      <span className="absolute left-1/2 top-1/2 w-0 h-0 pointer-events-none" aria-hidden="true">
        {puffs.map((q) => (
          <motion.span
            key={q.id}
            className="absolute rounded-full"
            style={{
              left: q.x - q.size / 2,
              top: q.y - q.size / 2,
              width: q.size,
              height: q.size,
              background: "radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.18) 55%, rgba(255,255,255,0) 75%)",
              filter: "blur(2.5px)",
            }}
            initial={{ opacity: 0.85, scale: 0.5, y: 0 }}
            animate={{ opacity: 0, scale: 2.6, y: q.drift }}
            transition={{ duration: 2.2, ease: [0.2, 0.6, 0.35, 1] }}
          />
        ))}
      </span>

      <motion.div
        className="relative w-6 h-6 flex items-center justify-center pointer-events-none will-change-transform"
        style={{ x, y, rotate, scale, color }}
      >
        <Send
          className="w-[18px] h-[18px] sm:w-5 sm:h-5 stroke-[2.2]"
          style={{ filter: "drop-shadow(1px 5px 2px rgba(0,0,0,0.42)) drop-shadow(2px 10px 6px rgba(0,0,0,0.30))" }}
        />
      </motion.div>
    </>
  );
}

export default function BuzzworthyTVFrame({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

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
    // Smooth scroll is paused while the menu is open; resume it first or the jump is ignored.
    if (window.__lenis) window.__lenis.start();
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
        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false);
            if (window.__lenis) window.__lenis.start();
            if (pathname === "/") {
              if (window.__lenis) {
                window.__lenis.scrollTo(0);
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }
          }}
          className="group flex items-center gap-3 bg-transparent border-none cursor-pointer p-0 text-left no-underline"
          title="Go to Homepage"
        >
          {/* Buzzworthy Circular Brand Mark: White 'P' on dark page, Black 'P' when menu is open */}
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-black font-montserrat text-lg shadow-md group-hover:scale-105 transition-all duration-300 ${
              menuOpen
                ? "bg-black text-white"
                : "bg-white text-black"
            }`}
          >
            <span>A</span>
          </div>
          <span
            className={`text-xs sm:text-sm font-mono font-bold tracking-widest uppercase hidden sm:inline-block transition-colors duration-300 ${
              menuOpen ? "text-black" : "text-white/90"
            }`}
          >
            ANURAG RANA
          </span>
        </Link>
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
            onClick={() => {
              // Open the contact form popup (ContactSection listens for this). If this page
              // has no contact section, fall back to the contact area on the homepage.
              if (document.getElementById("footer")) {
                window.dispatchEvent(new CustomEvent("open-contact-form"));
              } else {
                handleNavClick("footer");
              }
            }}
            aria-label="Let's talk: open contact form"
            className="group relative w-[62px] h-[62px] sm:w-[72px] sm:h-[72px] rounded-full border-0 outline-none ring-0 flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
            style={{
              // iOS-style glass button: near-white body, soft depth
              background: "linear-gradient(180deg, #fbfbfd 0%, #f1f1f4 45%, #e6e6eb 100%)",
              boxShadow:
                "0 14px 28px rgba(0,0,0,0.38), 0 3px 6px rgba(0,0,0,0.22), inset 0 1px 1px #ffffff, inset 0 -2px 3px rgba(0,0,0,0.07)",
            }}
            title="Let's talk"
            data-cursor="link"
          >
            {/* inner glass rim: a softly recessed centre inside the raised edge */}
            <span
              className="absolute inset-[6px] sm:inset-[7px] rounded-full pointer-events-none"
              style={{
                background: "linear-gradient(180deg, #f3f3f6 0%, #f8f8fa 55%, #eeeef2 100%)",
                boxShadow:
                  "inset 0 3px 6px rgba(0,0,0,0.10), inset 0 -2px 4px rgba(255,255,255,0.95), 0 1px 1px rgba(255,255,255,0.9)",
              }}
              aria-hidden="true"
            />
            {/* soft diagonal glare across the glass */}
            <span
              className="absolute inset-[6px] sm:inset-[7px] rounded-full pointer-events-none"
              style={{
                background:
                  "linear-gradient(125deg, rgba(255,255,255,0) 52%, rgba(255,255,255,0.75) 64%, rgba(255,255,255,0) 76%)",
                filter: "blur(1.5px)",
              }}
              aria-hidden="true"
            />
            <FlyingPlane />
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
