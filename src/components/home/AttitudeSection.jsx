import React from "react";
import { BuzzworthySectionTag, BuzzworthyLineAnim, BuzzworthyTextReveal } from "../common/BuzzworthyElements";

const ATTITUDE_RULES = [
  {
    num: "RULE NO. 1",
    title: "DISCIPLINE",
    subtitle: "UNCOMPROMISING PRECISION",
    desc: "At our core, every pixel, interaction, and architectural layer is crafted with relentless discipline. Our process is exhaustive, ensuring the end result surpasses world-class standards.",
  },
  {
    num: "RULE NO. 2",
    title: "TRUST",
    subtitle: "COLLABORATIVE ALIGNMENT",
    desc: "Trust is essential in creative partnerships. As masters of digital design and engineering, we make deliberate decisions that protect brand integrity and catapult growth.",
  },
  {
    num: "RULE NO. 3",
    title: "PASSION",
    subtitle: "FLUID MOTION PHYSICS",
    desc: "Our passion is palpable in the kinetic details we craft. We engineer bespoke interfaces that evoke visceral emotion, high engagement, and seamless intuitive flow.",
  },
  {
    num: "RULE NO. 4",
    title: "DEVOTION",
    subtitle: "RELENTLESS PERFECTION",
    desc: "We are devoted to our craft and to delivering our absolute finest work. Our obsession with perfection means we never settle until your audience is raving about your product.",
  },
  {
    num: "RULE NO. 5",
    title: "IMPACT",
    subtitle: "MEASURABLE CONVERSION",
    desc: "A breathtaking digital experience must translate into undeniable market influence. We build digital assets that don't just win awards, but measurably elevate your business valuation.",
  },
];

export default function AttitudeSection() {
  return (
    <div
      data-pinned-story
      className="relative w-full h-screen min-h-[660px] max-h-[960px] bg-[#09090b] text-white select-none border-t border-zinc-800 flex flex-col justify-center px-6 sm:px-10 lg:px-14 overflow-hidden"
    >
      {/* ── 2. Massive Background Sculptural Watermark (attitude) ── */}
      <div className="absolute inset-0 flex items-center justify-start pointer-events-none select-none overflow-hidden pl-4 sm:pl-8 md:pl-12 z-0">
        <span
          data-story-marquee
          className="lowercase font-black tracking-tighter leading-none text-[24vw] lg:text-[21vw] text-[#222226] font-montserrat whitespace-nowrap will-change-transform select-none"
        >
          attitude attitude
        </span>
      </div>

      {/* ── 3. Center: Horizontal Sliding Staggered Cards Rail ── */}
      <div className="relative z-10 w-full overflow-visible my-auto py-2 flex items-center min-h-[480px] sm:min-h-[540px]">
        <div
          data-cards-rail
          className="flex items-start gap-8 sm:gap-12 lg:gap-16 will-change-transform cursor-grab active:cursor-grabbing pl-2 sm:pl-6 pr-20"
          data-cursor="drag"
        >
          {ATTITUDE_RULES.map((rule, idx) => (
            <article
              key={rule.num}
              data-rule-card
              className={`shrink-0 w-[85vw] sm:w-[440px] md:w-[480px] lg:w-[500px] rounded-[22px] sm:rounded-[26px] p-7 sm:p-9 lg:p-10 bg-[#16161a] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col justify-between relative overflow-hidden transition-all duration-300 hover:border-white/25 hover:shadow-[0_25px_60px_rgba(0,0,0,0.7)] ${
                idx % 2 === 0 ? "mt-0 sm:mt-2" : "mt-24 sm:mt-32 md:mt-36"
              }`}
            >
              {/* Top Row: Brand Badge on Card 1 & Target Icon with Rule Number */}
              <div>
                {idx === 0 && (
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-black flex items-center justify-center font-black text-lg shadow-lg mb-4 shrink-0">
                    <span>P</span>
                  </div>
                )}

                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full border-2 border-white flex items-center justify-center">
                    <span className="w-1 h-1 rounded-full bg-white" />
                  </span>
                  <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.2em] text-white/90 uppercase">
                    {rule.num}
                  </span>
                </div>

                {/* Massive Bold Uppercase Headline */}
                <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase font-montserrat leading-none mb-5">
                  {rule.title}
                </h3>
              </div>

              {/* Card Body: Description Text */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-zinc-300 text-xs sm:text-sm lg:text-[15px] leading-relaxed font-normal">
                  {rule.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
