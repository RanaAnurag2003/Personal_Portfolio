import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let cardTriggers = [];

/**
 * Initializes card scroll animation where cards move from below to their current position:
 * 1. As the user scrolls into the section, the first card (left) moves from bottom UP to its current position.
 * 2. When the left card reaches full position, the right card moves from bottom UP to its current position.
 * 3. And so on for each subsequent card pair (Row 2, etc.) as the user continues scrolling.
 * Reversing scroll moves each card smoothly back down in reverse order.
 */
export function initCardReveals(isReducedMotion = false) {
  destroyCardReveals();

  if (typeof document === "undefined") return;

  const cards = Array.from(document.querySelectorAll("[data-card-reveal]"));
  if (!cards.length) return;

  if (isReducedMotion) {
    cards.forEach((card) => {
      gsap.set(card, { clearProps: "transform,opacity" });
      const img = card.querySelector("[data-image-parallax]");
      if (img) gsap.set(img, { clearProps: "transform" });
    });
    return;
  }

  const isDesktop = window.innerWidth >= 768;

  // Set all cards initial resting state down below and attach sequential bottom-up scrub reveals
  cards.forEach((card, idx) => {
    const startY = isDesktop ? 200 : 120;
    gsap.set(card, { y: startY, opacity: 0.15 });

    // Each card slides up smoothly from bottom into full resting position as it enters the viewport
    const cardTween = gsap.fromTo(
      card,
      {
        y: startY,
        opacity: 0.15,
      },
      {
        y: 0,
        opacity: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 95%",
          end: "top 45%",
          scrub: 1,
        },
      }
    );

    if (cardTween.scrollTrigger) {
      cardTriggers.push(cardTween.scrollTrigger);
    }
  });

  // ── 3. INNER IMAGE WINDOW PARALLAX ──
  cards.forEach((card) => {
    const img = card.querySelector("[data-image-parallax]");
    if (img) {
      const imgTween = gsap.fromTo(
        img,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        }
      );

      if (imgTween.scrollTrigger) {
        cardTriggers.push(imgTween.scrollTrigger);
      }
    }
  });
}

/**
 * Destroys all card reveal triggers cleanly and resets properties.
 */
export function destroyCardReveals() {
  cardTriggers.forEach((trigger) => trigger.kill());
  cardTriggers = [];

  const cards = document.querySelectorAll("[data-card-reveal]");
  cards.forEach((card) => {
    gsap.set(card, { clearProps: "transform,opacity" });
    const img = card.querySelector("[data-image-parallax]");
    if (img) gsap.set(img, { clearProps: "transform" });
  });
}
