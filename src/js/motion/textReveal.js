import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionConfig } from "./config";

gsap.registerPlugin(ScrollTrigger);

let textTriggers = [];

/**
 * Initializes clean slide-up reveals on paragraphs, labels, badges, and buttons,
 * strictly preserving all React DOM elements, CSS classes, tags, and spans.
 */
export function initTextReveals(isReducedMotion = false) {
  destroyTextReveals();

  if (typeof document === "undefined") return;

  const revealTargets = document.querySelectorAll(
    '[data-reveal="paragraph"], [data-reveal="fade-up"], [data-reveal="label"], [data-reveal="button"], [data-stat-card], [data-service-item], [data-experience-row]'
  );

  revealTargets.forEach((el) => {
    // Avoid interfering with horizontal rail cards inside pinned sections
    if (el.closest("[data-pinned-story]") || el.closest("[data-pinned-testimonials]")) {
      return;
    }

    if (isReducedMotion) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(el, { y: 35, opacity: 0 });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      end: "bottom 8%",
      onEnter: () => {
        // Scrolling downside: comes in from bottom
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          overwrite: "auto",
        });
      },
      onLeave: () => {
        // Scrolling downside past top
        gsap.to(el, {
          y: -30,
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
          overwrite: "auto",
        });
      },
      onEnterBack: () => {
        // Scrolling upside: comes in from top
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          overwrite: "auto",
        });
      },
      onLeaveBack: () => {
        // Scrolling upside past bottom
        gsap.to(el, {
          y: 35,
          opacity: 0,
          duration: 0.4,
          ease: "power2.in",
          overwrite: "auto",
        });
      },
    });

    textTriggers.push(trigger);
  });
}

/**
 * Kills all associated ScrollTriggers.
 */
export function destroyTextReveals() {
  textTriggers.forEach((trigger) => trigger.kill());
  textTriggers = [];
}

