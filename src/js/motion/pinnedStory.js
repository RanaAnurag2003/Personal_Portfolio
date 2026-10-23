import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let storyTimeline = null;
let storyTrigger = null;

/**
 * Initializes the pinned horizontal card rail for the 5 Attitude & Principles rules.
 * When scrolling down the page, this section pins at the top of the viewport.
 * Continued vertical scrolling scrubs the cards rail horizontally from Rule 01 to Rule 05.
 * Only after all 5 rules have glided across does the section unpin and scroll continues downwards.
 */
export function initPinnedStory(isReducedMotion = false) {
  destroyPinnedStory();

  if (typeof document === "undefined") return;

  const section = document.querySelector("[data-pinned-story]");
  if (!section) return;

  const rail = section.querySelector("[data-cards-rail]");
  const cards = Array.from(section.querySelectorAll("[data-rule-card]"));
  const counterEl = section.querySelector("[data-story-counter-active]");
  const stepText = section.querySelector("[data-story-step-text]");
  const progressBar = section.querySelector("[data-story-progress-bar]");
  const marqueeText = section.querySelector("[data-story-marquee]");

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
    // Difference between total rail width and visible viewport width plus buffer
    const distance = railWidth - containerWidth + 140;
    return Math.max(0, distance);
  };

  // Vertical scroll distance required to complete the horizontal sweep.
  // 0.65x multiplier ensures fast, effortless card gliding with fewer wheel scrolls.
  const getEndDistance = () => {
    return Math.max(800, Math.round(getScrollDistance() * 0.7));
  };

  storyTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      pinSpacing: true,
      start: "top top",
      end: () => `+=${getEndDistance()}`,
      scrub: 0.25,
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
            stepText.textContent = `EXPLORING RULE 0${activeIndex + 1}`;
          }
        }
      },
    },
  });

  // 1. Horizontal Rail Scroll: moves from x: 0 to -getScrollDistance()
  storyTimeline.to(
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
    storyTimeline.to(
      progressBar,
      {
        scaleX: 1,
        ease: "none",
      },
      0
    );
  }

  // 3. Background watermark red parallax shift behind staggered cards
  if (marqueeText) {
    storyTimeline.to(
      marqueeText,
      {
        x: -480,
        ease: "none",
      },
      0
    );
  }

  storyTrigger = storyTimeline.scrollTrigger;

  // Refresh ScrollTrigger to ensure all subsequent sections downstream (Services, Experience, etc.)
  // receive accurate offsets with the new pin spacer.
  ScrollTrigger.refresh();
}

/**
 * Destroys pinned story timeline and clears inline styles.
 */
export function destroyPinnedStory() {
  if (storyTimeline) {
    storyTimeline.kill();
    storyTimeline = null;
  }
  if (storyTrigger) {
    storyTrigger.kill(true);
    storyTrigger = null;
  }
  const rail = document.querySelector("[data-cards-rail]");
  if (rail) {
    gsap.set(rail, { clearProps: "all" });
  }
  const progressBar = document.querySelector("[data-story-progress-bar]");
  if (progressBar) {
    gsap.set(progressBar, { clearProps: "all" });
  }
}
