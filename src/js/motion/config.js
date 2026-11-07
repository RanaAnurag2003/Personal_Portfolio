/**
 * Central Motion Configuration for Award-Winning Agency Physics (Buzzworthy Studio style)
 * Edit values here to tweak the overall feel, timing, and physics across the site.
 */

export const motionConfig = {
  // Easing presets
  ease: {
    power4Out: "power4.out",
    power3Out: "power3.out",
    power2Out: "power2.out",
    expoOut: "expo.out",
    circOut: "circ.out",
    buzzworthy: "cubic-bezier(0.19, 1, 0.22, 1)",
    linear: "none",
  },

  // Animation durations (seconds) - Fast, crisp, high-momentum agency feel
  duration: {
    fast: 0.22,
    medium: 0.42,
    textReveal: 0.48,
    cardReveal: 0.55,
    counter: 1.2,
    headlineCycle: 0.8,
    headlineHold: 2.0,
    pinnedStoryScrub: 0.4,
    footerReveal: 0.5,
  },

  // Stagger intervals (seconds)
  stagger: {
    lines: 0.035,
    words: 0.02,
    cards: 0.06,
    awards: 0.035,
    badges: 0.03,
  },

  // Lenis smooth scroll configuration - Fast, snappy, high-momentum scrolling
  lenis: {
    duration: 0.6,
    lerp: 0.16,
    smoothWheel: true,
    wheelMultiplier: 1.35,
    touchMultiplier: 1.8,
    infinite: false,
  },

  // Viewport trigger offsets - Content begins revealing immediately upon entering viewport
  trigger: {
    textReveal: "top 96%",
    cardReveal: "top 95%",
    counter: "top 92%",
    footerReveal: "bottom bottom",
  },

  // Responsive Breakpoints
  media: {
    desktop: "(min-width: 769px)",
    mobile: "(max-width: 768px)",
    reducedMotion: "(prefers-reduced-motion: reduce)",
  },
};
