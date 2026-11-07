# Award-Winning Motion Layer Architecture (Buzzworthy Studio Spec)

This document outlines the high-performance motion layer integrated into Probey. All animations are implemented as lightweight, modular Vanilla JavaScript modules in `/src/js/motion/`, powered by **GSAP 3**, **ScrollTrigger**, **Lenis**, and a custom pure-JS line/word splitter.

The motion layer is designed to run at a consistent 60fps, animate strictly `transform` and `opacity`, respect `prefers-reduced-motion`, adapt responsively via `gsap.matchMedia()`, and seamlessly sync with browser resize and route changes.

---

## 🎛️ Central Configuration (`/src/js/motion/config.js`)

All durations, easings, staggers, and Lenis physics are controlled through a single config object. You can fine-tune the feel of the entire website in one place:

```javascript
export const motionConfig = {
  lenis: {
    lerp: 0.08,             // Inertia interpolation (0.08 - 0.1)
    duration: 1.2,          // Target scroll smoothing duration
    smoothWheel: true,
    syncTouch: false,       // Preserves native responsive touch physics on mobile
  },
  ease: {
    buzzworthy: "power4.out",      // Signature fast-attack, smooth-decelerate curve
    cycler: "power4.out",
    counter: "power2.out",
    reveal: "power3.out",
  },
  duration: {
    headlineIn: 0.9,        // Headline slide up
    headlineHold: 2.0,      // Dwell time before sliding out
    lineReveal: 0.9,        // Text mask reveal
    counter: 2.0,           // Stats counting up
    cardReveal: 1.1,        // Project card clip-path inset
  },
  stagger: {
    lines: 0.08,            // Heading/paragraph line reveal stagger
    cards: 0.12,            // Work cards sequence stagger
  },
  breakpoints: {
    desktop: "(min-width: 769px)",
    mobile: "(max-width: 768px)",
  }
};
```

---

## 📋 Effects & Target Selectors

Each effect targets semantic data attributes added non-invasively to your HTML elements:

### 1. Smooth Scroll (`smoothScroll.js`)
- **Engine**: Lenis synced with GSAP ticker (`gsap.ticker.add(t => lenis.raf(t * 1000))`) and `ScrollTrigger.update`.
- **Target**: Entire window / document scroll container.
- **Anchor Links**: Intercepts `a[href^="#"]` and smoothly scrolls with dynamic offset: `lenis.scrollTo(target, { offset: -60, duration: 1.4 })`.
- **Freeze Hooks**: Exported `pauseLenis()` and `resumeLenis()` automatically pause smooth scrolling whenever the full-screen navigation menu (`BuzzworthyTVFrame.jsx`) or the collaboration inquiry modal (`ContactSection.jsx`) is open.

---

### 2. Page Load / Hero Motion (`heroMotion.js`)
- **Intro Sequence**: Fades in `#hero`, TV container, navigation badges, and the 3D avatar spotlight.
- **Hero Headline Cycler**: 
  - **Selector**: `[data-hero-cycler]`
  - **Behavior**: Cycles through phrases in an infinite loop. Each line slides up from an `overflow: hidden` mask (`yPercent: 110 → 0`, `power4.out`, 0.9s), holds for ~2.0s, and exits upward (`yPercent: 0 → -110`).
- **Drifting Scroll Parallax**:
  - **Selector**: `[data-parallax-drift]` (with optional `data-speed="0.25"`)
  - **Behavior**: Top and bottom geometric / hexagonal patterns drift at decoupled scroll speeds via continuous scrub.

---

### 3. Masked Text Reveals (`textReveal.js` & `textSplitter.js`)
- **Line Splitter**: A lightweight, pure-JS word and line grouping engine wraps lines inside an overflow-hidden wrapper:
  ```html
  <span class="line-mask"><span class="line-inner">Your Headline</span></span>
  ```
- **Major Headings & Paragraphs**:
  - **Selectors**: `[data-reveal="heading"]`, `[data-reveal="paragraph"]`
  - **Animation**: `yPercent: 100 → 0`, `stagger: 0.08s`, `ease: power3.out`.
  - **Trigger**: `start: "top 85%"`, `once: true`.
- **Badges, Buttons & Labels**:
  - **Selector**: `[data-reveal="button"]`, `[data-reveal="badge"]`
  - **Animation**: `opacity: 0 → 1`, `y: 30 → 0`, `duration: 0.7s`.

---

### 4. Image & Card Reveals (`cardReveals.js`)
- **Clip-Path Inset Reveal**:
  - **Selector**: `[data-card-reveal]`
  - **Container**: `[data-image-container]`
  - **Inner Image**: `[data-image-parallax]`
  - **Animation**: Inset clip-path expands (`inset(100% 0 0 0) → inset(0% 0 0 0)`), while inner image scales from `1.3 → 1.0` simultaneously.
- **Continuous Inner-Image Parallax**:
  - Inner image scrubs continuous vertical parallax (`yPercent: -10 → 10`, `scrub: 1`).
- **Hover & Custom Cursor**:
  - Inner image scales smoothly to `1.06` on hover.
  - Activates the `VIEW` state on the custom spring cursor (`BuzzworthyCursor`).

