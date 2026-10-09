import React from "react";
import { motion, MotionConfig } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { HERO_BANNER_HEIGHT } from "../common/heroBanner";

// Header for industry pages. Same design as the About header (photo banner with
// a rising overlay, curved bottom-right cut-out, then an intro block), with all
// copy passed in so every industry page can reuse it.

const EASE = [0.16, 1, 0.3, 1];

// Scroll-triggered, for the intro block below the fold.
const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

// Plays on load, for the banner copy. Delays are timed to land after the photo
// has started settling and the overlay has risen, so the copy arrives last.
const heroIn = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const PRIMARY_BTN =
  "btn-skew-fill btn-skew-fill-dark group !py-2.5 !px-5 text-xs font-semibold cursor-pointer shadow-sm";
const SECONDARY_BTN =
  "btn-skew-fill btn-skew-fill-white group !py-2.5 !px-5 text-xs font-semibold cursor-pointer shadow-sm";
const ARROW =
  "btn-arrow h-3.5 w-3.5";

/**
 * @param {object}   props
 * @param {string}   props.id            section id
 * @param {string}   props.image         banner photo URL
 * @param {Array<{label: string, page?: string}>} props.breadcrumb  last item is the current page
 * @param {string}   props.badge         pill above the heading
 * @param {string}   props.title         heading, plain part
 * @param {string}   props.titleAccent   heading, gradient part (starts on a new line from sm up)
 * @param {string}   props.description   paragraph under the heading
 * @param {{label: string, page: string}} props.primaryCta
 * @param {{label: string, page: string}} props.secondaryCta
 * @param {{eyebrow: string, title: string, titleAccent: string, paragraphs: string[]}} props.intro
 * @param {(page: string) => void} props.onNavigate
 */
