import React from "react";
import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
const { ArrowUpRight, CheckCircle2, Sparkles } = LucideIcons;

function getIcon(iconProp) {
  if (!iconProp) return Sparkles;
  if (typeof iconProp === "function" || (typeof iconProp === "object" && iconProp !== null)) return iconProp;
  if (typeof iconProp === "string") {
    if (LucideIcons[iconProp]) return LucideIcons[iconProp];
    const match = Object.keys(LucideIcons).find((k) => k.toLowerCase() === iconProp.toLowerCase());
    if (match && LucideIcons[match]) return LucideIcons[match];
  }
  return Sparkles;
}

// "Challenges we solve" section for industry pages. Content (eyebrow, headline,
// list of problems) matches the site's "Who We Serve" copy conventions; layout
// (photo on one side, vertical icon list with a connecting line on the other)
// mirrors a step-by-step "how it works" pattern rather than the card-grid used
// elsewhere on the page, so this section reads differently from its neighbours.

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

/**
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.eyebrow
 * @param {string} props.title        heading, plain part
 * @param {string} props.titleAccent  heading, italic gradient part (wraps to its own line)
 * @param {string} props.image        photo shown beside the list
 * @param {{label: string, sub: string}} [props.badge]  small floating stat card over the photo
 * @param {Array<{id: string, title: string, desc: string, icon: Function}>} props.items
 */
export default function ChallengesWeSolveSection({
  id = "challenges-we-solve",
  eyebrow,
  title,
  titleAccent,
  image,
  badge,
  items = [],
}) {
  return (
    <section id={id} className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
        {/* ── Heading ── */}
        <motion.div {...fadeUp} transition={{ duration: 0.7, ease: EASE }} className="max-w-2xl">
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

        {/* ── Photo + connected icon list ── */}
        <div className="mt-12 sm:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20 items-center">
          {/* Left: photo with a floating stat card, echoing the "kit + step list" layout */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
            className="relative lg:sticky lg:top-24 lg:max-w-[88%] xl:max-w-[85%]"
          >
            <div className="relative aspect-[4/5] sm:aspect-[4/5] lg:aspect-[3/4] xl:aspect-[3/2.7] w-full overflow-hidden rounded-3xl bg-zinc-100">
              <img src={image} alt="" className="h-full w-full object-cover object-center" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-transparent" />
            </div>

            {badge && (
              <div className="absolute -bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-[calc(100%-3rem)] max-w-[320px] rounded-2xl bg-[var(--theme-black,#09090b)] p-4 sm:p-5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.45)]">
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#ff9d31]">
                    <CheckCircle2 className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0 flex-1 text-right">
                    <p className="font-urbanist font-bold text-sm text-white leading-snug">{badge.label}</p>
                    <p className="mt-0.5 text-xs text-zinc-400 leading-snug">{badge.sub}</p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right: vertical list, each row an icon box + copy, joined by a connecting line
              that draws downward as the rows load in one by one. */}
          <div className="relative mt-8 lg:mt-0">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
              style={{ transformOrigin: "top" }}
              className="absolute left-[19px] top-2 bottom-2 w-px bg-zinc-200"
              aria-hidden="true"
            />

            <div className="flex flex-col">
              {items.map((item, index) => {
                const Icon = getIcon(item.icon);
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.55, ease: EASE, delay: 0.1 * index }}
                    whileHover="hover"
                    className="group relative flex items-start gap-4 sm:gap-5 pb-7 sm:pb-8 last:pb-0"
                  >
                    <motion.span
                      variants={{ hover: { scale: 1.12 } }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-[#ff9d31]/12 text-[#c2691a] transition-colors duration-300 group-hover:bg-[#ff9d31] group-hover:text-white group-hover:shadow-[0_8px_20px_-6px_rgba(255,157,49,0.6)]"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </motion.span>

                    <div className="min-w-0 flex-1 flex items-start justify-between gap-3 pt-0.5">
                      <motion.div
                        variants={{ hover: { x: 4 } }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="min-w-0"
                      >
                        <h3 className="font-urbanist font-bold text-[15px] sm:text-base lg:text-[17px] leading-snug text-zinc-900">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[13px] sm:text-sm leading-relaxed text-zinc-500">{item.desc}</p>
                      </motion.div>

                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-zinc-300 transition-all duration-300 group-hover:text-[#ff9d31] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
