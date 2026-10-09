import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function SolutionDeliveryTimeline({
  badge = "DELIVERY TIMELINE",
  titlePrefix = "Six to eight weeks from kickoff to",
  titleHighlight = "first order",
  steps = []
}) {
  const railRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  // Scroll Progress Fill Line (Exact match to HireReactDeveloperPage)
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 60%", "end 60%"],
  });

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  // Track active step on scroll using IntersectionObserver (-45% 0px -45% 0px)
  useEffect(() => {
    if (!steps || steps.length === 0) return;

    const elements = steps
      .map((s) => document.getElementById(`timeline-step-${s.number}`))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = steps.findIndex(
            (s) => `timeline-step-${s.number}` === entry.target.id
          );
          if (index >= 0) setActiveStep(index);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [steps]);

  // Jump to step on navigation click
  const jumpToStep = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="relative overflow-x-clip w-full bg-[#f7f4ee] pt-20 sm:pt-28 lg:pt-32 pb-24 sm:pb-36 lg:pb-40 text-zinc-950 border-0">
      
      {/* ── Top Inverted Curve Cut (Matching FAQ Section Depth Curve) ── */}
      <div className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 z-20 w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] pointer-events-none">
        {/* Left Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -left-[19.5px] top-0 z-10 text-white"
        >
          <path d="M 20 20 L 20 0 L 0 0 C 11.046 0 20 11.046 20 20 Z" fill="currentColor" />
        </svg>

        {/* Right Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -right-[19.5px] top-0 z-10 text-white"
        >
          <path d="M 0 0 L 20 0 C 8.954 0 0 8.954 0 20 Z" fill="currentColor" />
        </svg>

        {/* Central Cutout Body */}
        <div
          className="w-full h-[54px] bg-white"
          style={{
            borderBottomLeftRadius: "16px",
            borderBottomRightRadius: "16px",
          }}
        />
      </div>

      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-20">
          
          {/* ── Left Column: Sticky Pinned Header + Step Nav ── */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 xl:top-32">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7 }}
              >
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#ff9d31] animate-pulse" aria-hidden="true" />
                  <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
                    {badge}
                  </p>
                </div>

                <h2 className="mt-2 font-urbanist font-bold uppercase text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal">
                  {titlePrefix}
                  <br />
                  <span className="brand-gradient-text inline-block">
                    {titleHighlight}.
                  </span>
                </h2>
              </motion.div>

              {/* Step Navigation Bar (Sticky Left Nav) */}
              <nav aria-label="Delivery timeline steps" className="mt-6 sm:mt-8 hidden lg:block">
                <ol className="flex flex-col gap-0.5">
                  {steps.map((step, i) => {
                    const isActive = i === activeStep;
                    return (
                      <li key={step.number}>
                        <button
                          type="button"
                          onClick={() => jumpToStep(`timeline-step-${step.number}`)}
                          aria-current={isActive ? "step" : undefined}
                          className="group flex w-full items-center gap-3.5 py-1.5 text-left cursor-pointer"
                        >
                          <span
                            className={`h-px transition-all duration-500 ${
                              isActive
                                ? "w-8 bg-[#ff9d31]"
                                : "w-4 bg-black/20 group-hover:w-6 group-hover:bg-black/40"
                            }`}
                          />
                          <span
                            className={`font-urbanist font-bold tabular-nums transition-all duration-500 ${
                              isActive
                                ? "text-xl brand-gradient-text scale-105"
                                : "text-sm text-zinc-400 group-hover:text-zinc-700"
                            }`}
                          >
                            {step.number}
                          </span>
                          <span
                            className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-500 ${
                              isActive ? "text-zinc-950 font-bold" : "text-zinc-400"
                            }`}
                          >
                            {step.label || step.title}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </div>
          </div>

          {/* ── Right Column: Timeline Rail & Milestone Cards ── */}
          <div className="lg:col-span-7">
            <ol ref={railRef} className="relative ml-2 sm:ml-3">
              {/* Timeline Track Rail */}
              <div
                className="absolute left-0 top-3 bottom-3 w-px -translate-x-1/2 bg-black/10"
                aria-hidden="true"
              />
              <motion.div
                style={{ scaleY: springProgress }}
                className="absolute left-0 top-3 bottom-3 w-[2px] -translate-x-1/2 origin-top brand-gradient"
                aria-hidden="true"
              />

              {steps.map((step, i) => (
                <motion.li
                  key={step.number}
                  id={`timeline-step-${step.number}`}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.7 }}
                  className="group relative pl-8 sm:pl-12 pb-16 sm:pb-24 last:pb-48 sm:last:pb-64 lg:last:pb-80"
                >
                  {/* Rail Node Dot */}
                  <span
                    className="absolute left-0 top-3 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full bg-[#f7f4ee]"
                    aria-hidden="true"
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 1 }}
                      transition={{ duration: 0.5 }}
                      className={`h-3 w-3 rounded-full transition-shadow duration-500 ${
                        i <= activeStep
                          ? "bg-[#ff9d31] shadow-[0_0_0_5px_rgba(244,120,75,0.15)]"
                          : "bg-zinc-300"
                      }`}
                    />
                  </span>

                  {/* Step Outlined Number & Duration Badge */}
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span className="font-urbanist font-bold tabular-nums text-4xl sm:text-5xl lg:text-[56px] leading-none text-transparent [-webkit-text-stroke:1.5px_#ff9d31] transition-colors duration-300 group-hover:text-[#ff9d31]">
                      {step.number}
                    </span>
                    {step.duration && (
                      <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff9d31] bg-amber-500/10 px-2.5 py-0.5 rounded-full">
                        {step.duration}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="mt-4 max-w-xl font-urbanist font-bold text-xl sm:text-2xl lg:text-[26px] leading-snug text-zinc-950">
                    {step.title}
                  </h3>

                  <p className="mt-3 max-w-xl text-[14px] leading-[24px] text-zinc-600 font-normal font-montserrat">
                    {step.description}
                  </p>

                  {/* Details Bullet List */}
                  {step.details && step.details.length > 0 && (
                    <ul className="mt-5 space-y-3 max-w-xl">
                      {step.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ff9d31] shrink-0 mt-2" />
                          <span className="text-[14px] leading-[24px] font-normal text-zinc-700 font-montserrat">
                            {detail}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* ── Bottom Inverted Curve Cut (Matching FAQ Section Depth Curve) ── */}
      <div className="hidden lg:block absolute left-1/2 bottom-0 -translate-x-1/2 z-20 w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] pointer-events-none">
        {/* Left Bottom Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -left-[19.5px] bottom-0 z-10 text-white"
        >
          <path d="M 20 20 L 0 20 C 11.046 20 20 11.046 20 0 Z" fill="currentColor" />
        </svg>

        {/* Right Bottom Inverted Corner SVG */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute -right-[19.5px] bottom-0 z-10 text-white"
        >
          <path d="M 0 20 L 20 20 C 8.954 20 0 11.046 0 0 Z" fill="currentColor" />
        </svg>

        {/* Central White Cutout Body at Bottom */}
        <div
          className="w-full h-[54px] bg-white"
          style={{
            borderTopLeftRadius: "16px",
            borderTopRightRadius: "16px",
          }}
        />
      </div>
    </section>
  );
}
