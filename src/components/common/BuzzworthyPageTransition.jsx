import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";

// Exact Buzzworthy Studio liquid wave paths (1420x880 coordinate space)
const PATHS = {
  shapeStart:
    "M0 20C0 8.95429 8.86995 0 19.9156 0C68.0089 0 189.957 0 236.667 0C317.505 0 392.495 0 473.333 0C556.906 0 626.428 0 710 0C800.016 0 856.651 0 946.667 0C1067.34 0 1062.66 0 1183.33 0C1273.85 0 1361.73 0 1400 0C1411.05 0 1420 8.95431 1420 20V860C1420 871.046 1411.05 880 1400 880H20C8.95432 880 0 871.046 0 860V20Z",
  menuMid:
    "M0 330.791C0 314.732 18.1732 304.806 32.0206 312.937C78.3273 340.127 166.163 385.5 236.667 385.5C337.333 385.5 392.495 0.5 473.333 0.5C556.906 0.5 626.428 331 710 331C800.016 331 856.651 122 946.667 122C1067.34 122 1062.66 486.5 1183.33 486.5C1257.01 486.5 1328.93 297.715 1373.79 150.656C1380.74 127.87 1420 133.102 1420 156.924V840C1420 851.046 1411.05 860 1400 860H20C8.95432 860 0 851.046 0 840V330.791Z",
  menuEnd:
    "M0 20C0 8.95431 8.88486 0 19.9306 0C61.3757 0 159.423 0 236.667 0C337.333 0 392.495 0 473.333 0C556.906 0 626.428 0 710 0C800.016 0 856.651 0 946.667 0C1067.34 0 1062.66 0 1183.33 0C1273.85 0 1361.73 0 1400 0C1411.05 0 1420 8.95431 1420 20V304C1420 315.046 1411.05 324 1400 324H20C8.95432 324 0 315.046 0 304V20Z",
};

const TOKENS = PATHS.shapeStart.split(/-?\d*\.?\d+(?:e[-+]?\d+)?/g);
const getFloats = (path) => path.match(/-?\d*\.?\d+(?:e[-+]?\d+)?/g).map(Number);

const F_START = getFloats(PATHS.shapeStart);
const F_MID = getFloats(PATHS.menuMid);
const F_END = getFloats(PATHS.menuEnd);

function interpolatePaths(fA, fB, t) {
  let str = TOKENS[0];
  for (let i = 0; i < fA.length; i++) {
    const val = fA[i] + (fB[i] - fA[i]) * t;
    str += Math.round(val * 100) / 100 + TOKENS[i + 1];
  }
  return str;
}

/**
 * Clones the exact BuzzworthyLiquidNavbar opening & closing liquid wave animation
 * on route transitions (skipping initial mount).
 */
export default function BuzzworthyPageTransition() {
  const { pathname } = useLocation();
  const isFirstRef = useRef(true);
  const overlayRef = useRef(null);
  const waveSvgWrapRef = useRef(null);
  const path1Ref = useRef(null);
  const path2Ref = useRef(null);
  const tlRef = useRef(null);

  useEffect(() => {
    if (isFirstRef.current) {
      isFirstRef.current = false;
      return;
    }

    const overlay = overlayRef.current;
    const waveWrap = waveSvgWrapRef.current;
    if (!overlay || !waveWrap) return;

    if (tlRef.current) {
      tlRef.current.kill();
    }

    overlay.style.display = "block";
    gsap.set(waveWrap, { yPercent: 0 });
    path1Ref.current?.setAttribute("d", PATHS.shapeStart);
    path2Ref.current?.setAttribute("d", PATHS.shapeStart);

    const animState = { phase1: 0, phase2: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        tl.timeScale(1.3).reverse();
      },
      onReverseComplete: () => {
        if (overlayRef.current) {
          overlayRef.current.style.display = "none";
        }
      },
    });

    tl.fromTo(
      overlay,
      { opacity: 0 },
      { opacity: 1, duration: 0.18, ease: "power2.out" },
      0
    );

    tl.fromTo(
      animState,
      { phase1: 0 },
      {
        phase1: 1,
        duration: 0.42,
        ease: "expo.in",
        onUpdate: () => {
          const d = interpolatePaths(F_START, F_MID, animState.phase1);
          path1Ref.current?.setAttribute("d", d);
          path2Ref.current?.setAttribute("d", d);
        },
      },
      0
    );

    tl.fromTo(
      animState,
      { phase2: 0 },
      {
        phase2: 1,
        duration: 0.45,
        ease: "expo.out",
        onUpdate: () => {
          const d = interpolatePaths(F_MID, F_END, animState.phase2);
          path1Ref.current?.setAttribute("d", d);
          path2Ref.current?.setAttribute("d", d);
        },
      },
      ">"
    );

    tl.fromTo(
      waveWrap,
      { yPercent: 0 },
      { yPercent: 64, duration: 0.45, ease: "expo.out" },
      "<"
    );

    tlRef.current = tl;
  }, [pathname]);

  return (
    <div
      ref={overlayRef}
      style={{ display: "none", zIndex: 9100 }}
      className="fixed inset-0 bg-white select-none overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="absolute inset-2 sm:inset-3 md:inset-4 lg:inset-5 rounded-[24px] sm:rounded-[32px] md:rounded-[40px] overflow-hidden bg-white">
        <div
          ref={waveSvgWrapRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-hidden"
        >
          <svg
            viewBox="0 0 1420 880"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full opacity-40 translate-y-3"
          >
            <path ref={path1Ref} fill="#000000" />
          </svg>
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

