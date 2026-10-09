import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

// Closing CTA section for industry pages. Header row (eyebrow + heading on
// the left, subtext + button on the right) matches the pattern used across
// the rest of the site (WhoWeServeSection, WhatWeBuildSection, etc.), sitting
// on a soft brand-coloured gradient wash, with a single framed image below.

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

/**
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.eyebrow
 * @param {string} props.title        heading, plain part
 * @param {string} props.titleAccent  heading, gradient part
 * @param {string} props.subtitle     small line above the button (supports " · " separators)
 * @param {{label: string, page: string}} props.cta
 * @param {string} props.image        main framed image, centered
 * @param {string} [props.leftImage]  smaller image floating bottom-left, overlapping the main image
 * @param {string} [props.rightImage] smaller image floating bottom-right, overlapping the main image
 * @param {(page: string) => void} props.onNavigate
 */
export default function ClosingCtaSection({
  id = "closing-cta",
  eyebrow,
  title,
  titleAccent,
  subtitle,
  cta,
  image,
  leftImage,
  rightImage,
  onNavigate,
}) {
  return (
    <section id={id} className="relative w-full overflow-hidden bg-white pt-16 sm:pt-20 lg:pt-24 pb-0">
      {/* ── Soft brand-coloured gradient wash behind the content ── */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute left-[-8%] bottom-[10%] h-[340px] w-[340px] rounded-full bg-[#ff9d31]/25 blur-[120px]" />
        <div className="absolute right-[-8%] bottom-[6%] h-[320px] w-[320px] rounded-full bg-[#e869f2]/20 blur-[130px]" />
        <div className="absolute left-1/2 top-[6%] h-[260px] w-[260px] -translate-x-1/2 rounded-full bg-[#f4784b]/15 blur-[110px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
        {/* ── Header row: eyebrow + heading on the left, subtext + CTA on the right ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 sm:gap-6 lg:gap-10">
          <motion.div {...fadeUp} transition={{ duration: 0.7, ease: EASE }} className="max-w-2xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
              <p className="font-montserrat text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
                {eyebrow}
              </p>
            </div>
            <h2 className="mt-2 uppercase pb-1 font-urbanist font-bold text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-[var(--theme-black,#1c1d20)]">
              {title} <span className="brand-gradient-text">{titleAccent}</span>.
            </h2>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
            className="flex flex-col gap-3 sm:gap-4 lg:items-end shrink-0"
          >
            {subtitle && (
              <p className="ty-body max-w-sm text-xs sm:text-sm text-zinc-600 lg:text-right">{subtitle}</p>
            )}

            {cta && (
              <button
                type="button"
                onClick={() => onNavigate && onNavigate(cta.page)}
                className="btn-skew-fill btn-skew-fill-dark group !py-2.5 !px-5 text-xs sm:text-sm font-semibold cursor-pointer shadow-sm w-full sm:w-auto"
              >
                <span>{cta.label}</span>
                <ArrowUpRight className="btn-arrow h-3.5 w-3.5" />
              </button>
            )}
          </motion.div>
        </div>

        {/* ── Layered image composition: main shot with two floating cards ── */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.7, ease: EASE, delay: 0.18 }}
          className="relative mt-10 sm:mt-14 lg:mt-16 mx-auto max-w-3xl pb-10 sm:pb-14 lg:pb-16"
        >
          <div className="aspect-[4/3] sm:aspect-[15/11] overflow-hidden rounded-3xl ring-1 ring-black/5 shadow-[0_30px_80px_-20px_rgba(24,24,27,0.35)]">
            <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
          </div>

          {leftImage && (
            <div className="absolute -bottom-6 sm:-bottom-8 lg:bottom-14 -left-4 sm:-left-10 lg:-left-24 z-20 h-28 w-24 sm:h-40 sm:w-32 lg:h-62 lg:w-52  overflow-hidden rounded-2xl  shadow-[0_20px_50px_-15px_rgba(24,24,27,0.4)]">
              <img src={leftImage} alt="" className="h-full w-full rounded-xl object-cover" loading="lazy" />
            </div>
          )}

          {rightImage && (
            <div className="absolute bottom-14 -right-5 sm:-right-10 lg:-right-24 z-20 h-32 w-28 sm:h-44 sm:w-36 lg:h-74 lg:w-62  overflow-hidden rounded-2xl  shadow-[0_20px_50px_-15px_rgba(24,24,27,0.4)]">
              <img src={rightImage} alt="" className="h-full w-full rounded-xl object-cover" loading="lazy" />
            </div>
          )}
        </motion.div>
      </div>

      <div className="h-10 sm:h-14 lg:h-16" aria-hidden="true" />
    </section>
  );
}

