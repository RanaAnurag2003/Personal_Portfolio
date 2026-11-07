import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionConfig } from "./config";

gsap.registerPlugin(ScrollTrigger);

let marquees = [];

/**
 * Initializes infinite horizontal marquees that pause on hover
 * and dynamically flip travel direction according to scroll velocity/direction.
 */
export function initMarquees(isReducedMotion = false) {
  destroyMarquees();

  if (typeof document === "undefined") return;

  const containers = document.querySelectorAll("[data-marquee]");

  containers.forEach((container) => {
    const track = container.querySelector("[data-marquee-track]") || container.firstElementChild;
    if (!track) return;

    if (isReducedMotion) {
      gsap.set(track, { x: 0 });
      return;
    }

    // Duplicate track contents if needed to ensure seamless continuous wrap
    const baseSpeed = parseFloat(container.getAttribute("data-marquee-speed")) || 28; // seconds per cycle
    let timeScale = 1;

    // Create infinite seamless loop timeline
    const tween = gsap.to(track, {
      xPercent: -50,
      ease: motionConfig.ease.linear,
      duration: baseSpeed,
      repeat: -1,
    });

    // 1. Pause on hover
    const onEnter = () => {
      gsap.to(tween, { timeScale: 0, duration: 0.35, ease: "power2.out" });
    };
    const onLeave = () => {
      gsap.to(tween, { timeScale: timeScale, duration: 0.35, ease: "power2.out" });
    };

    container.addEventListener("mouseenter", onEnter);
    container.addEventListener("mouseleave", onLeave);

    // 2. Direction flip tied to scroll direction
    const scrollTrigger = ScrollTrigger.create({
      trigger: container,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        // self.direction: 1 = scrolling down, -1 = scrolling up
        const targetScale = self.direction === 1 ? 1 : -1;
        if (targetScale !== timeScale) {
          timeScale = targetScale;
          gsap.to(tween, {
            timeScale: targetScale,
            duration: 0.4,
            ease: "power2.out",
          });
        }
      },
    });

    marquees.push({
      container,
      tween,
      scrollTrigger,
      onEnter,
      onLeave,
    });
  });

  // Initialize all synchronized section background watermark headings
  initWatermarkHeadings(isReducedMotion);
}

let watermarkTriggers = [];

/**
 * Initializes continuous scroll-driven horizontal watermark headings across sections.
 * Synchronized directly with GSAP ScrollTrigger and Lenis:
 * Starts at x: 0 at the start of the section and glides smoothly across the screen.
 */
export function initWatermarkHeadings(isReducedMotion = false) {
  destroyWatermarkHeadings();

  if (typeof document === "undefined") return;

  const watermarks = document.querySelectorAll("[data-watermark-text]");

  watermarks.forEach((el) => {
    const section = el.closest("section") || el.parentElement;
    if (!section) return;

    // Reset clean initial position: x = 0
    gsap.set(el, { x: 0 });

    if (isReducedMotion) return;

    const tween = gsap.fromTo(
      el,
      { x: 0 },
      {
        x: () => -Math.round(Math.min(window.innerWidth * 0.65, 950)),
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          endTrigger: section,
          end: "bottom 80%", // Finishes horizontally well before the section ends on scroll
          scrub: 0.15, // Fast, snappy, real-time response on both scroll up and scroll down
          invalidateOnRefresh: true,
        },
      }
    );

    if (tween.scrollTrigger) {
      watermarkTriggers.push(tween.scrollTrigger);
    }
  });
}

/**
 * Kills all watermark heading triggers.
 */
export function destroyWatermarkHeadings() {
  watermarkTriggers.forEach((trigger) => trigger.kill());
  watermarkTriggers = [];

  const watermarks = document.querySelectorAll("[data-watermark-text]");
  watermarks.forEach((el) => gsap.set(el, { clearProps: "transform" }));
}

/**
 * Kills all marquee tweens, triggers, and listeners.
 */
export function destroyMarquees() {
  destroyWatermarkHeadings();

  marquees.forEach(({ container, tween, scrollTrigger, onEnter, onLeave }) => {
    if (tween) tween.kill();
    if (scrollTrigger) scrollTrigger.kill();
    if (container) {
      container.removeEventListener("mouseenter", onEnter);
      container.removeEventListener("mouseleave", onLeave);
    }
  });
  marquees = [];
}
