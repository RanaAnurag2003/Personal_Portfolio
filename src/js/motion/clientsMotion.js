import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let clientsTimeline = null;
let clientsTrigger = null;

/**
 * Initializes the counter-scrolling horizontal rows for the Clients & Partners section.
 * Row 1 glides LEFT across all partner cards.
 * Row 2 glides RIGHT in the opposite direction across all partner cards.
 * The section is pinned so every single card is fully visible before scrolling ends.
 */
export function initClientsMotion(isReducedMotion = false) {
  destroyClientsMotion();

  if (typeof document === "undefined") return;

  const section = document.querySelector("#clients");
  if (!section) return;

  const rowTop = section.querySelector("[data-clients-row-top]");
  const rowBottom = section.querySelector("[data-clients-row-bottom]");
  if (!rowTop || !rowBottom) return;

  // On reduced motion or mobile screens (<= 768px), allow natural touch scrolling
  if (isReducedMotion || window.innerWidth <= 768) {
    gsap.fromTo(
      rowTop,
      { x: 20 },
      {
        x: -320,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      }
    );
    gsap.fromTo(
      rowBottom,
      { x: -320 },
      {
        x: 20,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      }
    );
    return;
  }

  const getContainerWidth = () => section.clientWidth;
  
  const getTopScrollDistance = () => {
    return Math.max(900, rowTop.scrollWidth - getContainerWidth() + 160);
  };

  const getBottomScrollDistance = () => {
    return Math.max(900, rowBottom.scrollWidth - getContainerWidth() + 160);
  };

  const getPinDuration = () => {
    return Math.max(1600, Math.round(getTopScrollDistance() * 1.15));
  };

  // Set initial positions:
  // Row 1 starts with Card 1 at the left edge
  // Row 2 starts with Card 14 at the right edge
  gsap.set(rowTop, { x: 30 });
  gsap.set(rowBottom, { x: () => -getBottomScrollDistance() });

  // Clean Pin at Top:
  // Starts horizontal scrolling immediately as the section reaches top top,
  // preventing the section from scrolling too far up ("upside") and ensuring
  // the entire "JOIN THE FAMILY." header and line divider remain completely visible in frame.
  clientsTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      pin: true,
      pinSpacing: true,
      start: "top top",
      end: () => `+=${getPinDuration()}`,
      scrub: 0.35,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  // Row 1 sweeps left until all 7 cards have fully passed through
  clientsTimeline.fromTo(
    rowTop,
    { x: 30 },
    {
      x: () => -getTopScrollDistance(),
      ease: "none",
    },
    0
  );

  // Row 2 sweeps right in the exact opposite direction until all 7 cards have passed through
  clientsTimeline.fromTo(
    rowBottom,
    { x: () => -getBottomScrollDistance() },
    {
      x: 30,
      ease: "none",
    },
    0
  );

  clientsTrigger = clientsTimeline.scrollTrigger;
}

export function destroyClientsMotion() {
  if (clientsTimeline) {
    clientsTimeline.kill();
    clientsTimeline = null;
  }
  if (clientsTrigger) {
    clientsTrigger.kill(true);
    clientsTrigger = null;
  }
  const rowTop = document.querySelector("[data-clients-row-top]");
  const rowBottom = document.querySelector("[data-clients-row-bottom]");
  if (rowTop) gsap.set(rowTop, { clearProps: "all" });
  if (rowBottom) gsap.set(rowBottom, { clearProps: "all" });
}
