import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionConfig } from "./config";

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;
let tickerCallback = null;

/**
 * Initializes Lenis smooth scrolling and synchronizes its RAF loop directly with GSAP ScrollTrigger.
 */
export function initSmoothScroll() {
  if (typeof window === "undefined") return null;

  // Clean up any existing instance
  destroySmoothScroll();

  lenisInstance = new Lenis({
    lerp: motionConfig.lenis.lerp,
    duration: motionConfig.lenis.duration,
    smoothWheel: motionConfig.lenis.smoothWheel,
    wheelMultiplier: motionConfig.lenis.wheelMultiplier,
    touchMultiplier: motionConfig.lenis.touchMultiplier,
    infinite: motionConfig.lenis.infinite,
  });

  window.__lenis = lenisInstance;

  // 1. Sync Lenis scroll updates with GSAP ScrollTrigger
  lenisInstance.on("scroll", ScrollTrigger.update);

  // 2. Drive Lenis's internal clock with GSAP's high-precision ticker
  tickerCallback = (time) => {
    lenisInstance.raf(time * 1000);
  };
  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);

  // 3. Delegate anchor link smooth scrolling via lenis.scrollTo
  const handleAnchorClick = (e) => {
    const targetAnchor = e.target.closest('a[href^="#"]');
    if (!targetAnchor) return;

    const href = targetAnchor.getAttribute("href");
    if (!href || href === "#") return;

    const targetEl = document.querySelector(href);
    if (targetEl) {
      e.preventDefault();
      lenisInstance.scrollTo(targetEl, {
        offset: -20,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    }
  };

  document.addEventListener("click", handleAnchorClick);
  lenisInstance._anchorHandler = handleAnchorClick;

  return lenisInstance;
}

/**
 * Pauses Lenis smooth scrolling (e.g., when a navigation modal or contact dialog opens).
 */
export function pauseLenis() {
  if (lenisInstance) {
    lenisInstance.stop();
  }
}

/**
 * Resumes Lenis smooth scrolling.
 */
export function resumeLenis() {
  if (lenisInstance) {
    lenisInstance.start();
  }
}

/**
 * Tears down Lenis instance and detaches ticker callbacks.
 */
export function destroySmoothScroll() {
  if (tickerCallback) {
    gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenisInstance) {
    if (lenisInstance._anchorHandler) {
      document.removeEventListener("click", lenisInstance._anchorHandler);
    }
    lenisInstance.destroy();
    lenisInstance = null;
    delete window.__lenis;
  }
}
