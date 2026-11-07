import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let testimonialsTimeline = null;
let testimonialsTrigger = null;
let letterTimeline = null;
let stopScrollTimer = null;
let tickerFn = null;

/**
 * Initializes the pinned horizontal card rail for the Testimonials section.
 * Features exact Buzzworthy Studio choreography identical to #attitude:
 * 1. Section locks into top-of-viewport ('top top').
 * 2. PHASE 1: Background headline 'WE KEEP OUR PROMISE.' reveals letter-by-letter
 *    surging from end of viewport (48vh) to center (0vh), ending cleanly at time 0.77s.
 * 3. PHASE 2: At 0.77s, the cards rail glides across horizontally from offscreen right,
 *    while the giant headline wipes from white to radiant red.
 * 4. Cards smoothly and continuously compress down to ~0.91 during active scroll,
 *    and seamlessly expand back to full size (1.0) when scrolling stops.
 * 5. Interactive live counter (01/06..06/06), step narrative, and bottom progress bar.
 * 6. After all 6 client endorsements pass through, section unpins and scroll continues downward.
 */
export function initTestimonialsSlider(isReducedMotion = false, isMobile = false) {
  destroyTestimonialsSlider();

  if (typeof document === "undefined") return;

  const section = document.querySelector("[data-pinned-testimonials]");
  if (!section) return;

  const stage = section.querySelector("[data-testimonials-stage]");
  const baseChars = Array.from(section.querySelectorAll("[data-testimonials-base] [data-testimonials-char]"));
  const fillChars = Array.from(section.querySelectorAll("[data-testimonials-fill] [data-testimonials-char-fill]"));
  const rail = section.querySelector("[data-testimonials-rail]");
  const cards = Array.from(section.querySelectorAll("[data-testimonial-card]"));
  const counterEl = section.querySelector("[data-testimonials-counter]");
  const stepText = section.querySelector("[data-testimonials-step-text]");
  const progressBar = section.querySelector("[data-testimonials-progress-bar]");
  const testimonialsFill = section.querySelector("[data-testimonials-fill]");

  // On reduced motion or mobile screens (<= 768px):
  if (isReducedMotion || isMobile || window.innerWidth <= 768) {
    if (rail) gsap.set(rail, { clearProps: "all" });
    cards.forEach((card) => gsap.set(card, { clearProps: "all" }));
    if (progressBar) gsap.set(progressBar, { scaleX: 1 });
    if (testimonialsFill) gsap.set(testimonialsFill, { clipPath: "inset(0 0% 0 0)" });

    if (isReducedMotion) {
      if (stage) gsap.set(stage, { clearProps: "all" });
      gsap.set([...baseChars, ...fillChars], { yPercent: 0, opacity: 1, clearProps: "all" });
    } else {
      // Mobile text stagger entrance from end of viewport (45vh) to center (0vh)
      if (stage) gsap.set(stage, { y: "45vh" });
      gsap.set([...baseChars, ...fillChars], { yPercent: 120, opacity: 0 });
      letterTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage || section,
          start: "top 95%",
          end: "center 50%",
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      });
      if (stage) {
        letterTimeline.fromTo(
          stage,
          { y: "45vh" },
          { y: "0vh", duration: 0.55, ease: "power3.out" },
          0
        );
      }
      letterTimeline.fromTo(
        baseChars,
        { yPercent: 120, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.42, stagger: 0.025, ease: "power3.out" },
        0
      );
      if (fillChars.length) {
        letterTimeline.fromTo(
          fillChars,
          { yPercent: 120, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.42, stagger: 0.025, ease: "power3.out" },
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

  // Calculate start position (offscreen right) and end position (all cards glided across)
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

  // Snappy scroll distance so choreography is fast, crisp, and high-energy
  const getEndDistance = () => {
    return Math.max(1400, Math.round(getTotalTravelDistance() * 0.70) + 380);
  };

  // Set initial states:
  if (stage) gsap.set(stage, { y: "48vh" });
  gsap.set([...baseChars, ...fillChars], { yPercent: 120, opacity: 0 });
  gsap.set(rail, { x: getStartX() });
  if (testimonialsFill) {
    gsap.set(testimonialsFill, { clipPath: "inset(0 100% 0 0)" });
  }
  if (progressBar) {
    gsap.set(progressBar, { transformOrigin: "left center", scaleX: 0 });
  }

  // ── Butter-Smooth Lerp Ticker for Card Scaling ──
  let currentCardScale = 1.0;
  let targetCardScale = 1.0;
  let isScrollingCards = false;

  tickerFn = () => {
    const diff = targetCardScale - currentCardScale;
    if (Math.abs(diff) > 0.0006) {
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
        const totalCards = cards.length || 6;

        // Dynamic Buzzworthy Card Scaling on Scroll:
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

        // Phase 1: Letters arriving from end of viewport to center
        if (self.progress < 0.25) {
          if (counterEl) counterEl.textContent = `01 / 0${totalCards}`;
          if (stepText) stepText.textContent = `WE KEEP OUR PROMISE`;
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
            stepText.textContent = `CLIENT ENDORSEMENT 0${activeIndex + 1}`;
          }
        }
      },
    },
  });

  // 1. PHASE 1: Headline travels from END of the viewport (48vh) to the CENTER (0vh)
  if (stage) {
    testimonialsTimeline.fromTo(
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

  // 2. PHASE 1: Letter-by-letter reveal (completes at 0.77s)
  testimonialsTimeline.fromTo(
    baseChars,
    { yPercent: 120, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration: 0.45,
      stagger: 0.025,
      ease: "power3.out",
    },
    0
  );

  if (fillChars.length) {
    testimonialsTimeline.fromTo(
      fillChars,
      { yPercent: 120, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.025,
        ease: "power3.out",
      },
      0
    );
  }

  // 3. PHASE 2: Horizontal Cards Rail glides across (starts IMMEDIATELY at 0.77s)
  testimonialsTimeline.fromTo(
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
  if (testimonialsFill) {
    testimonialsTimeline.fromTo(
      testimonialsFill,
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
    testimonialsTimeline.fromTo(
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

  testimonialsTrigger = testimonialsTimeline.scrollTrigger;

  ScrollTrigger.refresh();
}

/**
 * Destroys testimonials slider timeline and clears inline styles.
 */
export function destroyTestimonialsSlider() {
  if (letterTimeline) {
    if (letterTimeline.scrollTrigger) {
      letterTimeline.scrollTrigger.kill();
    }
    letterTimeline.kill();
    letterTimeline = null;
  }
  if (testimonialsTimeline) {
    testimonialsTimeline.kill();
    testimonialsTimeline = null;
  }
  if (testimonialsTrigger) {
    testimonialsTrigger.kill(true);
    testimonialsTrigger = null;
  }
  if (tickerFn) {
    gsap.ticker.remove(tickerFn);
    tickerFn = null;
  }
  if (stopScrollTimer) {
    clearTimeout(stopScrollTimer);
    stopScrollTimer = null;
  }
  const stage = document.querySelector("[data-testimonials-stage]");
  if (stage) {
    gsap.set(stage, { clearProps: "all" });
  }
  const chars = document.querySelectorAll("[data-testimonials-char], [data-testimonials-char-fill]");
  if (chars.length) {
    gsap.set(chars, { clearProps: "all" });
  }
  const rail = document.querySelector("[data-testimonials-rail]");
  if (rail) {
    gsap.set(rail, { clearProps: "all" });
  }
  const progressBar = document.querySelector("[data-testimonials-progress-bar]");
  if (progressBar) {
    gsap.set(progressBar, { clearProps: "all" });
  }
  const fill = document.querySelector("[data-testimonials-fill]");
  if (fill) {
    gsap.set(fill, { clearProps: "all" });
  }
  const cards = document.querySelectorAll("[data-testimonial-card]");
  if (cards.length) {
    gsap.set(cards, { clearProps: "all" });
  }
}
