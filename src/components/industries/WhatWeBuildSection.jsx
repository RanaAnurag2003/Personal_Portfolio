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

// "What we build" section for industry pages. White background with cream
// pills, matching the site's two-tone (white / #f7f4ee) palette used across
// the rest of the industry page sections.

const EASE = [0.16, 1, 0.3, 1];

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

/**
 * @param {object} props
 * @param {string} props.id
 * @param {string} props.eyebrow
 * @param {string} props.title        heading, plain part
 * @param {string} props.titleAccent  heading, gradient part
 * @param {Array<{label: string, icon: Function}>} props.items
 */
export default function WhatWeBuildSection({
  id = "what-we-build",
  eyebrow,
  title,
  titleAccent,
  items = [],
}) {
  return (
    <section id={id} className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
        {/* ── Heading ── */}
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

        {/* ── Flat grid of what-we-build pills ── */}
        <div className="mt-10 sm:mt-12 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {items.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <motion.div
                key={item.label}
                {...fadeUp}
                transition={{ duration: 0.5, ease: EASE, delay: 0.05 * i }}
                className="flex min-h-[84px] sm:min-h-[92px] items-center gap-3.5 rounded-2xl bg-[#f7f4ee] px-5 sm:px-6 transition-colors duration-300 hover:bg-[#efe9db]"
              >
                {Icon && (
                  <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-[#ff9d31]/15 text-[#c2691a]">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                )}
                <span className="font-urbanist font-semibold text-[14px] sm:text-[15px] text-zinc-800 leading-snug">
                  {item.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
