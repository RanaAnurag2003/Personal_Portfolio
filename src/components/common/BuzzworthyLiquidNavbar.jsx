import React, { useRef, useEffect } from "react";
import gsap from "gsap";

// ── EXACT BUZZWORTHY STUDIO WAVE PATHS (1420x880 Coordinate Space) ──
// Reverse engineered directly from buzzworthystudio.com production script.
// ALL paths share the IDENTICAL token skeleton and exactly 65 floats!
const PATHS = {
  // 1. Initial State: Flat surface covering top or resting
  shapeStart:
    "M0 20C0 8.95429 8.86995 0 19.9156 0C68.0089 0 189.957 0 236.667 0C317.505 0 392.495 0 473.333 0C556.906 0 626.428 0 710 0C800.016 0 856.651 0 946.667 0C1067.34 0 1062.66 0 1183.33 0C1273.85 0 1361.73 0 1400 0C1411.05 0 1420 8.95431 1420 20V860C1420 871.046 1411.05 880 1400 880H20C8.95432 880 0 871.046 0 860V20Z",

  // 2. menuMid: THE ICONIC IMAGE 2 LIQUID MOUNTAIN WAVE (Peak over SERVICES!)
  // Peak 1: (473.333, 0.5) rises all the way up through SERVICES!
  // Peak 2: (946.667, 122) rises under STUDIO!
  // Peak 3: (1373.79, 150.656) rises on the right edge!
  menuMid:
    "M0 330.791C0 314.732 18.1732 304.806 32.0206 312.937C78.3273 340.127 166.163 385.5 236.667 385.5C337.333 385.5 392.495 0.5 473.333 0.5C556.906 0.5 626.428 331 710 331C800.016 331 856.651 122 946.667 122C1067.34 122 1062.66 486.5 1183.33 486.5C1257.01 486.5 1328.93 297.715 1373.79 150.656C1380.74 127.87 1420 133.102 1420 156.924V840C1420 851.046 1411.05 860 1400 860H20C8.95432 860 0 851.046 0 840V330.791Z",

  // 3. menuEnd: THE IMAGE 1 SETTLED RESTING STATE (Rounded top bar at bottom)
  menuEnd:
    "M0 20C0 8.95431 8.88486 0 19.9306 0C61.3757 0 159.423 0 236.667 0C337.333 0 392.495 0 473.333 0C556.906 0 626.428 0 710 0C800.016 0 856.651 0 946.667 0C1067.34 0 1062.66 0 1183.33 0C1273.85 0 1361.73 0 1400 0C1411.05 0 1420 8.95431 1420 20V304C1420 315.046 1411.05 324 1400 324H20C8.95432 324 0 315.046 0 304V20Z",

  // 4. Studio Peak: Buzzworthy's page2 path (Peak at x=946.667, y=0.5 under STUDIO)
  peakStudio:
    "M0 281.943C0 260.021 33.5348 252.576 43.9009 271.893C88.8096 355.58 162.35 466.5 236.667 466.5C356 466.5 365 107.333 472 107.333C579 107.333 626.428 225.5 710 225.5C800.016 225.5 856.651 0.5 946.667 0.5C1067.34 0.5 1062.66 414 1183.33 414C1257.18 414 1329.27 246.617 1374.1 116.704C1381.76 94.5095 1420 100.218 1420 123.698V638C1420 649.046 1411.05 658 1400 658H20C8.95432 658 0 649.046 0 638V281.943Z",

  // 5. Work Peak: Peak at x=236.667, y=0.5 (Under WORK)
  peakWork:
    "M0 330.791C0 314.732 18.1732 304.806 32.0206 312.937C78.3273 120 166.163 0.5 236.667 0.5C337.333 0.5 392.495 385.5 473.333 385.5C556.906 385.5 626.428 331 710 331C800.016 331 856.651 122 946.667 122C1067.34 122 1062.66 486.5 1183.33 486.5C1257.01 486.5 1328.93 297.715 1373.79 150.656C1380.74 127.87 1420 133.102 1420 156.924V840C1420 851.046 1411.05 860 1400 860H20C8.95432 860 0 851.046 0 840V330.791Z",

  // 6. Contact Peak: Peak at x=1183.33, y=0.5 (Under CONTACT)
  peakContact:
    "M0 330.791C0 314.732 18.1732 304.806 32.0206 312.937C78.3273 340.127 166.163 385.5 236.667 385.5C337.333 385.5 392.495 331 473.333 331C556.906 331 626.428 331 710 331C800.016 331 856.651 331 946.667 331C1067.34 331 1062.66 0.5 1183.33 0.5C1257.01 0.5 1328.93 297.715 1373.79 150.656C1380.74 127.87 1420 133.102 1420 156.924V840C1420 851.046 1411.05 860 1400 860H20C8.95432 860 0 851.046 0 840V330.791Z",
};

