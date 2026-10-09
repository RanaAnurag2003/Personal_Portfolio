import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";

// "Regulations we build to" section for industry pages. Cream theme, glows
// and curved cut-outs match WhoWeServeSection; the four compliance groups are
// presented as photo cards (image, bottom gradient, bold heading, short copy,
// circular corner button) in the same style as the reference case-study grid.

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

/* Photo card for one compliance group: full-bleed image, bottom gradient,
   bold heading, short copy, and a circular +  badge in the corner. */
function RegulationCard({ col, index }) {
  return (
    <motion.div
      {...fadeUp}
      transition={{ duration: 0.6, ease: EASE, delay: 0.08 * index }}
      className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-zinc-900 shadow-[0_16px_40px_-16px_rgba(24,24,27,0.35)]"
    >
      <img
        src={col.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/5" />

      {/* Hover top-right corner cut-out tab, same fillet trick as WhoWeServeSection */}
      <div className="absolute right-0 top-0 z-20 pointer-events-none -translate-y-full opacity-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -left-[15.5px] top-0 z-10 text-[#f7f4ee]"
        >
          <path d="M 16 0 L 0 0 C 8.837 0 16 7.163 16 16 Z" fill="currentColor" />
        </svg>

        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute right-0 -bottom-[15.5px] z-10 text-[#f7f4ee]"
        >
          <path d="M 16 0 L 16 16 C 16 7.163 8.837 0 0 0 Z" fill="currentColor" />
        </svg>

        <div
          className="bg-[#f7f4ee] pl-4 pr-3.5 py-2.5 sm:pl-5 sm:pr-4 sm:py-3 flex items-center gap-2.5 shadow-sm"
          style={{ borderBottomLeftRadius: "18px" }}
        >
          <h4 className="font-urbanist font-extrabold uppercase text-xs sm:text-[13px] tracking-wide text-zinc-900 whitespace-nowrap">
            {col.label}
          </h4>
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-zinc-900 text-white flex items-center justify-center shrink-0 group-hover:bg-[#ff9d31] transition-colors shadow-xs">
            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex h-full flex-col justify-end p-5 pr-14 sm:p-6 sm:pr-16">
        <h3 className="font-urbanist font-bold text-white text-lg sm:text-xl leading-snug">
          {col.label}.
        </h3>

        <div className="grid transition-all duration-500 ease-out grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100">
          <div className="overflow-hidden">
            <p className="mt-2 text-[12.5px] sm:text-[13px] leading-relaxed text-zinc-300">
              {col.items.join(" · ")}
            </p>
          </div>
        </div>
      </div>

      <span className="absolute bottom-4 right-4 sm:bottom-5 sm:right-5 z-10 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/40 backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#ff9d31] group-hover:ring-[#ff9d31]">
        <Plus className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
      </span>
    </motion.div>
  );
}

/**
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.eyebrow
 * @param {string} props.title         heading, plain white part
 * @param {string} props.titleAccent   heading, italic orange-gradient part
 * @param {string} props.titleAccent2  heading, italic muted-gradient part (fades toward the background)
 * @param {Array<{label: string, items: string[], image: string}>} props.columns
 * @param {string} [props.note]
 */
export default function RegulationsSection({
  id = "regulations",
  eyebrow,
  title,
  titleAccent,
  titleAccent2,
  columns = [],
  note,
}) {
  return (
    <section
      id={id}
      className="relative overflow-hidden bg-[#f7f4ee] py-16 sm:py-20 lg:py-24 text-zinc-900"
    >
      {/* ── Soft brand-coloured glows behind the content, matching WhoWeServeSection ── */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute left-[6%] top-[42%] h-[420px] w-[420px] rounded-full bg-[#ff9d31]/25 blur-[110px]" />
        <div className="absolute right-[8%] top-[34%] h-[380px] w-[380px] rounded-full bg-[#f4784b]/20 blur-[120px]" />
        <div className="absolute left-[42%] bottom-[4%] h-[320px] w-[320px] rounded-full bg-[#e869f2]/15 blur-[120px]" />
      </div>

      {/* ── Top Inverted Curve Cut (matches the navbar centre tab, same as WhoWeServeSection) ── */}
      <div className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 z-20 w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] pointer-events-none">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute -left-[19.5px] top-0 z-10 text-white">
          <path d="M 20 20 L 20 0 L 0 0 C 11.046 0 20 11.046 20 20 Z" fill="currentColor" />
        </svg>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute -right-[19.5px] top-0 z-10 text-white">
          <path d="M 0 0 L 20 0 C 8.954 0 0 8.954 0 20 Z" fill="currentColor" />
        </svg>
        <div className="w-[calc(100%+2px)] -mx-[1px] h-[54px] bg-white" style={{ borderBottomLeftRadius: "16px", borderBottomRightRadius: "16px" }} />
      </div>

      <div className="relative z-10 mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
        {/* ── Heading ── */}
        <motion.div {...fadeUp} transition={{ duration: 0.7, ease: EASE }} className="max-w-3xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
            <p className="font-montserrat text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
              {eyebrow}
            </p>
          </div>

          <h2 className="mt-2 uppercase pb-1 font-urbanist font-bold max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-[var(--theme-black,#1c1d20)]">
              {title} <span className="brand-gradient-text">{titleAccent}</span>.
            </h2>
        </motion.div>

        {/* ── Regulation photo cards ── */}
        <div className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {columns.map((col, i) => (
            <RegulationCard key={col.label} col={col} index={i} />
          ))}
        </div>

        {/* ── Footnote ── */}
        {note && (
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
            className="mt-12 sm:mt-14 max-w-4xl mx-auto text-center text-xs sm:text-sm leading-relaxed text-zinc-500"
          >
            {note}
          </motion.p>
        )}
      </div>

      {/* ── Bottom Inverted Curve Cut ── */}
      <div className="hidden lg:block absolute left-1/2 bottom-0 -translate-x-1/2 z-20 w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] pointer-events-none">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute -left-[19.5px] bottom-0 z-10 text-white">
          <path d="M 20 20 L 0 20 C 11.046 20 20 11.046 20 0 Z" fill="currentColor" />
        </svg>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute -right-[19.5px] bottom-0 z-10 text-white">
          <path d="M 0 20 L 20 20 C 8.954 20 0 11.046 0 0 Z" fill="currentColor" />
        </svg>
        <div className="w-[calc(100%+2px)] -mx-[1px] h-[54px] bg-white" style={{ borderTopLeftRadius: "16px", borderTopRightRadius: "16px" }} />
      </div>
    </section>
  );
}
