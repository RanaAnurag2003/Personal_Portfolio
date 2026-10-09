import React from "react";
import { motion, MotionConfig } from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

const VALUES = [
  {
    n: "01",
    title: "Craft over speed.",
    body: "You can always ship faster by cutting corners. We won't. If a project needs another week to be right, we take the week.",
  },
  {
    n: "02",
    title: "Clients are partners.",
    body: "92% renewal isn't a KPI. It's a description of who we are — a team that stays with the products they built.",
  },
  {
    n: "03",
    title: "Clarity is kindness.",
    body: "Bad news on Monday beats worse news on Friday. Off-schedule? You'll know the day we know. Not the week after.",
  },
  {
    n: "04",
    title: "Boringly reliable.",
    body: "99.94% uptime on production systems. Same engineer for the duration of an engagement. Invoices sent on the same day of every month.",
  },
  {
    n: "05",
    title: "Curious by default.",
    body: "Engineers spend one paid Friday afternoon a month on something outside the current project. That's how our AI practice started.",
  },
  {
    n: "06",
    title: "Rooted in India, proudly global.",
    body: "Headquartered in Noida. Client-facing offices in New York, London, Dubai, Singapore. We take the strengths of both.",
  },
];

export default function ValuesSection({ data }) {
  const valuesData = data || {};
  const eyebrow = valuesData.eyebrow || "What we believe";
  const titlePrefix = valuesData.titlePrefix !== undefined ? valuesData.titlePrefix : "Six principles we've";
  const titleHighlight = valuesData.titleHighlight || "tested in production";
  const titleSuffix = valuesData.titleSuffix !== undefined ? valuesData.titleSuffix : ".";
  const principles = valuesData.principles && valuesData.principles.length > 0 ? valuesData.principles : VALUES;

  return (
    <MotionConfig reducedMotion="user">
      <section id="our-values" className="relative w-full bg-white py-16 sm:py-20 lg:py-24 font-montserrat">
        <div className="mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
          {/* ── Header ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
              <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                {eyebrow}
              </p>
            </div>

            <h2 className="mt-3 uppercase pb-1 font-urbanist font-bold text-[var(--theme-black,#09090b)] text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal">
              {titlePrefix}{" "}
              <span className="brand-gradient-text">{titleHighlight}</span>
              {titleSuffix}
            </h2>
          </motion.div>

          {/* ── Principles: number + title on the left, detail on the right ── */}
          <ol className="mt-10 sm:mt-14 lg:mt-20">
            {principles.map((value, i) => (
              <li key={value.n} className="group relative">
                {/* Divider between rows, drawn in from the left as it scrolls in */}
                {i > 0 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 1 }}
                    transition={{ duration: 1.1, ease: EASE }}
                    className="h-px w-full origin-left bg-black/10"
                    aria-hidden="true"
                  />
                )}

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 lg:gap-16 xl:gap-24 py-7 sm:py-9 lg:py-9 font-montserrat"
                >
                  <h3 className="flex items-baseline gap-3 sm:gap-4 font-urbanist font-bold text-2xl sm:text-3xl lg:text-[32px] leading-tight tracking-tight text-[var(--theme-black,#09090b)]">
                    <span className="shrink-0 tabular-nums font-urbanist text-transparent [-webkit-text-stroke:1px_#ff9d31] sm:[-webkit-text-stroke-width:1.5px] transition-colors duration-300 group-hover:text-[#ff9d31]">
                      {value.n}.
                    </span>
                    <span className="transition-transform duration-800 ease-out group-hover:translate-x-1.5 text-black">
                      {value.title}
                    </span>
                  </h3>

                  <p className="max-w-xl text-sm sm:text-[16px] lg:text-lg text-zinc-600 lg:pt-2 font-montserrat font-normal">
                    {value.body}
                  </p>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </MotionConfig>
  );
}
