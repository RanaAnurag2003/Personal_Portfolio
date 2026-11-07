import React, { useEffect, useRef } from "react";

/**
 * Buzzworthy Studio signature kinetic background hexagon gridlines.
 * Displays the authentic small hexagon mesh pattern that slides into view
 * from top/bottom based on scroll velocity and direction, and gracefully
 * retracts off-screen when scrolling stops.
 */
export default function BuzzworthyBackgroundPattern() {
  const topRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const topEl = topRef.current;
    const bottomEl = bottomRef.current;
    if (!topEl || !bottomEl) return;

    let targetIntensity = 0;
    let currentIntensity = 0;
    let direction = 1; // 1 = down, -1 = up
    let lastScrollY = typeof window !== "undefined" ? window.scrollY : 0;
    let isScrolling = false;
    let scrollTimeout = null;
    let rafId = null;

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;

      if (Math.abs(delta) > 0.1) {
        direction = delta > 0 ? 1 : -1;
        // Map scroll velocity to a responsive intensity so gridlines are clearly visible while scrolling
        const speed = Math.abs(delta);
        targetIntensity = Math.min(Math.max(speed * 0.08, 0.5), 0.95);
        isScrolling = true;

        if (scrollTimeout) clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          isScrolling = false;
        }, 140);
      }

      lastScrollY = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onScroll, { passive: true });
    window.addEventListener("touchmove", onScroll, { passive: true });

    const update = () => {
      if (!isScrolling) {
        targetIntensity *= 0.88; // decay smoothly over ~300ms
        if (targetIntensity < 0.005) {
          targetIntensity = 0;
        }
      }

      // Smooth lerp (0.2) for buttery 60/120fps motion
      currentIntensity += (targetIntensity - currentIntensity) * 0.2;
      if (currentIntensity < 0.001) currentIntensity = 0;

      if (direction === 1) {
        // Scrolling DOWN: bottom pattern moves UP into viewport
        bottomEl.style.transform = `translate3d(0, ${-100 * currentIntensity}%, 0)`;
        topEl.style.transform = "translate3d(0, 0, 0)";
      } else {
        // Scrolling UP: top pattern moves DOWN into viewport
        topEl.style.transform = `translate3d(0, ${100 * currentIntensity}%, 0)`;
        bottomEl.style.transform = "translate3d(0, 0, 0)";
      }

      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onScroll);
      window.removeEventListener("touchmove", onScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="scrollPattern fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top Pattern: positioned just above viewport, slides DOWN when scrolling UP */}
      <div
        ref={topRef}
        className="patternTop absolute -top-full left-0 w-full h-full overflow-hidden pointer-events-none will-change-transform"
      >
        <img
          src="/img/pattern-top.png"
          alt=""
          className="w-full h-full object-cover object-top opacity-45 sm:opacity-50 brightness-90 mix-blend-screen select-none pointer-events-none"
        />
      </div>

      {/* Bottom Pattern: positioned just below viewport, slides UP when scrolling DOWN */}
      <div
        ref={bottomRef}
        className="patternBottom absolute -bottom-full left-0 w-full h-full overflow-hidden pointer-events-none will-change-transform"
      >
        <img
          src="/img/pattern-bottom.png"
          alt=""
          className="w-full h-full object-cover object-bottom opacity-45 sm:opacity-50 brightness-90 mix-blend-screen select-none pointer-events-none"
        />
      </div>
    </div>
  );
}