export default function IndustryHeroSection({
  id = "industry-hero",
  image,
  breadcrumb = [],
  badge,
  title,
  titleAccent,
  description,
  primaryCta,
  secondaryCta,
  intro,
  onNavigate,
}) {
  const go = (page) => onNavigate && onNavigate(page);

  return (
    // Gutter is padding, not margin: margin on a w-full element adds to its
    // width and pushes the page wider than the viewport (sideways scroll).
    // Padding the section also keeps the intro copy aligned with the banner copy.
    <MotionConfig reducedMotion="user">
      <section
        id={id}
        className="relative w-full bg-white px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8 lg:pt-8 xl:px-6 xl:pt-6"
      >
        {/* ── Dark image banner with the bottom-right cut-out ── */}
        {/* Wrapper is not clipped, so the cut-out below can overhang the banner's
            edges and cover the anti-aliased seam where the rounded clip would
            otherwise let a grey hairline of the photo show through. */}
        <div className="relative">
          <div className={`relative flex w-full flex-col justify-center overflow-hidden rounded-3xl bg-zinc-900 ${HERO_BANNER_HEIGHT}`}>
            {/* Background photograph — starts slightly zoomed in and settles */}
            <motion.img
              src={image}
              alt=""
              initial={{ scale: 1.15, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ scale: { duration: 2.2, ease: EASE }, opacity: { duration: 0.8 } }}
              className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            />

            {/* Overlay — darkest at the bottom, fading out toward the top. It rises
                into place from below while fading in. The mid-stop stays dark
                enough to keep the white copy legible over a bright photo. */}
            <motion.div
              initial={{ opacity: 0, y: "35%" }}
              animate={{ opacity: 1, y: "0%" }}
              transition={{ duration: 1.4, delay: 0.15, ease: EASE }}
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/15"
            />

            {/* Copy — wider than the About banner, for a two-line heading and a
                longer description */}
            <div className="relative z-10 mx-auto w-full max-w-8xl px-4 sm:px-8 lg:px-14">
              <div className="max-w-3xl py-8 lg:py-10 xl:py-12">
                {breadcrumb.length > 0 && (
                  <motion.nav {...heroIn(0.35)} aria-label="Breadcrumb" className="mb-6 sm:mb-8">
                    <ol className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-white/60">
                      {breadcrumb.map((crumb, i) => {
                        const isCurrent = i === breadcrumb.length - 1;
                        return (
                          <li key={crumb.label} className="flex items-center gap-1.5">
                            {isCurrent ? (
                              <span aria-current="page" className="font-semibold text-white">
                                {crumb.label}
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => go(crumb.page)}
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

                <motion.span
                  {...heroIn(0.45)}
                  className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.15em] text-[var(--theme-black,#09090b)] shadow-sm backdrop-blur-sm"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ff9d31]" aria-hidden="true" />
                  {badge}
                </motion.span>

                <motion.h1
                  {...heroIn(0.58)}
                  className="mt-5 font-urbanist font-bold uppercase text-white text-2xl sm:text-3xl lg:text-[48px] leading-[50px] tracking-tight"
                >
                  {title}{" "}
                  <br className="hidden sm:inline" />
                  <span className="brand-gradient-text">{titleAccent}</span>.
                </motion.h1>

                <motion.p
                  {...heroIn(0.71)}
                  className="mt-4 sm:mt-5 max-w-2xl text-sm sm:text-[15px] lg:text-base leading-relaxed text-zinc-200"
                >
                  {description}
                </motion.p>

                <motion.div
                  {...heroIn(0.84)}
                  className="mt-7 sm:mt-9 flex flex-wrap items-center gap-3"
                >
                  {primaryCta && (
                    <button type="button" onClick={() => go(primaryCta.page)} className={PRIMARY_BTN}>
                      <span>{primaryCta.label}</span>
                      <ArrowUpRight className={ARROW} />
                    </button>
                  )}
                  {secondaryCta && (
                    <button type="button" onClick={() => go(secondaryCta.page)} className={SECONDARY_BTN}>
                      <span>{secondaryCta.label}</span>
                      <ArrowUpRight className={ARROW} />
                    </button>
                  )}
                </motion.div>
              </div>
            </div>
          </div>

          {/* ── Bottom-right white cut-out: an S-shaped ramp rising from the
              banner's bottom edge, then a flat run to the right edge ── */}
          <div
            className="pointer-events-none absolute bottom-[-2px] right-[-2px] z-20 hidden sm:flex w-[38%] max-w-[520px] h-[56px] lg:h-[72px] xl:h-[84px]"
            aria-hidden="true"
          >
            {/* The ramp. One cubic with horizontal tangents at both ends gives the
                concave foot at the bottom and the rounded shoulder at the top.
                Width tracks height at 1.4:1 at every breakpoint, so the curve is
                never stretched out of shape. */}
            <svg
              viewBox="0 0 140 100"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-[78px] lg:w-[100px] xl:w-[118px] shrink-0 -mr-px text-white"
            >
              <path d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z" fill="currentColor" />
            </svg>

            {/* Flat top run out to the banner's right edge */}
            <div className="h-full flex-1 bg-white" />
          </div>
        </div>

        {/* ── Intro block ── */}
        {intro && (
          <div className="relative z-10 mx-auto max-w-8xl px-4 sm:px-8 lg:px-14 py-16 sm:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 xl:gap-20 items-start">
              {/* Left: eyebrow with dot + headline */}
              <motion.div {...fadeUp} transition={{ duration: 0.7, ease: EASE }} className="lg:col-span-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                  <p className="font-montserrat text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
                    {intro.eyebrow}
                  </p>
                </div>

                <h2 className="mt-2 font-urbanist font-bold uppercase text-[var(--theme-black,#09090b)] text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal">
                  {intro.title} <span className="brand-gradient-text">{intro.titleAccent}</span>.
                </h2>
              </motion.div>

              {/* Right: the body paragraphs, stacked in a single column */}
              <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 lg:pt-3">
                {intro.paragraphs.map((text, i) => (
                  <motion.p
                    key={text}
                    {...fadeUp}
                    transition={{ duration: 0.7, delay: 0.12 * (i + 1), ease: EASE }}
                    className="ty-body text-sm sm:text-[15px] leading-relaxed text-zinc-600"
                  >
                    {text}
                  </motion.p>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </MotionConfig>
  );
}
