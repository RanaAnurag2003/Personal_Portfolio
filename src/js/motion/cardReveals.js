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

  // Set all cards initial resting state down below
  cards.forEach((card, idx) => {
    const isOdd = idx % 2 === 1;
    const startY = isDesktop ? (isOdd ? 340 : 260) : (isOdd ? 200 : 150);
    gsap.set(card, { y: startY, opacity: 0.2 });
  });

  // Process cards in pairs: [card0 (left), card1 (right)], [card2 (left), card3 (right)], etc.
  for (let i = 0; i < cards.length; i += 2) {
    const leftCard = cards[i];
    const rightCard = cards[i + 1];

    const leftStartY = isDesktop ? 260 : 150;
    const rightStartY = isDesktop ? 340 : 200;

    // ── 1. LEFT CARD: Moves from bottom to its current position on scroll ──
    const leftTween = gsap.fromTo(
      leftCard,
      {
        y: leftStartY,
        opacity: 0.2,
      },
      {
        y: 0,
        opacity: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: leftCard,
          start: "top 95%",
          end: "top 55%",
          scrub: 1,
        },
      }
    );

    if (leftTween.scrollTrigger) {
      cardTriggers.push(leftTween.scrollTrigger);
    }

    // ── 2. RIGHT CARD: Moves from bottom when left card reaches full position ──
    if (rightCard) {
      const rightTween = gsap.fromTo(
        rightCard,
        {
          y: rightStartY,
          opacity: 0.2,
        },
        {
          y: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: leftCard, // Linked to left card reaching its full position!
            start: "top 55%",
            end: "top 15%",
            scrub: 1,
          },
        }
      );

      if (rightTween.scrollTrigger) {
        cardTriggers.push(rightTween.scrollTrigger);
      }
    }
  }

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
