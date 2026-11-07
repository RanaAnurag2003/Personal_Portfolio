import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let storyTimeline = null;
let storyTrigger = null;
let attitudeLetterTimeline = null;
let stopScrollTimer = null;
let tickerFn = null;

/**
 * Initializes the pinned horizontal card rail for the 5 Attitude & Principles rules.
 * Features exact Buzzworthy Studio choreography:
 * 1. Section locks into top-of-viewport ('top top').
 * 2. PHASE 1: Background text 'ATTITUDE.' reveals letter-by-letter on the screen,
 *    scrubbed 1:1 with user scrolling, in 100% full viewport view.
 * 3. PHASE 2: After 'ATTITUDE.' forms, cards rail glides in from offscreen right,
 *    and stationary 'ATTITUDE.' wipes from white to radiant red.
 * 4. Cards smoothly and continuously compress down to small during active scroll,
 *    and seamlessly expand back to full current size when scrolling stops.
 * 5. After all 5 rules glide through, section unpins and scroll continues downward.
 */
export function initPinnedStory(isReducedMotion = false, isMobile = false) {
  destroyPinnedStory();

  if (typeof document === "undefined") return;

  const section = document.querySelector("[data-pinned-story]");
  if (!section) return;

  const stage = section.querySelector("[data-attitude-stage]");
  const baseChars = Array.from(section.querySelectorAll("[data-attitude-base] [data-attitude-char]"));
  const fillChars = Array.from(section.querySelectorAll("[data-attitude-fill] [data-attitude-char-fill]"));
  const rail = section.querySelector("[data-cards-rail]");
  const cards = Array.from(section.querySelectorAll("[data-rule-card]"));
  const counterEl = section.querySelector("[data-story-counter-active]");
  const stepText = section.querySelector("[data-story-step-text]");
  const progressBar = section.querySelector("[data-story-progress-bar]");
  const attitudeFill = section.querySelector("[data-attitude-fill]");

  // On reduced motion or mobile screens (<= 768px):
  if (isReducedMotion || isMobile || window.innerWidth <= 768) {
    if (rail) gsap.set(rail, { clearProps: "all" });
    cards.forEach((card) => gsap.set(card, { clearProps: "all" }));
    if (progressBar) gsap.set(progressBar, { scaleX: 1 });
    if (attitudeFill) gsap.set(attitudeFill, { clipPath: "inset(0 0% 0 0)" });

    if (isReducedMotion) {
      if (stage) gsap.set(stage, { clearProps: "all" });
      gsap.set([...baseChars, ...fillChars], { yPercent: 0, opacity: 1, clearProps: "all" });
    } else {
      // On mobile, text surges from end of viewport (45vh) to center (0vh) with fast stagger
      if (stage) gsap.set(stage, { y: "45vh" });
      gsap.set([...baseChars, ...fillChars], { yPercent: 120, opacity: 0 });
      attitudeLetterTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage || section,
          start: "top 95%",
          end: "center 50%",
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });
      if (stage) {
        attitudeLetterTimeline.fromTo(
          stage,
          { y: "45vh" },
          { y: "0vh", duration: 0.55, ease: "power3.out" },
          0
        );
      }
      attitudeLetterTimeline.fromTo(
        baseChars,
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.42, stagger: 0.035, ease: "power3.out" },
        0
      );
      if (fillChars.length) {
        attitudeLetterTimeline.fromTo(
          fillChars,
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.42, stagger: 0.035, ease: "power3.out" },
          0
        );
      }
    }
    return;
  }

  if (!rail || cards.length === 0) return;

  // Ensure all cards are visible with centered transform origin and full current size
  cards.forEach((card) => {
    gsap.set(card, { opacity: 1, y: 0, scale: 1, transformOrigin: "center center" });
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

  // Snappy scroll distance so letter reveal is fast, crisp, and high-energy
  const getEndDistance = () => {
    return Math.max(1400, Math.round(getTotalTravelDistance() * 0.70) + 380);
  };

  // Set initial state:
  // Text starts at the end/bottom of the viewport (y: 48vh) and letters below their masks
  if (stage) gsap.set(stage, { y: "48vh" });
  gsap.set([...baseChars, ...fillChars], { yPercent: 120, opacity: 0 });
  gsap.set(rail, { x: getStartX() });
  if (attitudeFill) {
    gsap.set(attitudeFill, { clipPath: "inset(0 100% 0 0)" });
  }
  if (progressBar) {
    gsap.set(progressBar, { transformOrigin: "left center", scaleX: 0 });
  }

  // ── Butter-Smooth Lerp Ticker for Card Scaling ──
  // Instead of re-creating tweens on every wheel tick, we smoothly interpolate
  // the scale on the GPU compositor frame-by-frame with zero jitter between notches.
  let currentCardScale = 1.0;
  let targetCardScale = 1.0;
  let isScrollingCards = false;

  tickerFn = () => {
    const diff = targetCardScale - currentCardScale;
    if (Math.abs(diff) > 0.0006) {
      // Smooth organic lerp: faster response when shrinking, gentle ease-out when expanding
      const speed = isScrollingCards ? 0.085 : 0.055;
      currentCardScale += diff * speed;
      gsap.set(cards, { scale: currentCardScale, force3D: true });
    } else if (currentCardScale !== targetCardScale) {
      currentCardScale = targetCardScale;
      gsap.set(cards, { scale: currentCardScale, force3D: true });
    }
  };
  gsap.ticker.add(tickerFn);

  // Create unified pinned timeline:
  storyTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      pinSpacing: true,
      start: "top top",
      end: () => `+=${getEndDistance()}`,
      scrub: 0.35, // Snappy, immediate response to user scrolling
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const totalCards = cards.length || 5;

        // Dynamic Buzzworthy Card Scaling on Scroll:
        // While the horizontal rail is moving (progress >= 0.25):
        // Active scrolling compresses cards down to small (~0.90 - 0.88).
        // 180ms idle window bridges discrete mouse wheel notches smoothly with zero flutter.
        // When user stops scrolling, cards smoothly ease back up to 1.0 (current full size).
        if (self.progress >= 0.24 && self.progress <= 0.99) {
          const velocity = Math.abs(self.getVelocity ? self.getVelocity() : 0);
          const velocityFactor = Math.min(velocity / 1200, 1);
          targetCardScale = 0.91 - velocityFactor * 0.03;
          isScrollingCards = true;

          if (stopScrollTimer) clearTimeout(stopScrollTimer);
          stopScrollTimer = setTimeout(() => {
            targetCardScale = 1.0;
            isScrollingCards = false;
          }, 180);
        } else {
          targetCardScale = 1.0;
          isScrollingCards = false;
        }

        // Phase 1: Letters arriving from end of viewport to center (Image 1 -> Image 2)
        if (self.progress < 0.25) {
          if (counterEl) counterEl.textContent = `01 / 05`;
          if (stepText) stepText.textContent = `ATTITUDE & PRINCIPLES`;
          return;
        }

        // Phase 2: Cards gliding through immediately after text centers
        const cardProgress = (self.progress - 0.25) / 0.75;
        const activeIndex = Math.min(
          totalCards - 1,
          Math.max(0, Math.floor(cardProgress * totalCards))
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

  // 1. PHASE 1: Text travels from END of the viewport (48vh) to the CENTER of the viewport (0vh)
  if (stage) {
    storyTimeline.fromTo(
      stage,
      { y: "48vh" },
      {
        y: "0vh",
        duration: 0.75,
        ease: "power3.out",
      },
      0
    );
  }

  // 2. PHASE 1: Letter-by-letter reveal (finishes completely at time 0.77s when text reaches Image 2)
  storyTimeline.fromTo(
    baseChars,
    { yPercent: 120, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration: 0.45,
      stagger: 0.04,
      ease: "power3.out",
    },
    0
  );

  if (fillChars.length) {
    storyTimeline.fromTo(
      fillChars,
      { yPercent: 120, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.04,
        ease: "power3.out",
      },
      0
    );
  }

  // 3. PHASE 2: Horizontal Cards Rail glides across (starts IMMEDIATELY at 0.77s when letters reach Image 2)
  storyTimeline.fromTo(
    rail,
    {
      x: () => getStartX(),
    },
    {
      x: () => -getEndOffset(),
      duration: 2.30,
      ease: "none",
    },
    0.77
  );

  // 4. PHASE 2: Red text fill wipe sweeps across the letters as cards glide
  if (attitudeFill) {
    storyTimeline.fromTo(
      attitudeFill,
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 2.30,
        ease: "none",
      },
      0.77
    );
  }

  // 5. PHASE 2: Bottom Progress Bar scales during the cards phase
  if (progressBar) {
    storyTimeline.fromTo(
      progressBar,
      {
        scaleX: 0,
      },
      {
        scaleX: 1,
        duration: 2.30,
        ease: "none",
      },
      0.77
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
  if (attitudeLetterTimeline) {
    if (attitudeLetterTimeline.scrollTrigger) {
      attitudeLetterTimeline.scrollTrigger.kill();
    }
    attitudeLetterTimeline.kill();
    attitudeLetterTimeline = null;
  }
  if (storyTimeline) {
    storyTimeline.kill();
    storyTimeline = null;
  }
  if (storyTrigger) {
    storyTrigger.kill(true);
    storyTrigger = null;
  }
  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }
  const stage = document.querySelector("[data-attitude-stage]");
  if (stage) {
    gsap.set(stage, { clearProps: "all" });
  }
  const chars = document.querySelectorAll("[data-attitude-char], [data-attitude-char-fill]");
  if (chars.length) {
    gsap.set(chars, { clearProps: "all" });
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
  if (stopScrollTimer) {
    clearTimeout(stopScrollTimer);
    stopScrollTimer = null;
  }
  const cards = document.querySelectorAll("[data-rule-card]");
  if (cards.length) {
    gsap.set(cards, { clearProps: "all" });
  }
}
