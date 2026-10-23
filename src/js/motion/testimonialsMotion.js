import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let testimonialsTimeline = null;
let testimonialsTrigger = null;

/**
 * Initializes the pinned horizontal card rail for the Testimonials section.
 * When scrolling down the page, this section pins at the top of the viewport.
 * Continued vertical scrolling scrubs the client testimonial cards horizontally from Story 01 to Story 05.
 * Only after all 5 testimonials have glided across does the section unpin and scroll continues downwards to Contact.
 */
export function initTestimonialsSlider(isReducedMotion = false) {
  destroyTestimonialsSlider();

  if (typeof document === "undefined") return;

  const section = document.querySelector("[data-pinned-testimonials]");
  if (!section) return;

  const rail = section.querySelector("[data-testimonials-rail]");
  const cards = Array.from(section.querySelectorAll("[data-testimonial-slide]"));
  const counterEl = section.querySelector("[data-testimonials-counter]");
  const stepText = section.querySelector("[data-testimonials-step-text]");
  const progressBar = section.querySelector("[data-testimonials-progress-bar]");
  const marqueeText = section.querySelector("[data-testimonials-marquee]");

  // On reduced motion or mobile screens (<= 768px), allow natural touch scrolling
  if (isReducedMotion || window.innerWidth <= 768) {
    if (rail) gsap.set(rail, { clearProps: "all" });
    cards.forEach((card) => gsap.set(card, { clearProps: "all" }));
    if (progressBar) gsap.set(progressBar, { scaleX: 1 });
    return;
  }

  if (!rail || cards.length === 0) return;

  // Ensure all cards are visible and have clean starting transforms
  cards.forEach((card) => {
    gsap.set(card, { opacity: 1, y: 0, scale: 1 });
  });

  // Calculate the horizontal travel distance needed so that all cards pass through
  // and the final card rests comfortably in view with right padding
  const getScrollDistance = () => {
    if (!rail || !section) return 0;
    const railWidth = rail.scrollWidth;
    const containerWidth = rail.parentElement ? rail.parentElement.clientWidth : section.clientWidth;
    const distance = railWidth - containerWidth + 80;
    return Math.max(0, distance);
  };

  // Vertical scroll distance required to complete the horizontal sweep.
  // 0.65x multiplier ensures fast, effortless card gliding with fewer wheel scrolls.
  const getEndDistance = () => {
    return Math.max(750, Math.round(getScrollDistance() * 0.65));
  };

  testimonialsTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      pinSpacing: true,
      start: "top top",
      end: () => `+=${getEndDistance()}`,
      scrub: 0.35,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const totalCards = cards.length || 5;
        const activeIndex = Math.min(
          totalCards - 1,
          Math.floor(self.progress * totalCards)
        );

        if (counterEl) {
          counterEl.textContent = `0${activeIndex + 1} / 0${totalCards}`;
        }

        if (stepText) {
          if (self.progress > 0.94) {
            stepText.textContent = "CONTINUE SCROLLING DOWN";
          } else {
            stepText.textContent = `CLIENT STORY 0${activeIndex + 1}`;
          }
        }
      },
    },
  });

  // 1. Horizontal Rail Scroll: moves from x: 0 to -getScrollDistance()
  testimonialsTimeline.to(
    rail,
    {
      x: () => -getScrollDistance(),
      ease: "none",
    },
    0
  );

  // 2. Interactive Progress Bar: scales horizontally from 0 to 1
  if (progressBar) {
    gsap.set(progressBar, { transformOrigin: "left center", scaleX: 0 });
    testimonialsTimeline.to(
      progressBar,
      {
        scaleX: 1,
        ease: "none",
      },
      0
    );
  }

  // 3. Subtle background watermark parallax shift
  if (marqueeText) {
    testimonialsTimeline.to(
      marqueeText,
      {
        x: -260,
        ease: "none",
      },
      0
    );
  }

  testimonialsTrigger = testimonialsTimeline.scrollTrigger;

  ScrollTrigger.refresh();
}

/**
 * Destroys testimonials timeline and clears inline styles.
 */
export function destroyTestimonialsSlider() {
  if (testimonialsTimeline) {
    testimonialsTimeline.kill();
    testimonialsTimeline = null;
  }
  if (testimonialsTrigger) {
    testimonialsTrigger.kill(true);
    testimonialsTrigger = null;
  }
  const rail = document.querySelector("[data-testimonials-rail]");
  if (rail) {
    gsap.set(rail, { clearProps: "all" });
  }
  const progressBar = document.querySelector("[data-testimonials-progress-bar]");
  if (progressBar) {
    gsap.set(progressBar, { clearProps: "all" });
  }
}
