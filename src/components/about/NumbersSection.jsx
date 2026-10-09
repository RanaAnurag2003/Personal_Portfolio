import React, { useEffect, useRef } from "react";
import {
  animate,
  motion,
  MotionConfig,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

// A sparse, tiled field of faint stars, echoing the dots in the home header.
// Each tile is large and irregular so the repeat isn't noticeable.
const STARS = [
  "radial-gradient(1px 1px at 40px 60px, rgba(255,255,255,0.55), transparent)",
  "radial-gradient(1px 1px at 180px 30px, rgba(255,255,255,0.35), transparent)",
  "radial-gradient(1.5px 1.5px at 300px 140px, rgba(255,255,255,0.45), transparent)",
  "radial-gradient(1px 1px at 90px 250px, rgba(255,255,255,0.3), transparent)",
  "radial-gradient(1px 1px at 360px 320px, rgba(255,255,255,0.4), transparent)",
  "radial-gradient(1.5px 1.5px at 230px 380px, rgba(255,255,255,0.3), transparent)",
].join(", ");

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

// Counts from 0 up to `to` every time the section is reached. It starts once
// the number is mostly on screen, and only re-arms (resets to 0) after it has
// gone completely off screen, so nudging the page while it is showing never
// restarts it, and the reset itself is never seen. The digits are driven by a
// MotionValue, so they update without re-rendering the card on every frame.
// An invisible copy of the final value reserves the width, so the card never
// reflows while the digits change. With reduced motion it shows the final
// value straight away. `group` adds thousands separators (off for years).
function CountUp({ to, suffix = "", group = true, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const mostlyVisible = useInView(ref, { amount: 0.6 });
  const anyVisible = useInView(ref, { amount: 0 });
  const count = useMotionValue(reduce ? to : 0);
  const controls = useRef(null);

  const format = (n) => `${group ? n.toLocaleString("en-US") : n}${suffix}`;
  const text = useTransform(count, (v) => format(Math.round(v)));

  // Start counting when mostly visible, from a reset (0) state only.
  useEffect(() => {
    if (reduce) {
      count.set(to);
      return;
    }
    if (mostlyVisible && count.get() === 0 && !controls.current) {
      controls.current = animate(count, to, {
        duration: 1.8,
        ease: EASE,
        onComplete: () => {
          controls.current = null;
        },
      });
    }
  }, [mostlyVisible, reduce, to, count]);

  // Fully off screen: stop and reset, so the next visit counts up again.
  useEffect(() => {
    if (reduce || anyVisible) return;
    controls.current?.stop();
    controls.current = null;
    count.set(0);
  }, [anyVisible, reduce, count]);

  useEffect(() => () => controls.current?.stop(), []);

  return (
    <span ref={ref} className="relative inline-block whitespace-nowrap">
      <span className="invisible" aria-hidden="true">
        {format(to)}
      </span>
      <motion.span className={`absolute inset-0 ${className}`} aria-hidden="true">
        {text}
      </motion.span>
      <span className="sr-only">{format(to)}</span>
    </span>
  );
}

// Layered waves behind the cards: filled swells along the bottom and a band of
// thin contour lines through the middle, in the header's cyan and blue. Paths
// run past both edges so the slow drift never exposes an end. Strokes stay 1px
// however far the SVG is scaled. MotionConfig above turns the drift off for
// visitors who prefer reduced motion.
const WAVE_LINES = [0, 1, 2, 3, 4, 5];

function Waves() {
  return (
    <svg
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="numbers-wave-fill-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="numbers-wave-fill-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#030712" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="numbers-wave-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0" />
          <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Contour lines */}
      <motion.g
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        fill="none"
        stroke="url(#numbers-wave-line)"
        strokeWidth="1"
      >
        {WAVE_LINES.map((i) => {
          const o = i * 34;
          return (
            <path
              key={i}
              d={`M -120 ${300 + o} C 240 ${220 + o}, 520 ${420 + o}, 760 ${340 + o} S 1240 ${250 + o}, 1560 ${330 + o}`}
              opacity={1 - i * 0.12}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </motion.g>

      {/* Filled swells along the bottom, drifting in opposite directions */}
      <motion.path
        animate={{ x: [0, -40, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        d="M -120 610 C 220 540, 520 700, 860 630 S 1340 560, 1560 620 L 1560 800 L -120 800 Z"
        fill="url(#numbers-wave-fill-a)"
      />
      <motion.path
        animate={{ x: [0, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        d="M -120 680 C 300 620, 620 760, 980 690 S 1380 640, 1560 700 L 1560 800 L -120 800 Z"
        fill="url(#numbers-wave-fill-b)"
      />
    </svg>
  );
}

const CARD = "rounded-2xl card-gradient shadow-[0_18px_50px_-24px_rgba(0,0,0,0.55)]";
const LABEL = "font-montserrat font-semibold text-zinc-800 leading-snug";
const BIG = "font-urbanist font-bold leading-[0.9] tracking-tight";

export default function NumbersSection({ data }) {
  const numbersData = data || {};
  const eyebrow = numbersData.eyebrow || "By the numbers";
  const titlePrefix = numbersData.titlePrefix !== undefined ? numbersData.titlePrefix : "Probey by";
  const titleHighlight = numbersData.titleHighlight || "the count";
  const titleSuffix = numbersData.titleSuffix !== undefined ? numbersData.titleSuffix : ".";

  const statsMap = {};
  if (numbersData.stats && Array.isArray(numbersData.stats)) {
    numbersData.stats.forEach((s) => {
      if (s.key) statsMap[s.key] = s;
    });
  }

  const foundedStat = statsMap.founded || { label: "Founded", value: 2019, group: false };
  const retentionStat = statsMap.retention || { label: "Client retention", value: 92, suffix: "%" };
  const specialistsStat = statsMap.specialists || { label: "Specialists", value: 320, suffix: "+" };
  const projectsStat = statsMap.projects || { label: "Projects shipped", value: 1800, suffix: "+" };
  const countriesStat = statsMap.countries || { label: "Countries served", value: 30, suffix: "+" };
  const officesStat = statsMap.offices || { label: "Offices", value: 6 };

  return (
    <MotionConfig reducedMotion="user">
      {/* One screen tall. White gutter around the rounded box, matching the
          About header: 32px top and bottom at lg, 24px at xl. The card-grid
          height below subtracts exactly those gutters. On phones and tablets
          the stacked cards need more room, so the section can grow past one
          screen there. */}
      <section
        id="by-the-numbers"
        className="relative flex min-h-svh w-full bg-white px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8 xl:px-6 xl:py-6 font-montserrat"
      >
        <div className="relative flex flex-1 flex-col justify-start overflow-hidden rounded-3xl bg-[#030712] pt-16 sm:pt-20 lg:pt-24 pb-14 sm:pb-16 lg:pb-[clamp(1.5rem,6vh,4rem)]">
          {/* ── Background: the home header's deep-space treatment, plus waves ── */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            {/* Soft cyan glow, right */}
            <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[650px] h-[650px] bg-cyan-500/10 rounded-full blur-[140px]" />
            {/* Blue depth glow, lower left */}
            <div className="absolute bottom-10 left-[15%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[160px]" />
            {/* Faint horizontal light streak */}
            <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent" />
            <Waves />
            {/* Faint stars */}
            <div
              className="absolute inset-0 opacity-60"
              style={{ backgroundImage: STARS, backgroundSize: "420px 420px" }}
            />
          </div>

          <div className="relative z-10 mx-auto w-full max-w-8xl px-4 sm:px-8 lg:px-14">
            {/* ── Header ── */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                  {eyebrow}
                </p>
              </div>
              <h2 className="mt-3 uppercase pb-1 font-urbanist font-bold text-white text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal">
                {titlePrefix}{" "}
                <span className="brand-gradient-text">{titleHighlight}</span>
                {titleSuffix}
              </h2>
            </motion.div>

            {/* ── Card grid ──
                lg+: the grid is 62% of the dark box's height (viewport minus the
                section's top and bottom gutters), with a floor for very short
                screens. Three columns (2 : 2 : 1): column one is a tall card over
                a short one (3 : 1), column two a short card over a tall one
                (1 : 2), column three one tall card. Below lg the column wrappers
                become `display: contents`, so the cards flow into a simple one-
                or two-column grid instead. */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={gridVariants}
              className="mt-8 sm:mt-10 lg:mt-[clamp(1.5rem,5vh,3rem)] grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-[2fr_2fr_1fr] lg:h-[calc((100svh_-_64px)_*_0.62)] xl:h-[calc((100svh_-_620px)_*_0.62)] lg:min-h-[310px] xl:gap-6"
            >
              {/* Column one */}
              <div className="contents lg:flex lg:flex-col lg:gap-5 xl:gap-6">
                {/* Tall: label top-left, year bottom-right */}
                <motion.div
                  variants={cardVariants}
                  className={`${CARD} sm:col-span-2 lg:flex-[3_1_0%] min-h-[180px] sm:min-h-[200px] lg:min-h-0 flex flex-col justify-between p-6 xl:p-7`}
                >
                  <p className={`${LABEL} text-xl sm:text-2xl max-w-[10ch]`}>{foundedStat.label}</p>
                  <p className={`${BIG} self-end text-[clamp(3.5rem,8vw,7.5rem)]`}>
                    <CountUp to={Number(foundedStat.value) || 2019} group={foundedStat.group !== false} suffix={foundedStat.suffix || ""} className="brand-gradient-text" />
                  </p>
                </motion.div>

                {/* Short: number left, label right */}
                <motion.div
                  variants={cardVariants}
                  className={`${CARD} lg:flex-[1_1_0%] flex items-center justify-between gap-4 px-6 py-5 xl:px-7`}
                >
                  <p className={`${BIG} text-4xl xl:text-[44px]`}>
                    <CountUp to={Number(retentionStat.value) || 92} suffix={retentionStat.suffix || "%"} group={retentionStat.group !== false} className="brand-gradient-text" />
                  </p>
                  <p className={`${LABEL} text-base sm:text-lg xl:text-xl text-right`}>{retentionStat.label}</p>
                </motion.div>
              </div>

              {/* Column two */}
              <div className="contents lg:flex lg:flex-col lg:gap-5 xl:gap-6">
                {/* Short: number then label beside it */}
                <motion.div
                  variants={cardVariants}
                  className={`${CARD} lg:flex-[1_1_0%] flex items-center gap-4 sm:gap-5 px-6 py-5 xl:px-7`}
                >
                  <p className={`${BIG} text-4xl xl:text-[44px]`}>
                    <CountUp to={Number(specialistsStat.value) || 320} suffix={specialistsStat.suffix || "+"} group={specialistsStat.group !== false} className="brand-gradient-text" />
                  </p>
                  <p className={`${LABEL} text-base sm:text-lg xl:text-xl`}>{specialistsStat.label}</p>
                </motion.div>

                {/* Tall: big number top-left, label bottom-left */}
                <motion.div
                  variants={cardVariants}
                  className={`${CARD} sm:col-span-2 lg:flex-[2_1_0%] min-h-[160px] sm:min-h-[180px] lg:min-h-0 flex flex-col justify-between gap-5 p-6 xl:p-7`}
                >
                  <p className={`${BIG} self-end text-[clamp(3rem,6vw,6.5rem)] `}>
                    <CountUp to={Number(projectsStat.value) || 1800} suffix={projectsStat.suffix || "+"} group={projectsStat.group !== false} className="brand-gradient-text " />
                  </p>
                  <p className={`${LABEL} text-xl sm:text-2xl`}>{projectsStat.label}</p>
                </motion.div>
              </div>

              {/* Column three: one tall card carrying two figures */}
              <motion.div
                variants={cardVariants}
                className={`${CARD} sm:col-span-2 lg:col-span-1 flex flex-col sm:flex-row lg:flex-col justify-between gap-6 p-6 xl:p-7`}
              >
                <div className="flex-1">
                  <p className={`${BIG} text-5xl`}>
                    <CountUp to={Number(countriesStat.value) || 30} suffix={countriesStat.suffix || "+"} group={countriesStat.group !== false} className="brand-gradient-text" />
                  </p>
                  <p className={`${LABEL} mt-3 text-lg xl:text-xl`}>{countriesStat.label}</p>
                </div>

                <div className="flex-1 flex flex-col justify-end border-t sm:border-t-0 sm:border-l lg:border-l-0 lg:border-t border-black/10 pt-6 sm:pt-0 sm:pl-6 lg:pl-0 lg:pt-6">
                  <p className={`${BIG} text-5xl`}>
                    <CountUp to={Number(officesStat.value) || 6} suffix={officesStat.suffix || ""} group={officesStat.group !== false} className="brand-gradient-text" />
                  </p>
                  <p className={`${LABEL} mt-3 text-lg xl:text-xl`}>{officesStat.label}</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
