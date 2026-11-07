import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let driftTriggers = [];

/**
 * Initializes decorative scroll parallax drift patterns for hero background elements.
 * Hero entrance sequencing and masked text cycling are managed natively by React
 * to ensure zero DOM conflicts, zero text duplication, and butter-smooth reload transitions.
 */
export function initHeroMotion(isReducedMotion = false) {
  destroyHeroMotion();

  if (typeof document === "undefined") return;

  // Decorative Line / Hexagon Drift Scroll Parallax: Targets [data-parallax-drift]
  if (!isReducedMotion) {
    const driftElements = document.querySelectorAll("[data-parallax-drift]");
    driftElements.forEach((el) => {
      const speed = parseFloat(el.getAttribute("data-drift-speed")) || 0.2;
      const direction = el.getAttribute("data-drift-direction") || "y";
      const travel = speed * 120;

      const vars = {
        ease: "none",
        scrollTrigger: {
          trigger: el.closest("section") || el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      };

      if (direction === "x") {
        vars.x = travel;
      } else {
        vars.y = travel;
      }

      const tween = gsap.to(el, vars);
      if (tween.scrollTrigger) {
        driftTriggers.push(tween.scrollTrigger);
      }
    });
  }
}

/**
 * Destroys parallax triggers on cleanup.
 */
export function destroyHeroMotion() {
  driftTriggers.forEach((trigger) => trigger.kill());
  driftTriggers = [];
}