---

### 5. Pinned / Sticky Story Section (`pinnedStory.js`)
- **Selector**: `[data-pinned-story]`
- **Rule Cards**: `[data-rule-card]`
- **Counter**: `[data-story-counter]`
- **Watermark Marquee**: `[data-story-marquee]`
- **Behavior**:
  - Desktop: Section is pinned with ScrollTrigger (`pin: true, scrub: 1, end: "+=300%"`).
  - Each of the 5 rules smoothly fades and slides in (`y: 40 → 0`) while the previous one fades and moves up (`y: 0 → -40`).
  - Active counter advances sequentially from `01` to `05`.
  - The massive background "ATTITUDE" typography scrolls horizontally, accelerating dynamically based on your scroll velocity via `ScrollTrigger.getVelocity()`.
  - Mobile (<768px): Automatically unpins and falls back to a clean touch-friendly horizontal swipe rail.

---

### 6. Infinite Logo Marquee (`marqueeMotion.js`)
- **Selectors**: `[data-marquee]`, track: `[data-marquee-track]`
- **Behavior**:
  - Continuous seamless horizontal translation (`xPercent: -50`, `repeat: -1`, `ease: "none"`).
  - Pauses automatically on pointer hover (`mouseenter` / `mouseleave`).
  - Direction flips automatically with scroll velocity (`timeScale: 1` on downscroll, `timeScale: -1` on upscroll).

---

### 7. Stats Numeric Counters (`statsCounter.js`)
- **Selector**: `[data-count]` (e.g., `data-count="99.9%"`, `data-count="50+"`, `data-count="150k"`)
- **Behavior**:
  - Automatically parses numerical values, decimal precision, prefixes, and suffixes (`+`, `%`, `k`, `Y+`).
  - Animates from `0` to the target value with `power2.out` over `2.0s`.
  - Trigger: `start: "top 80%"`, `once: true`.

---

### 8. Floating Awards & Parallax (`awardsMotion.js`)
- **Floating Badge**: `[data-award-float]`
  - Vertical parallax scrub combined with slight rotation (`-4deg → +6deg`).
  - Desktop mouse-move tilt tracking relative to viewport.
- **Award Links**: `[data-award-link]`
  - Diagonal arrow icon kinetic slide out and slide in on hover.

---

### 9. Testimonials Slider (`testimonialsMotion.js`)
- **Selector**: `[data-testimonials-slider]`
- **Slides**: `[data-testimonial-slide]`
- **Quotes & Authors**: `[data-testimonial-quote]`, `[data-testimonial-author]`
- **Behavior**:
  - Auto-advances every 6 seconds, pausing on hover.
  - Supports drag / swipe gestures and manual next/prev button clicks.
  - Outgoing quote slides up with a mask (`yPercent: 0 → -100`, `opacity: 0`).
  - Incoming quote slides in (`yPercent: 100 → 0`, `opacity: 1`).
  - Client avatar image cross-fades smoothly.

---

### 10. Reveal Footer & Dual-Line Text Roll (`revealFooter.js`)
- **Footer Parallax Depth**:
  - **Selector**: `[data-reveal-footer]`
  - **Behavior**: Desktop footer is revealed with a parallax uncover effect (`yPercent: -35 → 0`) as the main viewport reaches the bottom of the page.
- **Kinetic Text Roll on Hover**:
  - **Selector**: `[data-text-roll]`
  - **Behavior**: Splits text into stacked primary and secondary clones inside an overflow-hidden wrapper. On hover, the primary slides up to `-50%` and the secondary enters from below with `buzzworthy` easing.

---

## ♿ Accessibility & Performance Safeguards

1. **`prefers-reduced-motion`**:
   - Detected via `window.matchMedia("(prefers-reduced-motion: reduce)")`.
   - When active, heavy pinned timelines, velocity-driven marquees, continuous scrub parallax, and 3D tilts are disabled, falling back to instant/subtle opacity transitions.
2. **`gsap.matchMedia()` Responsive Scaling**:
   - Heavy pinned story interactions only activate on desktop (`(min-width: 769px)`).
   - Mobile devices retain smooth native touch scrolling without scroll hijacking or pin traps.
3. **Hardware Acceleration**:
   - Only GPU-composited properties (`transform: translate3d(...)`, `opacity`, `clip-path`) are animated.
   - Zero layout reflow or thrashing properties (`top`, `margin`, `width`, `height`).
4. **Lifecycle & Cleanup**:
   - All ScrollTriggers, ticker loops, and event listeners are automatically destroyed and re-initialized cleanly on React route changes and window resizes via `destroyMotion()` and `initMotion()`.
   - `ScrollTrigger.refresh()` is called after Google Fonts and card images finish loading to ensure pixel-perfect trigger calculations.

---

## 📝 Implementation Notes & Club GreenSock SplitText
- **GSAP SplitText Plugin**: SplitText is a proprietary Club GreenSock plugin requiring a paid membership. In accordance with your request, we built a zero-dependency custom splitter (`src/js/motion/textSplitter.js`) that computes visual line wraps from computed DOM geometry and masks lines natively. This delivers identical visual fidelity without external license fees or bundle overhead.
