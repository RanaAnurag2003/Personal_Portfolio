import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useLenis(enabled = true) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    // Respect reduced motion settings
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let lenisInstance = null;
    let updateFn = null;
    let rafId = null;

    try {
      if (Lenis) {
        lenisInstance = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1.0,
          touchMultiplier: 1.5,
        });

        lenisRef.current = lenisInstance;

        // Sync Lenis scroll updates with GSAP ScrollTrigger if available
        if (ScrollTrigger && typeof ScrollTrigger.update === 'function') {
          lenisInstance.on('scroll', ScrollTrigger.update);
        }

        if (gsap && gsap.ticker) {
          updateFn = (time) => {
            lenisInstance.raf(time * 1000);
          };
          gsap.ticker.add(updateFn);
          gsap.ticker.lagSmoothing(0);
        } else {
          const raf = (time) => {
            lenisInstance.raf(time);
            rafId = requestAnimationFrame(raf);
          };
          rafId = requestAnimationFrame(raf);
        }
      }
    } catch (err) {
      console.warn('Lenis smooth scroll initialization skipped:', err);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (updateFn && gsap && gsap.ticker) {
        gsap.ticker.remove(updateFn);
      }
      if (lenisInstance && typeof lenisInstance.destroy === 'function') {
        lenisInstance.destroy();
      }
    };
  }, [enabled]);

  return lenisRef;
}

