import React, { useEffect, useRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { HERO_BANNER_HEIGHT } from "../common/heroBanner";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=2000&q=80";

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

const heroIn = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function AboutHeroSection({ onNavigate, data }) {
  const heroContainerRef = useRef(null);
  const heroWrapperRef = useRef(null);
  const heroCardRef = useRef(null);
  const heroCutoutRef = useRef(null);

  const hero = data || {};
  const badge = hero.badge || "About Probey Services";
  const titlePrefix = hero.titlePrefix !== undefined ? hero.titlePrefix : "About ";
  const titleHighlight = hero.titleHighlight || "Us";
  const titleSuffix = hero.titleSuffix !== undefined ? hero.titleSuffix : ".";
  const subtitle = hero.subtitle || "Software built the way you'd want it built if it were your own company.";
  const heroImgSrc = hero.heroImage || HERO_IMAGE;
  const primaryCtaText = hero.primaryCtaText || "Our Services";
  const primaryCtaLink = hero.primaryCtaLink || "services";
  const secondaryCtaText = hero.secondaryCtaText || "Contact Us";
  const secondaryCtaLink = hero.secondaryCtaLink || "contact";

  const impactBadge = hero.impactBadge || "7 Years of Impact";
  const impactTitlePrefix = hero.impactTitlePrefix !== undefined ? hero.impactTitlePrefix : "Built by founders, ";
  const impactTitleHighlight = hero.impactTitleHighlight || "for founders";
  const impactTitleSuffix = hero.impactTitleSuffix !== undefined ? hero.impactTitleSuffix : ".";
  const impactParagraph1 = hero.impactParagraph1 || "A global software development company that started in Noida in 2019 with four engineers and one idea: build software the way you'd want it built if it were your own company.";
  const impactParagraph2 = hero.impactParagraph2 || "Seven years later, 320+ specialists across 6 offices, 1,800+ projects shipped for founders and enterprises in 30+ countries. Profitable from year 2. Zero external investors. Every decision still made with the same question we started with.";

  // ── Lenis Momentum Smooth Scroll + GSAP ScrollTrigger Card Expansion (Identical to Blog Page) ──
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

      // Expand hero card smoothly on scroll with 100% GPU acceleration (zero text shaking/fluctuation)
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

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full bg-white text-[#000000] font-montserrat selection:bg-[#ff9d31] selection:text-white">
        {/* ── 1. STICKY HERO SECTION (Scroll expansion container) ── */}
        <div data-hero="true" ref={heroContainerRef} className="relative w-full h-[calc(100vh+100px)] bg-white">
          <div
            ref={heroWrapperRef}
            className="fixed top-0 left-0 w-full h-screen flex flex-col items-center justify-start overflow-hidden z-10 pointer-events-none"
            style={{ willChange: "transform", backfaceVisibility: "hidden" }}
          >
            <div
              ref={heroCardRef}
              className="relative flex items-center justify-center origin-center pointer-events-auto w-[calc(100%-24px)] h-[calc(100vh-84px)] mt-[68px]"
              style={{
                borderRadius: "24px",
                transform: "translate3d(0, 0, 0)",
                transformStyle: "preserve-3d",
                willChange: "transform, border-radius",
                backfaceVisibility: "hidden",
                WebkitFontSmoothing: "subpixel-antialiased",
              }}
            >
              {/* Inner clipped card wrapper with dark background */}
              <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-zinc-900 flex items-center justify-center">
                {/* Background photograph */}
                <motion.img
                  src={heroImgSrc}
                  alt=""
                  initial={{ scale: 1.15, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ scale: { duration: 2.2, ease: EASE }, opacity: { duration: 0.8 } }}
                  className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
                />

                {/* Overlay — darkest at bottom */}
                <motion.div
                  initial={{ opacity: 0, y: "35%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{ duration: 1.4, delay: 0.15, ease: EASE }}
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/15 pointer-events-none"
                />

                {/* Copy Content (Hardware-accelerated layout layer to prevent subpixel text shaking) */}
                <div
                  className="relative z-10 w-full mx-auto max-w-8xl px-6 sm:px-12 lg:px-16 pointer-events-auto"
                  style={{
                    transform: "translate3d(0, 0, 0)",
                    backfaceVisibility: "hidden",
                    WebkitFontSmoothing: "antialiased",
                  }}
                >
                  <div className="max-w-xl py-12 sm:py-20 lg:py-28">
                    <motion.div
                      {...heroIn(0.45)}
                      className="flex items-center gap-2 mb-2"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                      <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                        {badge}
                      </p>
                    </motion.div>

                    <motion.h1
                      {...heroIn(0.58)}
                      className="mt-4 font-urbanist font-bold uppercase text-white text-2xl sm:text-3xl lg:text-[48px] leading-[50px] tracking-tight"
                    >
                      {titlePrefix}{" "}
                      <span className="brand-gradient-text">{titleHighlight}</span>
                      {titleSuffix}
                    </motion.h1>

                    <motion.p
                      {...heroIn(0.71)}
                      className="mt-4 sm:mt-5 max-w-md text-sm sm:text-[15px] leading-relaxed text-zinc-200 font-montserrat font-normal"
                    >
                      {subtitle}
                    </motion.p>

                    <motion.div
                      {...heroIn(0.84)}
                      className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => onNavigate && onNavigate(primaryCtaLink)}
                        className="btn-skew-fill btn-skew-fill-dark group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                      >
                        <span>{primaryCtaText}</span>
                        <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onNavigate && onNavigate(secondaryCtaLink)}
                        className="btn-skew-fill btn-skew-fill-white group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                      >
                        <span>{secondaryCtaText}</span>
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
                  className="h-full w-[78px] lg:w-[100px] xl:w-[118px] shrink-0 -mr-px text-white fill-white block border-none outline-none"
                >
                  <path d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z" fill="currentColor" stroke="none" />
                </svg>

                <div className="h-full flex-1 bg-white" />
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. CONTENT SECTION (Scrolls UP over Sticky Pinned Hero Card) ── */}
        <div className="relative z-20">
          {/* Top Asymmetric S-Curve Cutout Bar (S-curve transition on the right side) */}
          <div className="w-full relative z-30 pointer-events-none -mb-px flex items-stretch justify-end h-[56px] lg:h-[72px] xl:h-[84px]">
            <div className="w-[38.5%] max-w-[525px] h-full flex items-stretch">
              <svg
                viewBox="0 0 140 100"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-[84px] lg:w-[108px] xl:w-[126px] shrink-0 -mr-px text-white fill-white block border-none outline-none"
                shapeRendering="geometricPrecision"
              >
                <path
                  d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z"
                  fill="currentColor"
                  stroke="none"
                />
              </svg>

              <div className="h-full flex-1 bg-white" />
            </div>
          </div>

          {/* Intro block */}
          <div className="w-full bg-white relative z-30 pt-16 sm:pt-20 lg:pt-24 pb-14 sm:pb-20 lg:pb-24 font-montserrat">
            <div className="relative z-10 mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 xl:gap-20 items-start">
              {/* Left: eyebrow pill + headline */}
              <motion.div
                {...fadeUp}
                transition={{ duration: 0.7, ease: EASE }}
                className="lg:col-span-6"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                  <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                    {impactBadge}
                  </p>
                </div>

                <h2 className="mt-3 font-urbanist font-bold uppercase text-[var(--theme-black,#09090b)] text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal">
                  {impactTitlePrefix}{" "}
                  <span className="brand-gradient-text">{impactTitleHighlight}</span>
                  {impactTitleSuffix}
                </h2>
              </motion.div>

              {/* Right: the two body paragraphs */}
              <div className="lg:col-span-6 flex flex-col gap-5 sm:gap-6 lg:pt-0.5">
                <motion.p
                  {...fadeUp}
                  transition={{ duration: 0.7, delay: 0.12, ease: EASE }}
                  className="font-montserrat text-sm sm:text-[15px] leading-relaxed text-zinc-600 font-normal"
                >
                  {impactParagraph1}
                </motion.p>
                <motion.p
                  {...fadeUp}
                  transition={{ duration: 0.7, delay: 0.24, ease: EASE }}
                  className="font-montserrat text-sm sm:text-[15px] leading-relaxed text-zinc-600 font-normal"
                >
                  {impactParagraph2}
                </motion.p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </MotionConfig>
  );
}
