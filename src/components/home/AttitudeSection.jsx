import React from "react";
import { BuzzworthySectionTag } from "../common/BuzzworthyElements";

const ATTITUDE_RULES = [
  {
    num: "RULE NO.1",
    title: "DISCIPLINE",
    align: "self-start",
    desc: "At our core, we are a team of disciplined professionals who are passionate about our craft. Our process is thorough, ensuring that we create work that is not only buzzworthy, but also surpasses your expectations.",
  },
  {
    num: "RULE NO.2",
    title: "TRUST",
    align: "self-end mt-24 sm:mt-32",
    desc: "Trust is essential in our client relationships. As experts in our field, we always strive to make the best decisions for your brand. We kindly ask you to place your trust in our process and unwavering dedication to your success.",
  },
  {
    num: "RULE NO.3",
    title: "PASSION",
    align: "self-center mt-10 sm:mt-14",
    desc: "Our passion for what we do is evident in what we create. We pour all of our creativity and expertise into each project, ensuring that the end result is a unique and valuable website that exceeds your expectations.",
  },
  {
    num: "RULE NO.4",
    title: "DEVOTION",
    align: "self-start",
    desc: "We are devoted to our clients and to delivering our best work. Our commitment to perfection means that we won't stop until you are raving about us to everyone you know.",
  },
  {
    num: "RULE NO.5",
    title: "PROMISE",
    align: "self-center mt-10 sm:mt-14",
    desc: "We understand that redesigning your entire brand or website can be a daunting change. Our promise to you is that we will always strive to make you happy and satisfied with our work.",
  },
];

/**
 * Buzzworthy Studio Exact Re-creation: #attitude (Principles Section)
 * Features pinned horizontal scroll choreography:
 * 1. Stationary 'attitude' watermark in background with scrubbed white-to-red color wipe
 * 2. Cards start offscreen to the right and glide across one-by-one upon scrolling
 * 3. Interactive live rule counter, step indicator, and bottom progress bar
 */
export default function AttitudeSection() {
  return (
    <section
      id="attitude"
      data-pinned-story
      className="relative w-full h-screen min-h-[660px] max-h-[960px] bg-[#09090b] text-white select-none border-t border-white/10 flex flex-col justify-center px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      {/* ── 1. Top Bar: Section Tag, Step Narrative & Active Rule Counter ── */}
      <div className="absolute top-8 left-6 sm:left-10 lg:left-14 right-6 sm:right-10 lg:right-14 z-20 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-4">
          <BuzzworthySectionTag label="Attitude & Principles" />
          <span
            data-story-step-text
            className="hidden sm:inline-block text-[11px] font-mono tracking-[0.2em] uppercase text-zinc-400 font-bold"
          >
            EXPLORING RULE 01
          </span>
        </div>
        <div
          data-story-counter-active
          className="text-xs sm:text-sm font-mono tracking-[0.2em] text-white/80 font-bold uppercase"
        >
          01 / 05
        </div>
      </div>

      {/* ── 2. Giant Stationary Background Text: ONLY 'attitude' with White-to-Red Color Wipe ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0 px-4">
        <div className="relative font-buzzworthy text-[28vw] lg:text-[23vw] leading-none tracking-tight uppercase select-none text-center">
          
          {/* Base Layer: White text (stationary, no scroll translation) */}
          <span className="text-white/20 select-none block tracking-tight">
            attitude
          </span>

          {/* Overlay Layer: Vibrant Red text revealed via scrubbed clip-path */}
          <span
            data-attitude-fill
            className="absolute inset-0 text-[#ef4444] select-none block tracking-tight"
            style={{ clipPath: "inset(0 100% 0 0)" }}
          >
            attitude
          </span>

        </div>
      </div>

      {/* ── 3. Center: Horizontal Sliding Staggered Cards Rail (Enters from right edge) ── */}
      <div className="relative z-10 w-full overflow-visible my-auto py-4 flex items-center min-h-[500px]">
        <div
          data-cards-rail
          className="flex items-center gap-8 sm:gap-12 lg:gap-16 will-change-transform cursor-grab active:cursor-grabbing pl-2 sm:pl-6 pr-24"
          data-cursor="drag"
        >
          {ATTITUDE_RULES.map((rule) => (
            <article
              key={rule.num}
              data-rule-card
              className={`shrink-0 w-[85vw] sm:w-[420px] md:w-[460px] lg:w-[480px] rounded-[18px] sm:rounded-[22px] p-7 sm:p-9 lg:p-10 bg-[#141418] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:border-white/30 ${rule.align}`}
            >
              <div>
                <div className="mb-4">
                  <BuzzworthySectionTag label={rule.num} />
                </div>

                {/* Massive Condensed Headline */}
                <h4 className="font-buzzworthy text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-none mb-6">
                  {rule.title}
                </h4>
              </div>

              {/* Card Body: Description Text */}
              <div className="pt-5 border-t border-white/10">
                <p className="text-zinc-300 text-xs sm:text-sm lg:text-[14.5px] leading-relaxed font-normal">
                  {rule.desc}
                </p>
              </div>
            </article>
          ))}

          {/* ── 4. Buzzworthy Exact Geometric Polyline Wireframe SVG Shape ── */}
          <div className="shrink-0 flex items-center justify-center pl-8 pr-16 select-none opacity-40 hover:opacity-100 transition-opacity">
            <svg
              className="w-64 h-56"
              viewBox="0 0 256 218"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.5"
            >
              <polyline
                vectorEffect="non-scaling-stroke"
                points="0 0 0 34.9 31.9 54 63.8 34.9 95.8 54 95.8 88.9 127.5 108.5 159.6 88.9"
              />
              <polyline
                vectorEffect="non-scaling-stroke"
                points="95.8 88.9 63.8 108 63.8 142.9 32 162"
              />
              <polyline
                vectorEffect="non-scaling-stroke"
                points="63.9 142.9 95.8 162 127.5 142.9 160 162 159.6 197 127.7 216.1"
              />
              <polyline
                vectorEffect="non-scaling-stroke"
                points="160 162 191.4 142.9 223.6 162.1 254.8 142.9"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ── 5. Bottom Rail Progress Bar ── */}
      <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-10 lg:left-14 right-6 sm:right-10 lg:right-14 z-20 pointer-events-none">
        <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            data-story-progress-bar
            className="h-full bg-gradient-to-r from-white via-[#ef4444] to-[#ef4444] w-full origin-left"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}
