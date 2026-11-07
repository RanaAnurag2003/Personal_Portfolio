import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionConfig } from "./config";

gsap.registerPlugin(ScrollTrigger);

let footerTrigger = null;
let textRollCleanups = [];

/**
 * Initializes fixed reveal footer effect (main content uncovers footer underneath)
 * and kinetic dual-line text roll micro-animations on hover.
 */
export function initRevealFooter(isReducedMotion = false) {
  destroyRevealFooter();

  if (typeof document === "undefined") return;

  const footer = document.querySelector("[data-reveal-footer]") || document.querySelector("footer");

  // 1. Ensure footer is clearly visible and positioned in natural flow without negative overlap
  if (footer) {
    gsap.set(footer, { yPercent: 0, opacity: 1, clearProps: "transform" });
  }

  // 2. Kinetic Text Roll on Hover: Targets [data-text-roll]
  const rollLinks = document.querySelectorAll("[data-text-roll]");

  rollLinks.forEach((link) => {
    // Avoid double-wrapping
    if (link._hasTextRoll) return;

    const originalText = link.textContent.trim();
    link._hasTextRoll = true;

    // Build masked roller structure
    link.style.overflow = "hidden";
    link.style.display = "inline-block";
    link.style.verticalAlign = "top";
    link.style.position = "relative";
    link.innerHTML = `
      <span class="roll-wrapper" style="display: block; position: relative; will-change: transform;">
        <span class="roll-line roll-primary" style="display: block;">${originalText}</span>
        <span class="roll-line roll-secondary" style="display: block; position: absolute; top: 100%; left: 0; width: 100%;">${originalText}</span>
      </span>
    `;

    const wrapper = link.querySelector(".roll-wrapper");

    const onEnter = () => {
      if (isReducedMotion) return;
      gsap.to(wrapper, {
        yPercent: -50,
        duration: 0.45,
        ease: motionConfig.ease.buzzworthy,
        overwrite: "auto",
      });
    };

    const onLeave = () => {
      if (isReducedMotion) return;
      gsap.to(wrapper, {
        yPercent: 0,
        duration: 0.45,
        ease: motionConfig.ease.buzzworthy,
        overwrite: "auto",
      });
    };

    link.addEventListener("mouseenter", onEnter);
    link.addEventListener("mouseleave", onLeave);

    textRollCleanups.push(() => {
      link.removeEventListener("mouseenter", onEnter);
      link.removeEventListener("mouseleave", onLeave);
      link.textContent = originalText;
      delete link._hasTextRoll;
    });
  });
}

/**
 * Destroys footer reveal triggers and cleans up text roll wrappers.
 */
export function destroyRevealFooter() {
  if (footerTrigger) {
    footerTrigger.kill();
    footerTrigger = null;
  }

  textRollCleanups.forEach((cleanup) => cleanup());
  textRollCleanups = [];
}
