import React from "react";
import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";

function getIcon(iconProp) {
  if (!iconProp) return LucideIcons.Sparkles;
  if (typeof iconProp === "function" || (typeof iconProp === "object" && iconProp !== null)) return iconProp;
  if (typeof iconProp === "string") {
    if (LucideIcons[iconProp]) return LucideIcons[iconProp];
    const match = Object.keys(LucideIcons).find((k) => k.toLowerCase() === iconProp.toLowerCase());
    if (match && LucideIcons[match]) return LucideIcons[match];
  }
  return LucideIcons.Sparkles;
}

// "Case studies / systems we integrate" section for industry pages. Cream
// background with white cards, matching the site's two-tone (white / #f7f4ee)
// palette: left is serif case-study cards that reveal a photo on hover, right
// is a flat list of the systems we plug into.

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

/* Case study card: photo is always visible with a dark gradient for legible
   white text; hover just gives the photo a subtle zoom. */
function CaseStudyCard({ study, index }) {
  return (
    <motion.div
      {...fadeUp}
      transition={{ duration: 0.6, ease: EASE, delay: 0.08 * index }}
      className="group relative flex-1 overflow-hidden rounded-2xl bg-white p-6 sm:p-7 flex flex-col justify-end"
    >
      <img
        src={study.image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/10" />

      <div className="relative z-10">
        <span className="inline-flex items-center rounded-md bg-white/15 px-2.5 py-1 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-100">
          {study.tag}
        </span>

        <h3 className="mt-4 font-urbanist font-bold text-xl sm:text-2xl leading-snug text-white">
          {study.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-200">
          {study.desc}
        </p>
      </div>
    </motion.div>
  );
}

/**
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.eyebrow        left column eyebrow ("Case studies")
 * @param {string} props.title          left heading, plain serif part
 * @param {string} props.titleAccent    left heading, italic gradient serif part
 * @param {Array<{tag: string, title: string, desc: string, image: string}>} props.caseStudies
 * @param {string} props.eyebrow2       right column eyebrow ("Systems we integrate")
 * @param {string} props.title2         right heading, plain part
 * @param {string} props.titleAccent2   right heading, gradient part
 * @param {Array<{label: string, icon: Function}>} props.systems
 */
export default function CaseStudiesSection({
  id = "case-studies",
  eyebrow,
  title,
  titleAccent,
  caseStudies = [],
  eyebrow2,
  title2,
  titleAccent2,
  systems = [],
}) {
  return (
    <section id={id} className="relative w-full overflow-hidden bg-[#f7f4ee] py-16 sm:py-20 lg:py-24">
      {/* ── Top Inverted Curve Cut (matches the navbar centre tab, same as RegulationsSection) ── */}
      <div className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 z-20 w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] pointer-events-none">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute -left-[19.5px] top-0 z-10 text-white">
          <path d="M 20 20 L 20 0 L 0 0 C 11.046 0 20 11.046 20 20 Z" fill="currentColor" />
        </svg>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" className="pointer-events-none absolute -right-[19.5px] top-0 z-10 text-white">
          <path d="M 0 0 L 20 0 C 8.954 0 0 8.954 0 20 Z" fill="currentColor" />
        </svg>
        <div className="w-[calc(100%+2px)] -mx-[1px] h-[54px] bg-white" style={{ borderBottomLeftRadius: "16px", borderBottomRightRadius: "16px" }} />
      </div>

      <div className="mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20">
          {/* ── Left: case studies ── */}
          <div className="flex h-full flex-col">
            <motion.div {...fadeUp} transition={{ duration: 0.7, ease: EASE }}>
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

            <div className="mt-8 sm:mt-10 flex flex-1 flex-col gap-4 sm:gap-5">
              {caseStudies.map((study, i) => (
                <CaseStudyCard key={study.title} study={study} index={i} />
              ))}
            </div>
          </div>

          {/* ── Right: systems we integrate ── */}
          <div>
            <motion.div {...fadeUp} transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                <p className="font-montserrat text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
                  {eyebrow2}
                </p>
              </div>
              <h2 className="mt-2 uppercase pb-1 font-urbanist font-bold text-[var(--theme-black,#1c1d20)] text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal">
                {title2} <span className="brand-gradient-text">{titleAccent2}</span>.
              </h2>
            </motion.div>

            <div className="mt-8 sm:mt-10 flex flex-col gap-3 sm:gap-3.5">
              {systems.map((system, i) => {
                const Icon = getIcon(system.icon);
                return (
                  <motion.div
                    key={system.label}
                    {...fadeUp}
                    transition={{ duration: 0.5, ease: EASE, delay: 0.05 * i }}
                    className="flex items-center gap-3.5 rounded-2xl bg-white px-5 sm:px-6 py-4 shadow-sm transition-shadow duration-300 hover:shadow-md"
                  >
                    {Icon && (
                      <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-[#ff9d31]/15 text-[#c2691a]">
                        <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                      </span>
                    )}
                    <span className="font-urbanist font-bold text-[15px] sm:text-base text-zinc-800">
                      {system.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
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
