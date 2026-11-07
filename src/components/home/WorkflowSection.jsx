import React, { useState } from "react";

const WORKFLOW_STEPS = [
  {
    number: "01",
    title1: "PROJECT",
    title2: "STRATEGY",
    description:
      "Every project is a canvas where we blend creative vision with strategic foresight. From the initial spark of an idea to the final flourish of execution, our seasoned strategists work hand-in-hand with your team to define goals, streamline processes, and chart a course to success.",
  },
  {
    number: "02",
    title1: "DESIGN",
    title2: "& MOTION",
    description:
      "Our team is a collective of artists, visionaries, and technophiles, all dedicated to creating immersive experiences that transcend boundaries. We blend cutting-edge technology with artistic finesse to create visuals that not only captivate but also communicate messages with impact.",
  },
  {
    number: "03",
    title1: "SMOOTH",
    title2: "DEVELOPMENT",
    description:
      "We take pride in our meticulous approach, ensuring every element of your website functions seamlessly. From responsive design that adapts to any device, to smooth navigation that guides users effortlessly, we ensure your visitors are engaged from the very first click.",
  },
  {
    number: "04",
    title1: "POWERFUL",
    title2: "MARKETING",
    description:
      "We're not just marketers; we're storytellers, data analysts, and strategists who thrive on creating connections that drive results. With our arsenal of tools, insights, and creativity, we build campaigns that resonate with your audience and make an impact that lasts.",
  },
  {
    number: "05",
    title1: "ONGOING",
    title2: "SUPPORT",
    description:
      "In the ever-evolving digital landscape, your website isn't a static entity; it's a living, breathing representation of your brand. At Buzzworthy, we understand that consistent, reliable support is essential to ensure your online presence remains dynamic and impactful.",
  },
  {
    number: "06",
    title1: "FUTURE",
    title2: "EVOLUTION",
    description:
      "From immersive user experiences to AI-driven personalization, we're your digital architects for the future. Embracing change is key, and we're here to guide you. With Buzzworthy, it's not just a website; it's an evolution that keeps your brand relevant and remarkable.",
  },
];

/**
 * Buzzworthy Studio Exact Re-creation: Flying Panes (Workflow / Pathway to Success)
 * - Buttery smooth GPU-accelerated cubic-bezier flex expansion
 * - Seamless synchronized crossfade for collapsed and expanded typography
 * - Zero overlap with visibility toggling, visible collapsed titles before hovering
 * - Elevated active card z-index (z-20) and zero bottom section gap
 */
export default function WorkflowSection() {
  const [activePane, setActivePane] = useState(1); // Default to 02 (DESIGN & MOTION) matching reference

  return (
    <section
      id="workflow"
      className="relative w-full bg-transparent text-white pt-10 sm:pt-14 lg:pt-18 pb-0 sm:pb-0 lg:pb-0 px-4 sm:px-8 lg:px-12 select-none overflow-hidden"
    >
      <div className="max-w-[1360px] 2xl:max-w-[1440px] mx-auto">
        {/* ── Section Header: OUR PATHWAY TO SUCCESS (SUCCESS in Red) ── */}
        <div className="flex flex-col mb-6 sm:mb-8">
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-zinc-400 mb-2">
            <span className="w-2.5 h-2.5 rounded-full border border-[#ef4444] flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-[#ef4444]" />
            </span>
            <span>WORKFLOW</span>
          </div>
          <h2 className="font-buzzworthy text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-none">
            OUR PATHWAY TO <span className="text-[#ef4444]">SUCCESS</span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444] inline-block ml-2 mb-0.5" />
          </h2>
        </div>

        {/* ── Buzzworthy Signature Flying Panes Accordion Deck ── */}
        <div className="w-full rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#EEEEF2] flex flex-col lg:flex-row min-h-[420px] lg:h-[500px] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          {WORKFLOW_STEPS.map((step, idx) => {
            const isActive = activePane === idx;
            // Leftmost card has cascading z-index; active card floats above all (z-20)
            const zIndex = WORKFLOW_STEPS.length - idx;

            return (
              <article
                key={step.number}
                onMouseEnter={() => setActivePane(idx)}
                onClick={() => setActivePane(idx)}
                style={{
                  zIndex: isActive ? 20 : zIndex,
                  flex: isActive ? 5.2 : 1,
                  boxShadow: isActive
                    ? "0 20px 45px rgba(0, 0, 0, 0.28), 10px 0 30px -4px rgba(0, 0, 0, 0.18)"
                    : "10px 0 30px -4px rgba(0, 0, 0, 0.18), 3px 0 10px rgba(0, 0, 0, 0.1)",
                }}
                className={`fp-card relative bg-[#EEEEF2] text-[#141418] overflow-hidden cursor-pointer transition-[flex] duration-900 ease-[cubic-bezier(0.19,1,0.22,1)] p-6 sm:p-7 lg:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-black/5 last:border-none will-change-[flex] ${
                  isActive ? "min-h-[340px] lg:min-h-0" : "min-h-[80px] lg:min-h-0"
                }`}
              >
                {/* ── Top Monospace Number Tag with Red Center Dot ── */}
                <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs font-bold tracking-widest text-[#141418] shrink-0 z-20">
                  <span className="w-3 h-3 rounded-full border border-black/30 flex items-center justify-center">
                    <span className="w-1 h-1 rounded-full bg-[#ef4444]" />
                  </span>
                  <span>{step.number}</span>
                </div>

                {/* ── Unified Kinetic Text Content Area (Single h3 and p with GPU uncurling motion) ── */}
                <div className="fp-card-content relative mt-auto z-10 select-none">
                  <h3
                    className={`fp-card-title font-buzzworthy text-2xl sm:text-3xl lg:text-5xl xl:text-[3.25rem] uppercase text-[#141418] leading-[0.88] tracking-tight ${
                      isActive ? "is-active" : "is-collapsed"
                    }`}
                  >
                    {step.title1}
                    <br />
                    {step.title2}
                  </h3>

                  <p
                    className={`fp-card-desc mt-3 sm:mt-5 text-xs sm:text-sm lg:text-[0.92rem] font-sans text-zinc-700 leading-relaxed max-w-xl lg:max-w-[560px] font-normal ${
                      isActive ? "is-active" : "is-collapsed"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
