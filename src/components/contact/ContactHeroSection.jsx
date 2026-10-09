import React, { useEffect, useRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=2400&q=80";

const EASE = [0.16, 1, 0.3, 1];

const heroIn = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function ContactHeroSection({ onNavigate }) {
  const heroContainerRef = useRef(null);
  const heroWrapperRef = useRef(null);
  const heroCardRef = useRef(null);
  const heroCutoutRef = useRef(null);

  // ── Lenis Momentum Smooth Scroll + GSAP ScrollTrigger Card Expansion (Matches Blog & Work Pages) ──
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });

    function updateLenis(time) {
      lenis.raf(time * 1000);
    }

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    lenis.on("scroll", ScrollTrigger.update);

    const ctx = gsap.context(() => {
      if (!heroContainerRef.current || !heroCardRef.current) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroContainerRef.current,
          start: "top top",
          end: "+=100",
          scrub: 0.1,
          invalidateOnRefresh: true,
        },
      });

      // Expand hero card smoothly on scroll with 100% GPU acceleration
      tl.fromTo(
        heroCardRef.current,
        {
          scaleX: 0.975,
          scaleY: 0.98,
          borderRadius: "24px",
        },
        {
          scaleX: 1,
          scaleY: 1,
          borderRadius: "28px",
          ease: "power1.out",
          force3D: true,
        }
      );
    });

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  const scrollToContactForm = () => {
    const el = document.getElementById("contact") || document.getElementById("contact-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full bg-white text-[#000000] font-montserrat selection:bg-[#ff9d31] selection:text-white">
        {/* ── 1. STICKY HERO SECTION (Scroll Expansion Container) ── */}
        <div data-hero="true" ref={heroContainerRef} className="relative w-full h-[calc(100vh+100px)] bg-white">
          <div
            ref={heroWrapperRef}
            className="fixed top-0 left-0 w-full h-screen flex flex-col justify-center items-center pt-16 sm:pt-18 pb-4 sm:pb-6 z-10 overflow-hidden pointer-events-none"
            style={{ willChange: "transform", backfaceVisibility: "hidden" }}
          >
            <div
              ref={heroCardRef}
              style={{
                borderRadius: "24px",
                transform: "translate3d(0, 0, 0)",
                transformStyle: "preserve-3d",
                willChange: "transform, border-radius",
                backfaceVisibility: "hidden",
                WebkitFontSmoothing: "subpixel-antialiased",
              }}
              className="relative w-[calc(100%-24px)] max-w-[1720px] mx-auto h-[calc(100vh-84px)] max-h-[760px] min-h-[460px] flex items-center justify-center origin-center transform-gpu border-none outline-none ring-0 focus:outline-none pointer-events-auto"
            >
              {/* Inner clipped card wrapper with dark background */}
              <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-zinc-950 flex items-center justify-center">
                {/* Background photograph relating to Contact & Global Tech Consultation */}
                <motion.img
                  src={HERO_IMAGE}
                  alt="Probey Global Consultation & Client Support"
                  initial={{ scale: 1.15, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ scale: { duration: 2.2, ease: EASE }, opacity: { duration: 0.8 } }}
                  className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none filter brightness-90 contrast-105"
                />

                {/* Bottom Overlay Gradient */}
                <motion.div
                  initial={{ opacity: 0, y: "35%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{ duration: 1.4, delay: 0.15, ease: EASE }}
                  className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/25 pointer-events-none"
                />

                {/* Left-side Black Fade Overlay for Maximum Text Readability */}
                <div className="absolute inset-y-0 left-0 w-full sm:w-[65%] lg:w-[55%] bg-gradient-to-r from-black/90 via-black/55 via-55% to-transparent pointer-events-none z-[1]" />

                {/* Background Atmospheric Brand Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#ff9d31]/15 blur-3xl"
                />

                {/* Watermark "PROBEY" on the right */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 sm:right-8 lg:right-16 top-1/2 -translate-y-1/2 select-none z-0 hidden md:block opacity-[0.14]"
                >
                  <span className="font-urbanist font-black text-[12vw] tracking-tighter text-white uppercase block leading-none">
                    PROBEY
                  </span>
                </div>

                {/* Copy Content */}
                <div
                  className="relative z-10 w-full mx-auto max-w-8xl px-6 sm:px-12 lg:px-16 pointer-events-auto"
                  style={{
                    transform: "translate3d(0, 0, 0)",
                    backfaceVisibility: "hidden",
                    WebkitFontSmoothing: "antialiased",
                  }}
                >
                  <div className="max-w-xl py-12 sm:py-20 lg:py-28">
                    {/* Eyebrow badge */}
                    <motion.div
                      {...heroIn(0.45)}
                      className="flex items-center gap-2 mb-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                      <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                        GET IN TOUCH
                      </p>
                    </motion.div>

                    {/* Main Headline */}
                    <motion.h1
                      {...heroIn(0.58)}
                      className="mt-4 font-urbanist font-bold uppercase text-white text-2xl sm:text-3xl lg:text-[48px] leading-[50px] tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]"
                    >
                      Tell us what you&apos;re <span className="brand-gradient-text">building</span>.
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                      {...heroIn(0.71)}
                      className="mt-4 sm:mt-5 max-w-md text-sm sm:text-[15px] leading-relaxed text-zinc-100 font-montserrat font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.7)]"
                    >
                      Free 30-minute consultation. NDA on request. We reply within one business day — usually in under an hour during your working day.
                    </motion.p>

                    {/* Action Buttons */}
                    <motion.div
                      {...heroIn(0.84)}
                      className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3"
                    >
                      <button
                        type="button"
                        onClick={scrollToContactForm}
                        className="btn-skew-fill btn-skew-fill-dark group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                      >
                        <span>Start A Project</span>
                        <ArrowDown className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onNavigate && onNavigate("services");
                        }}
                        className="btn-skew-fill btn-skew-fill-white group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                      >
                        <span>Our Services</span>
                        <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Bottom-right white cut-out ramp */}
              <div
                ref={heroCutoutRef}
                className="pointer-events-none absolute bottom-[-2px] right-[-2px] z-20 hidden sm:flex w-[38%] max-w-[520px] h-[56px] lg:h-[72px] xl:h-[84px]"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 140 100"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                  shapeRendering="geometricPrecision"
                  className="h-full w-[78px] lg:w-[100px] xl:w-[118px] shrink-0 -mr-px text-white fill-white block border-none outline-none stroke-none"
                >
                  <path d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z" fill="currentColor" stroke="none" />
                </svg>

                <div className="h-full flex-1 bg-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
