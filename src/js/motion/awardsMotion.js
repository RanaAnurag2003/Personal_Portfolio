import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motionConfig } from "./config";

gsap.registerPlugin(ScrollTrigger);

let awardTriggers = [];
let mouseMoveCleanup = null;

/**
 * Initializes floating awards image parallax with rotation scrub,
 * desktop mouse-move depth tilt, and arrow slide-in/out link micro-interactions.
 */
export function initAwardsMotion(isReducedMotion = false) {
  destroyAwardsMotion();

  if (typeof document === "undefined") return;

  const floatItems = document.querySelectorAll("[data-award-float]");

  if (!isReducedMotion) {
    // 1. Scroll-driven floating parallax with rotational scrub
    floatItems.forEach((item, idx) => {
      const speed = parseFloat(item.getAttribute("data-float-speed")) || (0.2 + (idx % 3) * 0.15);
      const rotMax = parseFloat(item.getAttribute("data-float-rot")) || (idx % 2 === 0 ? 6 : -6);

      const tween = gsap.fromTo(
        item,
        {
          yPercent: speed * 35,
          rotate: -rotMax,
        },
        {
          yPercent: -speed * 35,
          rotate: rotMax,
          ease: "none",
          scrollTrigger: {
            trigger: item.closest("section") || item,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );

      if (tween.scrollTrigger) {
        awardTriggers.push(tween.scrollTrigger);
      }
    });

    // 2. Subtle Desktop Mouse-move Parallax on Floating Badges
    if (floatItems.length > 0 && window.innerWidth > 768) {
      const handleMouseMove = (e) => {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const dx = (e.clientX - cx) / cx;
        const dy = (e.clientY - cy) / cy;

        floatItems.forEach((item, idx) => {
          const depth = 12 + (idx % 4) * 8;
          gsap.to(item, {
            x: dx * depth,
            y: dy * depth,
            duration: 0.8,
            ease: "power1.out",
            overwrite: "auto",
          });
        });
      };

      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      mouseMoveCleanup = () => window.removeEventListener("mousemove", handleMouseMove);
    }
  }

  // 3. Award Links Kinetic Arrow Slide on Hover: Targets [data-award-link]
  const awardLinks = document.querySelectorAll("[data-award-link]");

  awardLinks.forEach((link) => {
    const arrow = link.querySelector("[data-award-arrow]") || link.querySelector("svg");
    if (!arrow) return;

    arrow.style.display = "inline-block";
    arrow.style.willChange = "transform";

    const onEnter = () => {
      if (isReducedMotion) return;
      gsap.timeline()
        .to(arrow, { x: 4, y: -4, duration: 0.2, ease: "power2.in" })
        .set(arrow, { x: -6, y: 6 })
        .to(arrow, { x: 0, y: 0, duration: 0.3, ease: motionConfig.ease.power3Out });
    };

    link.addEventListener("mouseenter", onEnter);
    link._awardEnter = onEnter;
  });
}

/**
 * Destroys award parallax triggers, mouse move listeners, and hover states.
 */
export function destroyAwardsMotion() {
  awardTriggers.forEach((trigger) => trigger.kill());
  awardTriggers = [];

  if (mouseMoveCleanup) {
    mouseMoveCleanup();
    mouseMoveCleanup = null;
  }

  const awardLinks = document.querySelectorAll("[data-award-link]");
  awardLinks.forEach((link) => {
    if (link._awardEnter) {
      link.removeEventListener("mouseenter", link._awardEnter);
      delete link._awardEnter;
    }
  });
}