// Common token skeleton for 100% smooth, continuous 60fps interpolation
const TOKENS = PATHS.shapeStart.split(/-?\d*\.?\d+(?:e[-+]?\d+)?/g);
function getFloats(path) {
  return path.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/g).map(Number);
}

const F_START = getFloats(PATHS.shapeStart);
const F_MID = getFloats(PATHS.menuMid);
const F_END = getFloats(PATHS.menuEnd);
const F_WORK = getFloats(PATHS.peakWork);
const F_SERVICES = F_MID;
const F_STUDIO = getFloats(PATHS.peakStudio);
const F_CONTACT = getFloats(PATHS.peakContact);

// Ultra-fast zero-allocation path interpolator
function interpolatePaths(fA, fB, t) {
  let str = TOKENS[0];
  for (let i = 0; i < fA.length; i++) {
    const val = fA[i] + (fB[i] - fA[i]) * t;
    str += Math.round(val * 100) / 100 + TOKENS[i + 1];
  }
  return str;
}

const NAV_ITEMS = [
  { id: "projects", label: "WORK", floats: F_WORK },
  { id: "services", label: "SERVICES", floats: F_SERVICES },
  { id: "experience", label: "STUDIO", floats: F_STUDIO },
  { id: "contact", label: "CONTACT", floats: F_CONTACT },
];

