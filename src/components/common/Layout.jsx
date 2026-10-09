import React, { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Lenis from "lenis";
import Navbar from "./Navbar";
import Footer from "./Footer";
import SiteLoader from "./SiteLoader";
import { pageForPath, useAppNavigate } from "../../navigation";

/** Restores the scroll position on navigation, honouring "/path#anchor" links with Lenis support. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        if (window.__lenis) {
          window.__lenis.scrollTo(target, { offset: -80 });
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

/** Chrome shared by every route: navbar on top, page in the middle, footer below with global Lenis smooth scrolling. */
export default function Layout() {
  const { pathname } = useLocation();
  const onNavigate = useAppNavigate();

  useEffect(() => {
    // Global Lenis smooth scrolling configuration
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    let animationFrameId;
    function raf(time) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    window.__lenis = lenis;

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#09090b] text-white">
      <SiteLoader />
      <ScrollToTop />
      <Navbar onNavigate={onNavigate} currentPage={pageForPath(pathname)} />
      <Outlet context={{ onNavigate }} />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

