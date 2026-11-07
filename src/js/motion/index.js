import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionConfig } from "./config";
import { initSmoothScroll, destroySmoothScroll, pauseLenis, resumeLenis } from "./smoothScroll";
import { initTextReveals, destroyTextReveals } from "./textReveal";
import { initHeroMotion, destroyHeroMotion } from "./heroMotion";
import { initCardReveals, destroyCardReveals } from "./cardReveals";
import { initPinnedStory, destroyPinnedStory } from "./pinnedStory";
import { initClientsMotion, destroyClientsMotion } from "./clientsMotion";
import { initMarquees, destroyMarquees } from "./marqueeMotion";
import { initStatsCounters, destroyStatsCounters } from "./statsCounter";
import { initTestimonialsSlider, destroyTestimonialsSlider } from "./testimonialsMotion";
import { initRevealFooter, destroyRevealFooter } from "./revealFooter";

gsap.registerPlugin(ScrollTrigger);

let matchMediaInstance = null;
let isInitialized = false;

/**
 * Single unified motion initializer.
 * Orchestrates Lenis smooth scrolling and all 10 GSAP motion layers,
 * automatically handling gsap.matchMedia for desktop vs mobile,
 * prefers-reduced-motion accessibility, and image/font load ScrollTrigger refresh.
 */
export function initMotion() {
  if (typeof window === "undefined") return;

  // Destroy any previously active motion instances
  destroyMotion();

  // 1. Initialize Lenis + GSAP ScrollTrigger synchronization
  initSmoothScroll();

  // 2. Check prefers-reduced-motion
  const mediaQueryReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isReducedMotion = mediaQueryReduced.matches;

  // 3. Responsive orchestration using gsap.matchMedia()
  matchMediaInstance = gsap.matchMedia();

  matchMediaInstance.add(
    {
      isDesktop: motionConfig.media.desktop,
      isMobile: motionConfig.media.mobile,
      reduceMotion: motionConfig.media.reducedMotion,
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions;
      const shouldReduce = isReducedMotion || reduceMotion;

      // Initialize all motion modules with appropriate reduction flags
      initTextReveals(shouldReduce);
      initHeroMotion(shouldReduce);
      initCardReveals(shouldReduce);
      initMarquees(shouldReduce);
      initStatsCounters(shouldReduce);

      if (isDesktop && !shouldReduce) {
        // Desktop exclusive full agency motion layers
        initPinnedStory(false, false);
        initClientsMotion(false);
        initTestimonialsSlider(false, false);
        initRevealFooter(false);
      } else {
        // Mobile / Reduced motion fallback
        initPinnedStory(shouldReduce, !isDesktop);
        initClientsMotion(true);
        initTestimonialsSlider(shouldReduce, !isDesktop);
        initRevealFooter(true);
      }

      return () => {
        // Local module cleanup handled on matchMedia transition
      };
    }
  );

  // 4. Refresh ScrollTrigger after all web fonts and images finish loading
  if (document.readyState === "complete") {
    ScrollTrigger.refresh();
  } else {
    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
    });
  }

  // Refresh on font loading
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  isInitialized = true;

  // Expose global controller for menu/modal controls
  window.__motion = {
    refresh: () => ScrollTrigger.refresh(),
    pauseScroll: pauseLenis,
    resumeScroll: resumeLenis,
    destroy: destroyMotion,
  };

  return window.__motion;
}

/**
 * Tears down all GSAP ScrollTriggers, Lenis RAF loops, timers, and listeners.
 */
export function destroyMotion() {
  if (matchMediaInstance) {
    matchMediaInstance.revert();
    matchMediaInstance = null;
  }

  destroySmoothScroll();
  destroyTextReveals();
  destroyHeroMotion();
  destroyCardReveals();
  destroyPinnedStory();
  destroyClientsMotion();
  destroyMarquees();
  destroyStatsCounters();
  destroyTestimonialsSlider();
  destroyRevealFooter();

  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  isInitialized = false;

  if (window.__motion) {
    delete window.__motion;
  }
}

// Re-export individual controls
export {
  motionConfig,
  pauseLenis,
  resumeLenis,
};
