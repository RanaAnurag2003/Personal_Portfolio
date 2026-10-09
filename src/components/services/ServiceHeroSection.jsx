import React, { useEffect, useRef } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const EASE = [0.16, 1, 0.3, 1];

const heroIn = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function ServiceHeroSection({
  id = "service-hero",
  badge = "SERVICE",
  title = "",
  description = "",
  breadcrumb = [],
  primaryCtaText = "Schedule a strategy call",
  secondaryCtaText = "Explore capabilities",
  bgImage = "/images/goodbelly_hero_bg.png",
  onPrimaryClick,
  onSecondaryClick,
  onNavigate,
}) {
  const heroContainerRef = useRef(null);
  const heroWrapperRef = useRef(null);
  const heroCardRef = useRef(null);

  // ── Lenis Momentum Smooth Scroll + GSAP ScrollTrigger Card Expansion (Work Page & About Page Pattern) ──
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

  const getResolvedSrc = (url) => {
    if (!url) return "/images/goodbelly_hero_bg.png";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    if (url.startsWith("/uploads")) {
      const apiBase = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1";
      const origin = apiBase.replace(/\/api\/v1\/?$/, "");
      return `${origin}${url}`;
    }
    return url;
  };

  const imageSrc = getResolvedSrc(bgImage);

  const renderTitle = () => {
    const text = (title || "").trim();
    if (!text) return null;

    const words = text.split(" ");
    if (words.length > 1) {
      const lastWord = words.pop();
      const firstPart = words.join(" ");
      return (
        <>
          {firstPart}{" "}
          <span className="brand-gradient-text">{lastWord}</span>.
        </>
      );
    }
    return <>{text}.</>;
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative w-full bg-white text-[#000000] font-montserrat selection:bg-[#ff9d31] selection:text-white">
        
        {/* ── 1. STICKY HERO SECTION (Scroll Expansion Container) ── */}
        <div data-hero="true" ref={heroContainerRef} className="relative w-full h-[calc(100vh+100px)] bg-white">
          <div
            ref={heroWrapperRef}
            className="fixed top-0 left-0 w-full h-screen flex flex-col items-center justify-start overflow-hidden z-10 pointer-events-none"
            style={{ willChange: "transform", backfaceVisibility: "hidden" }}
          >
            <div
              ref={heroCardRef}
              className="relative flex items-center justify-center origin-center pointer-events-auto w-[calc(100%-24px)] sm:w-[calc(100%-32px)] lg:w-[calc(100%-48px)] h-[calc(100vh-104px)] sm:h-[calc(100vh-108px)] mt-[84px] sm:mt-[88px] lg:mt-[92px]"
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
                  key={imageSrc}
                  src={imageSrc}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.src = "/images/goodbelly_hero_bg.png";
                  }}
                  initial={{ scale: 1.15, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ scale: { duration: 2.2, ease: EASE }, opacity: { duration: 0.8 } }}
                  className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none filter brightness-90 contrast-105"
                />

                {/* Overlay — darkest at bottom */}
                <motion.div
                  initial={{ opacity: 0, y: "35%" }}
                  animate={{ opacity: 1, y: "0%" }}
                  transition={{ duration: 1.4, delay: 0.15, ease: EASE }}
                  className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20 pointer-events-none"
                />

                {/* Copy Content (Hardware-accelerated layout layer) */}
                <div
                  className="relative z-10 w-full mx-auto max-w-8xl px-6 sm:px-12 lg:px-16 pointer-events-auto"
                  style={{
                    transform: "translate3d(0, 0, 0)",
                    backfaceVisibility: "hidden",
                    WebkitFontSmoothing: "antialiased",
                  }}
                >
                  <div className="max-w-3xl pt-8 sm:pt-12 pb-16 sm:pb-24">
                    {/* Breadcrumbs Navigation */}
                    {breadcrumb && breadcrumb.length > 0 && (
                      <motion.nav {...heroIn(0.35)} aria-label="Breadcrumb" className="mb-6 sm:mb-8">
                        <ol className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-white/60 font-montserrat">
                          {breadcrumb.map((crumb, i) => {
                            const isCurrent = i === breadcrumb.length - 1;
                            return (
                              <li key={i} className="flex items-center gap-1.5">
                                {isCurrent ? (
                                  <span aria-current="page" className="font-semibold text-white">
                                    {crumb.label}
                                  </span>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => crumb.page && onNavigate && onNavigate(crumb.page)}
                                    className="transition-colors hover:text-white cursor-pointer"
                                  >
                                    {crumb.label}
                                  </button>
                                )}
                                {!isCurrent && (
                                  <span className="text-white/35" aria-hidden="true">
                                    /
                                  </span>
                                )}
                              </li>
                            );
                          })}
                        </ol>
                      </motion.nav>
                    )}

                    {/* Eyebrow Badge Pill */}
                    {badge && (
                      <motion.div
                        {...heroIn(0.45)}
                        className="flex items-center gap-2 mb-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                        <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                          {badge}
                        </p>
                      </motion.div>
                    )}

                    {/* Main Headline */}
                    <motion.h1
                      {...heroIn(0.58)}
                      className="mt-4 font-urbanist font-bold uppercase text-white text-3xl sm:text-4xl lg:text-[48px] leading-[50px] tracking-tight"
                    >
                      {renderTitle()}
                    </motion.h1>

                    {/* Description */}
                    {description && (
                      <motion.p
                        {...heroIn(0.71)}
                        className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-200 font-montserrat font-normal"
                      >
                        {description}
                      </motion.p>
                    )}

                    {/* Action Buttons */}
                    <motion.div
                      {...heroIn(0.84)}
                      className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3"
                    >
                      {primaryCtaText && (
                        <button
                          type="button"
                          onClick={onPrimaryClick}
                          className="btn-skew-fill btn-skew-fill-dark group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                        >
                          <span>{primaryCtaText}</span>
                          <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                      )}

                      {secondaryCtaText && (
                        <button
                          type="button"
                          onClick={onSecondaryClick}
                          className="btn-skew-fill btn-skew-fill-white group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-montserrat font-semibold cursor-pointer shadow-sm"
                        >
                          <span>{secondaryCtaText}</span>
                          <ArrowUpRight className="btn-arrow w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                      )}
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Bottom-right white cut-out SVG */}
              <div
                className="pointer-events-none absolute bottom-[-2px] right-[-2px] z-20 hidden sm:flex w-[38%] max-w-[520px] h-[56px] lg:h-[72px] xl:h-[84px]"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 140 100"
                  preserveAspectRatio="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-full w-[78px] lg:w-[100px] xl:w-[118px] shrink-0 -mr-px text-white fill-white block border-none outline-none"
                  shapeRendering="geometricPrecision"
                >
                  <path d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z" fill="currentColor" stroke="none" />
                </svg>

                <div className="h-full flex-1 bg-white" />
              </div>
            </div>
          </div>
        </div>

        {/* ── 2. CONTENT SECTION S-CURVE TRANSITION BAR (Scrolls UP over Hero) ── */}
        <div className="relative z-20">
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
        </div>
      </div>
    </MotionConfig>
  );
}
