import React, { useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useScroll, useSpring } from "motion/react";

const EASE = [0.16, 1, 0.3, 1];

// Copy is verbatim from the brief. For 2019 the closing sentence is promoted to
// the title so every milestone reads the same way: year, label, title, detail.
const MILESTONES = [
  {
    id: "story-2019",
    year: "2019",
    kicker: "Founded",
    title: "Bootstrapped, four people, one room in Sector 63, Noida.",
    body: "Founded by Shreshtha Gupta after seven years at LTIMindtree and Bain & Company. First hire: a senior engineer she'd worked with on a Bain project. First client: a D2C beauty brand that needed a Shopify Plus store.",
  },
  {
    id: "story-2021",
    year: "2021",
    kicker: "Decision one",
    title: "No juniors on client accounts.",
    body: "A lot of agencies scale by putting seniors on sales calls and juniors on the actual work. We decided not to. Every engagement has a senior owning delivery. It caps our growth rate. It's the reason our retention is 92%.",
  },
  {
    id: "story-2023",
    year: "2023",
    kicker: "Decision two",
    title: "Publish everything.",
    body: "Rates, engagement models, process, pricing. Almost no dev shop does this. It cost us some deals (the ones where the buyer was shopping for the cheapest number). It won us the deals where the buyer valued clarity over positioning.",
  },
  {
    id: "story-2025",
    year: "2025",
    kicker: "Decision three",
    title: "No VC.",
    body: "Raised offers three times. Turned them all down. Growth is slower, decisions are ours, and we still take on projects because they're interesting — not because they hit ARR targets.",
  },
];

export default function OurStorySection({ data }) {
  const railRef = useRef(null);
  const [active, setActive] = useState(0);

  const story = data || {};
  const eyebrow = story.eyebrow || "Our story";
  const titlePrefix = story.titlePrefix !== undefined ? story.titlePrefix : "Seven years,";
  const titleHighlight = story.titleHighlight || "three decisions";
  const titleSuffix = story.titleSuffix !== undefined ? story.titleSuffix : "that shaped everything.";
  const milestones = story.milestones && story.milestones.length > 0 ? story.milestones : MILESTONES;

  // The rail fills in as the timeline scrolls past the middle of the screen.
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 60%", "end 60%"],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  // Which milestone is "current": whichever one crosses a thin band across the
  // middle of the viewport. Kept separate from the entrance animations, which
  // only fire once, so this keeps tracking when scrolling back up as well.
  useEffect(() => {
    const items = milestones.map((m) => document.getElementById(m.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = milestones.findIndex((m) => m.id === entry.target.id);
          if (index >= 0) setActive(index);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [milestones]);

  const jumpTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* overflow-x-clip, not overflow-hidden: hidden would make the section a
          scroll container and silently disable the sticky left column. */}
      <section
        id="our-story"
        className="relative w-full bg-[#f7f4ee] py-16 sm:py-20 lg:py-24 font-montserrat"
      >
        <div className="mx-auto max-w-8xl px-4 sm:px-8 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20 items-start">
            {/* ── Left: pinned heading + year index ── */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 xl:top-32 self-start z-10">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" aria-hidden="true" />
                  <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                    {eyebrow}
                  </p>
                </div>

                <h2 className="mt-3 uppercase pb-1 font-urbanist font-bold max-w-md text-2xl sm:text-3xl lg:text-[38px] leading-[44px] tracking-normal text-[var(--theme-black,#09090b)]">
                  {titlePrefix}{" "}
                  <span className="brand-gradient-text">{titleHighlight}</span>{" "}
                  {titleSuffix}
                </h2>
              </motion.div>

              {/* Year index: tracks the milestone in view; click to jump to it */}
              <nav aria-label="Our story timeline" className="mt-10 hidden lg:block">
                <ol className="flex flex-col gap-1">
                  {milestones.map((m, i) => {
                    const isActive = i === active;
                    return (
                      <li key={m.id}>
                        <button
                          type="button"
                          onClick={() => jumpTo(m.id)}
                          aria-current={isActive ? "step" : undefined}
                          className="group flex w-full items-center gap-4 py-2 text-left cursor-pointer"
                        >
                          <span
                            className={`h-px transition-all duration-500 ${
                              isActive
                                ? "w-10 bg-[#ff9d31]"
                                : "w-5 bg-black/20 group-hover:w-8 group-hover:bg-black/40"
                            }`}
                          />
                          <span
                            className={`font-urbanist font-bold tabular-nums transition-all duration-500 ${
                              isActive
                                ? "text-2xl brand-gradient-text"
                                : "text-base text-zinc-400 group-hover:text-zinc-700"
                            }`}
                          >
                            {m.year}
                          </span>
                          <span
                            className={`text-[11px] font-semibold uppercase tracking-[0.14em] font-montserrat transition-colors duration-500 ${
                              isActive ? "text-zinc-700 font-bold" : "text-zinc-400"
                            }`}
                          >
                            {m.kicker}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </div>

            {/* ── Right: timeline ── */}
            <div className="lg:col-span-7">
              <ol ref={railRef} className="relative ml-2 sm:ml-3">
                {/* Rail: faint track, plus a gradient fill driven by scroll */}
                <div
                  className="absolute left-0 top-3 bottom-3 w-px -translate-x-1/2 bg-black/10"
                  aria-hidden="true"
                />
                <motion.div
                  style={{ scaleY: fill }}
                  className="absolute left-0 top-3 bottom-3 w-[2px] -translate-x-1/2 origin-top brand-gradient"
                  aria-hidden="true"
                />

                {milestones.map((m, i) => (
                  <motion.li
                    key={m.id}
                    id={m.id}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.7, ease: EASE }}
                    className="group relative pl-8 sm:pl-12 pb-14 sm:pb-20 last:pb-0 font-montserrat"
                  >
                    {/* Dot on the rail; lights up once its milestone is reached */}
                    <span
                      className="absolute left-0 top-3 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-[#f7f4ee]"
                      aria-hidden="true"
                    >
                      <motion.span
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 1 }}
                        transition={{ duration: 0.5, ease: EASE }}
                        className={`h-3 w-3 rounded-full transition-shadow duration-500 ${
                          i <= active
                            ? "brand-gradient shadow-[0_0_0_5px_rgba(244,120,75,0.15)]"
                            : "bg-zinc-300"
                        }`}
                      />
                    </span>

                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="font-urbanist font-bold tabular-nums text-4xl sm:text-5xl lg:text-[56px] leading-none text-transparent [-webkit-text-stroke:1px_#ff9d31] sm:[-webkit-text-stroke-width:1.5px] lg:[-webkit-text-stroke-width:2px] transition-colors duration-300 group-hover:text-[#ff9d31]">
                        {m.year}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-500 font-montserrat">
                        {m.kicker}
                      </span>
                    </div>

                    <h3 className="mt-4 max-w-xl font-urbanist font-bold text-lg sm:text-xl lg:text-[22px] leading-snug text-[var(--theme-black,#09090b)]">
                      {m.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm sm:text-[15px] leading-relaxed text-zinc-600 font-montserrat font-normal">
                      {m.body}
                    </p>
                  </motion.li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
