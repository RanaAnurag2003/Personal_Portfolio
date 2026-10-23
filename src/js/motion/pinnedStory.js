import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let storyTimeline = null;
let storyTrigger = null;

/**
 * Initializes the pinned horizontal card rail for the 5 Attitude & Principles rules.
 * Features exact Buzzworthy Studio choreography:
 * 1. Background text 'attitude' stays completely stationary with scrubbed white-to-red color wipe.
 * 2. On section arrival, cards are offscreen to the right and only the stationary text is in view.
 * 3. Scrolling smoothly wipes 'attitude' into vibrant red while cards glide in from the right edge one by one.
 * 4. After all 5 rules glide through, section unpins and scroll continues downward.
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
  const attitudeFill = section.querySelector("[data-attitude-fill]");

  // On reduced motion or mobile screens (<= 768px), allow natural touch scrolling
  if (isReducedMotion || window.innerWidth <= 768) {
    if (rail) gsap.set(rail, { clearProps: "all" });
    cards.forEach((card) => gsap.set(card, { clearProps: "all" }));
    if (progressBar) gsap.set(progressBar, { scaleX: 1 });
    if (attitudeFill) gsap.set(attitudeFill, { clipPath: "inset(0 0% 0 0)" });
    return;
  }

  if (!rail || cards.length === 0) return;

  // Ensure all cards are visible with clean starting transforms
  cards.forEach((card) => {
    gsap.set(card, { opacity: 1, y: 0, scale: 1 });
  });

  // Calculate start position (offscreen to the right) and end position (all cards glided across)
  const getStartX = () => {
    const containerWidth = rail.parentElement ? rail.parentElement.clientWidth : section.clientWidth;
    return containerWidth + 60;
  };

  const getEndOffset = () => {
    if (!rail || !section) return 0;
    const railWidth = rail.scrollWidth;
    const containerWidth = rail.parentElement ? rail.parentElement.clientWidth : section.clientWidth;
    return Math.max(0, railWidth - containerWidth + 140);
  };

  const getTotalTravelDistance = () => {
    return getStartX() + getEndOffset();
  };

  // Scroll distance multiplier for a smooth, natural wheel pace
  const getEndDistance = () => {
    return Math.max(1200, Math.round(getTotalTravelDistance() * 0.72));
  };

  // Set initial state: cards offscreen to the right, red text fill at 0%
  gsap.set(rail, { x: getStartX() });
  if (attitudeFill) {
    gsap.set(attitudeFill, { clipPath: "inset(0 100% 0 0)" });
  }
  if (progressBar) {
    gsap.set(progressBar, { transformOrigin: "left center", scaleX: 0 });
  }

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
        // Shift active index as cards traverse the viewport
        const activeIndex = Math.min(
          totalCards - 1,
          Math.max(0, Math.floor(self.progress * totalCards))
        );

        if (counterEl) {
          counterEl.textContent = `0${activeIndex + 1} / 0${totalCards}`;
        }

        if (stepText) {
          if (self.progress > 0.92) {
            stepText.textContent = "CONTINUE SCROLLING DOWN";
          } else {
            stepText.textContent = `EXPLORING RULE 0${activeIndex + 1}`;
          }
        }
      },
    },
  });

  // 1. Text color scrub: stationary 'attitude' wipes from white to radiant red
  if (attitudeFill) {
    storyTimeline.fromTo(
      attitudeFill,
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        ease: "none",
      },
      0
    );
  }

  // 2. Horizontal Cards Rail: starts offscreen right and sweeps all 5 cards across
  storyTimeline.fromTo(
    rail,
    {
      x: () => getStartX(),
    },
    {
      x: () => -getEndOffset(),
      ease: "none",
    },
    0
  );

  // 3. Bottom Progress Bar: scales horizontally from 0 to 1
  if (progressBar) {
    storyTimeline.fromTo(
      progressBar,
      {
        scaleX: 0,
      },
      {
        scaleX: 1,
        ease: "none",
      },
      0
    );
  }

  storyTrigger = storyTimeline.scrollTrigger;

  // Refresh ScrollTrigger to recalculate pin spacer offsets downstream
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
  const attitudeFill = document.querySelector("[data-attitude-fill]");
  if (attitudeFill) {
    gsap.set(attitudeFill, { clearProps: "all" });
  }
}
