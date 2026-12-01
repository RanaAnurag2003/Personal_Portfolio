import React, { useEffect } from "react";
import { Toaster } from "sileo";
import "sileo/styles.css";
import { Outlet, useLocation } from "react-router-dom";
import { BuzzworthyCursor } from "./BuzzworthyElements";
import BuzzworthyTVFrame from "./BuzzworthyTVFrame";
import BuzzworthyBackgroundPattern from "./BuzzworthyBackgroundPattern";
import BuzzworthyPageTransition from "./BuzzworthyPageTransition";
import { useAppNavigate } from "../../navigation";
import { initMotion, destroyMotion } from "../../js/motion";

/** Restores the scroll position on navigation, honouring "/path#anchor" links with Lenis support. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Wait until the page's motion layer (Lenis smooth scroll) has been re-created
      // for the new route, otherwise its reset cancels this scroll and we land on the hero.
      let tries = 0;
      let timer;
      const go = () => {
        const target = document.querySelector(hash);
        if (target && window.__lenis) {
          window.__lenis.scrollTo(target, { offset: -30, immediate: true });
          return;
        }
        if (target && tries > 20) {
          target.scrollIntoView();
          return;
        }
        tries += 1;
        timer = setTimeout(go, 50);
      };
      timer = setTimeout(go, 120);
      return () => clearTimeout(timer);
    }
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

/** Chrome shared by every route: TV screen container outline, follower cursor, background hex pattern, and unified GSAP + Lenis motion layer. */
export default function Layout() {
  const onNavigate = useAppNavigate();
  const location = useLocation();

  useEffect(() => {
    // Initialize award-winning agency motion layer (Lenis, GSAP ScrollTrigger, reveals, parallax)
    const motion = initMotion();

    return () => {
      destroyMotion();
    };
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen bg-[#09090b] text-white selection:bg-white selection:text-black overflow-x-clip">
      {/* Buzzworthy Custom Follower Cursor */}
      <BuzzworthyCursor />

      {/* Buzzworthy Dynamic Hexagon Background Gridlines (active on scroll) */}
      <BuzzworthyBackgroundPattern />

      {/* Buzzworthy Fixed Television Container Outline & Fixed Corner Chrome */}
      <BuzzworthyTVFrame onNavigate={onNavigate} />

      {/* Liquid Wave Route Transition (cloned from navbar opening & closing) */}
      <BuzzworthyPageTransition />

      <ScrollToTop />

      {/* Toast notifications (sileo); sits above the site frame */}
      <div className="relative" style={{ zIndex: 10050 }}>
        <Toaster position="top-center" theme="dark" offset={{ top: 28 }} />
      </div>
      
      {/* Scrollable Website Canvas (Transparent to reveal kinetic hexagon background) */}
      <main id="smooth-wrapper" className="w-full relative z-10 bg-transparent text-white px-2 sm:px-3 md:px-4 lg:px-5">
        <Outlet context={{ onNavigate }} />
      </main>
    </div>
  );
}