export default function BuzzworthyLiquidNavbar({ isOpen, onClose, onNavigate }) {
  const overlayRef = useRef(null);
  const waveSvgWrapRef = useRef(null);
  const path1Ref = useRef(null);
  const path2Ref = useRef(null);
  const linksRef = useRef([]);
  const socialRef = useRef(null);
  const masterTlRef = useRef(null);
  const hoverTweenRef = useRef(null);
  const isClosingRef = useRef(false);
  const currentFloatsRef = useRef([...F_END]);

  // Set initial SVG path
  useEffect(() => {
    if (path1Ref.current && path2Ref.current) {
      path1Ref.current.setAttribute("d", PATHS.shapeStart);
      path2Ref.current.setAttribute("d", PATHS.shapeStart);
    }
  }, []);

  // ── UNIFIED, CONTINUOUS GSAP MASTER ANIMATION TIMELINE ──
  useEffect(() => {
    if (isOpen) {
      isClosingRef.current = false;
      currentFloatsRef.current = [...F_END];

      if (overlayRef.current) {
        overlayRef.current.style.display = "block";
      }

      if (masterTlRef.current) {
        masterTlRef.current.kill();
      }
      if (hoverTweenRef.current) {
        hoverTweenRef.current.kill();
      }

      // Single continuous GSAP timeline modeled after Buzzworthy's menuBgAnim + menuInner
      const tl = gsap.timeline({
        onReverseComplete: () => {
          if (overlayRef.current) {
            overlayRef.current.style.display = "none";
          }
          isClosingRef.current = false;
        },
      });

      const animState = {
        phase1: 0, // 0 -> 1: shapeStart to menuMid (THE EXACT IMAGE 2 PEAK SURGE!)
        phase2: 0, // 0 -> 1: menuMid to menuEnd (CONTINUOUS FLOW TO IMAGE 1 SETTLED!)
      };

      // 1. Fade in the white overlay background
      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: "power2.out" },
        0
      );

      // 2. Wave Phase 1: Rapid, organic surge into menuMid (Image 2 peak over SERVICES)
      tl.fromTo(
        animState,
        { phase1: 0 },
        {
          phase1: 1,
          duration: 0.6,
          ease: "expo.in", // Buzzworthy signature fast-attack curve
          onUpdate: () => {
            const d = interpolatePaths(F_START, F_MID, animState.phase1);
            path1Ref.current?.setAttribute("d", d);
            path2Ref.current?.setAttribute("d", d);
          },
        },
        0
      );

      // 3. Wave Phase 2: CONTINUOUS, UNINTERRUPTED morph from menuMid to menuEnd,
      // while simultaneously descending to yPercent: 64% (Image 1 settled state at bottom!)
      tl.fromTo(
        animState,
        { phase2: 0 },
        {
          phase2: 1,
          duration: 0.65,
          ease: "expo.out",
          onUpdate: () => {
            const d = interpolatePaths(F_MID, F_END, animState.phase2);
            path1Ref.current?.setAttribute("d", d);
            path2Ref.current?.setAttribute("d", d);
          },
          onComplete: () => {
            currentFloatsRef.current = [...F_END];
          },
        },
        ">" // Continues seamlessly without ANY pause right after phase 1 completes!
      );

      tl.fromTo(
        waveSvgWrapRef.current,
        { yPercent: 0 },
        { yPercent: 64, duration: 0.65, ease: "expo.out" },
        "<" // Executes in parallel with Phase 2!
      );

      // 4. Staggered reveal of nav links (WORK, SERVICES, STUDIO, CONTACT)
      tl.fromTo(
        linksRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        },
        "-=0.7" // Starts revealing as wave begins descending
      );

      // 5. Reveal social links
      if (socialRef.current) {
        tl.fromTo(
          socialRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
          "-=0.4"
        );
      }

      masterTlRef.current = tl;
    } else {
      if (masterTlRef.current && !isClosingRef.current) {
        isClosingRef.current = true;
        masterTlRef.current.timeScale(1.3).reverse();
      }
    }
  }, [isOpen]);

  // Smooth reverse close handler
  const handleClose = (targetId = null) => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    if (masterTlRef.current) {
      masterTlRef.current.timeScale(1.3).reverse();
      masterTlRef.current.eventCallback("onReverseComplete", () => {
        if (overlayRef.current) {
          overlayRef.current.style.display = "none";
        }
        isClosingRef.current = false;
        onClose();
        if (targetId) {
          if (onNavigate) {
            onNavigate(targetId);
          } else {
            const el = document.getElementById(targetId);
            if (el) {
              if (window.__lenis) {
                window.__lenis.scrollTo(el, { offset: -20 });
              } else {
                el.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }
          }
        }
      });
    } else {
      onClose();
    }
  };

  // ── INTERACTIVE WAVE HOVER REACTIVITY (SEAMLESS, CONTINUOUS & BUG-FREE) ──
  const handleLinkHover = (targetFloats) => {
    if (isClosingRef.current) return;
    if (hoverTweenRef.current) hoverTweenRef.current.kill();

    const startFloats = [...currentFloatsRef.current];
    const hoverState = { t: 0 };
    hoverTweenRef.current = gsap.to(hoverState, {
      t: 1,
      duration: 0.45,
      ease: "power2.out",
      onUpdate: () => {
        let str = TOKENS[0];
        for (let i = 0; i < startFloats.length; i++) {
          const val = startFloats[i] + (targetFloats[i] - startFloats[i]) * hoverState.t;
          currentFloatsRef.current[i] = val;
          str += Math.round(val * 100) / 100 + TOKENS[i + 1];
        }
        path1Ref.current?.setAttribute("d", str);
        path2Ref.current?.setAttribute("d", str);
      },
    });

    // Gentle fluid wave undulation at the bottom - remains safely below buttons!
    gsap.to(waveSvgWrapRef.current, {
      yPercent: 58,
      duration: 0.45,
      ease: "power2.out",
    });
  };

  const handleLinkLeave = () => {
    if (isClosingRef.current) return;
    if (hoverTweenRef.current) hoverTweenRef.current.kill();

    const startFloats = [...currentFloatsRef.current];
    const leaveState = { t: 0 };
    hoverTweenRef.current = gsap.to(leaveState, {
      t: 1,
      duration: 0.45,
      ease: "power2.out",
      onUpdate: () => {
        let str = TOKENS[0];
        for (let i = 0; i < startFloats.length; i++) {
          const val = startFloats[i] + (F_END[i] - startFloats[i]) * leaveState.t;
          currentFloatsRef.current[i] = val;
          str += Math.round(val * 100) / 100 + TOKENS[i + 1];
        }
        path1Ref.current?.setAttribute("d", str);
        path2Ref.current?.setAttribute("d", str);
      },
    });

    // Settle back to resting 64% at the bottom
    gsap.to(waveSvgWrapRef.current, {
      yPercent: 64,
      duration: 0.45,
      ease: "power2.out",
    });
  };

  return (
    <div
      ref={overlayRef}
      style={{
        display: "none",
        zIndex: 9000,
      }}
      className="fixed inset-0 bg-white select-none overflow-hidden"
    >
      {/* Inner Screen Container strictly aligned to TV frame dimensions and rounded corners */}
      <div className="absolute inset-2 sm:inset-3 md:inset-4 lg:inset-5 rounded-[24px] sm:rounded-[32px] md:rounded-[40px] overflow-hidden bg-white flex flex-col justify-start">
        {/* ── 1. TOP HEADER BAR: EXACT BUZZWORTHY MONOCHROME MONOGRAM & O-O ICON ── */}
        <div className="relative z-30 w-full px-7 sm:px-9 md:px-12 lg:px-14 pt-7 sm:pt-8 md:pt-10 lg:pt-12 flex items-center justify-between">
          {/* Top-Left: Black circular brand monogram */}
          <button
            onClick={() => handleClose("hero")}
            className="group flex items-center gap-3 bg-transparent border-none cursor-pointer p-0"
            title="Return to top"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black text-white flex items-center justify-center font-black font-montserrat text-xl sm:text-2xl shadow-md group-hover:scale-105 transition-transform">
              <span>P</span>
            </div>
          </button>

          {/* Top-Right: Buzzworthy exact 'o-o' minimal toggle glyph */}
          <button
            onClick={() => handleClose()}
            className="group flex items-center justify-center p-1.5 text-black hover:opacity-50 transition-all duration-300 cursor-pointer bg-transparent border-none"
            aria-label="Close Navigation"
            title="Close Navigation"
          >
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
          </button>
        </div>

        {/* ── 2. CENTER NAVIGATION TYPOGRAPHY (SHIFTED VERTICALLY UPWARDS) ── */}
        <div className="relative z-10 w-full max-w-[1550px] mx-auto px-4 sm:px-8 md:px-12 mt-6 sm:mt-10 md:mt-14 lg:mt-16 flex flex-col items-center text-center">
          {/* Giant Horizontal Nav Bar: WORK . SERVICES . STUDIO . CONTACT . (100% SINGLE ROW) */}
          <nav className="w-full flex items-center justify-center flex-nowrap whitespace-nowrap overflow-x-hidden">
            {NAV_ITEMS.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => (linksRef.current[idx] = el)}
                className="inline-flex items-center shrink-0"
              >
                <button
                  onMouseEnter={() => handleLinkHover(item.floats)}
                  onMouseLeave={handleLinkLeave}
                  onClick={() => handleClose(item.id)}
                  className="group relative bg-transparent border-none cursor-pointer p-0 text-left transition-transform duration-300 hover:scale-105 active:scale-95"
                >
                  <span
                    className="font-bold uppercase tracking-wider text-black group-hover:text-zinc-500 transition-colors duration-200 leading-none"
                    style={{
                      fontSize: "clamp(1.75rem, 3.6vw, 4.2rem)",
                      fontFamily: "'Bebas Neue', 'Barlow Condensed', 'Oswald', sans-serif",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {item.label}
                  </span>
                </button>

                {/* Buzzworthy Signature High-Contrast Hexagon Dot */}
                <span className="inline-flex items-center mx-2 sm:mx-3 md:mx-4 lg:mx-5 text-black">
                  <svg
                    viewBox="0 0 10 11"
                    className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-3.5 md:h-3.5 lg:w-4 lg:h-4 fill-current transition-transform duration-300 hover:scale-125"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M10 8.12543L5 11L-2.25534e-07 8.12543L2.3356e-07 2.87401L5 2.18537e-07L10 2.87401L10 8.12543Z"
                    />
                  </svg>
                </span>
              </div>
            ))}
          </nav>

          {/* Social Links Row (Positioned below main links) */}
          <div
            ref={socialRef}
            className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 md:gap-11 mt-6 sm:mt-8 md:mt-10 text-[10px] sm:text-xs font-mono font-bold tracking-[0.25em] text-black/70 uppercase"
          >
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-black hover:underline transition-colors duration-200"
            >
              LINKEDIN
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-black hover:underline transition-colors duration-200"
            >
              INSTAGRAM
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-black hover:underline transition-colors duration-200"
            >
              TWITTER
            </a>
            <a
              href="https://behance.net"
              target="_blank"
              rel="noreferrer"
              className="hover:text-black hover:underline transition-colors duration-200"
            >
              BEHANCE
            </a>
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-black hover:underline transition-colors duration-200"
            >
              DRIBBBLE
            </a>
          </div>
        </div>

        {/* ── 3. EXACT BUZZWORTHY LIQUID WAVE MOUNTAIN ANIMATION (PURE BLACK AS REQUESTED) ── */}
        <div
          ref={waveSvgWrapRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-hidden"
        >
          {/* Layer 1: Black Under-layer for 3D liquid depth */}
          <svg
            viewBox="0 0 1420 880"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full opacity-40 translate-y-3"
          >
            <path ref={path1Ref} fill="#000000" />
          </svg>

          {/* Layer 2: Primary Foreground Liquid Wave (Pure Black) */}
          <svg
            viewBox="0 0 1420 880"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full"
          >
            <path ref={path2Ref} fill="#000000" />
          </svg>
        </div>
      </div>
    </div>
  );
}
