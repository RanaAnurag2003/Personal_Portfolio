import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { BuzzworthyCursor } from "./BuzzworthyElements";
import BuzzworthyTVFrame from "./BuzzworthyTVFrame";
import { useAppNavigate } from "../../navigation";
import { initMotion, destroyMotion } from "../../js/motion";

/** Restores the scroll position on navigation, honouring "/path#anchor" links with Lenis support. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { offset: -30 });
        } else {
          target.scrollIntoView({ behavior: "smooth" });
        }
        return;
      }
    }
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

/** Chrome shared by every route: TV screen container outline, follower cursor, and unified GSAP + Lenis motion layer. */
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
    <div className="relative min-h-screen bg-[#09090b] text-white selection:bg-white selection:text-black overflow-x-hidden">
      {/* Buzzworthy Custom Follower Cursor */}
      <BuzzworthyCursor />

      {/* Buzzworthy Fixed Television Container Outline & Fixed Corner Chrome */}
      <BuzzworthyTVFrame onNavigate={onNavigate} />

      <ScrollToTop />
      
      {/* Scrollable Website Canvas (Inner TV section completely black) */}
      <main id="smooth-wrapper" className="w-full relative bg-[#09090b] text-white px-2 sm:px-3 md:px-4 lg:px-5">
        <Outlet context={{ onNavigate }} />
      </main>
    </div>
  );
}
