import React from "react";
import {
  BuzzworthySectionTag,
  BuzzworthyLineAnim,
  BuzzworthyTextReveal,
} from "../common/BuzzworthyElements";

const TESTIMONIALS = [
  {
    num: "01",
    name: "LEWIS HERRIN",
    role: "CEO / SSI",
    quote: "They are friendly, engaging and extraordinary at what they do. Outstanding ideas and a profound interpretation of our strategic vision.",
    stat: "+340% User Growth",
  },
  {
    num: "02",
    name: "JULIANNE HOUGH",
    role: "FOUNDER / KINRGY",
    quote: "Among the plethora of design partners we evaluated, they stood out decisively. The work not only exceeded our expectations, but breathed life into our vision with unprecedented finesse.",
    stat: "10x Influx Requests",
  },
  {
    num: "03",
    name: "RICHARD VEVERS",
    role: "CEO / OCEAN AGENCY",
    quote: "Our platform unveiled to worldwide acclaim, and qualified inbound requests soared to 10x compared to our previous site. They catapulted us beyond expectations, creating a masterpiece.",
    stat: "+1000% YOY Traffic",
  },
  {
    num: "04",
    name: "ROB D’AMBROSIO",
    role: "FOUNDER / HELIAS",
    quote: "Our website received international recognition and garnered traffic growth exceeding +1000% YOY. Extremely impressed by their relentless drive to turn ambitious ideas into reality.",
    stat: "Awwwards Featured",
  },
  {
    num: "05",
    name: "DAVID MARCY",
    role: "COO / AWESTRUCK",
    quote: "Their design sensibilities and technical execution are uncanny. They crafted a top-tier, custom work of digital art that has converted at triple our historical rate.",
    stat: "+37% Conversion",
  },
];

export default function TestimonialsSection() {
  return (
    <div
      data-pinned-testimonials
      className="relative w-full h-screen min-h-[620px] bg-[#09090b] text-white select-none border-t border-zinc-800 flex flex-col justify-between pt-6 sm:pt-10 pb-5 sm:pb-7 px-6 sm:px-12 lg:px-16 overflow-hidden"
    >
      {/* ── 1. Top Header & Section Tag ── */}
      <div className="max-w-[1450px] w-full mx-auto relative z-10 shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BuzzworthySectionTag label="TESTIMONIALS & PARTNERSHIPS" />
            <span className="text-white/40 text-xs font-mono hidden sm:inline">/</span>
            <span className="text-white/80 text-xs font-mono uppercase tracking-widest hidden sm:inline font-bold">
              BUZZWORTHY PROMISE
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-white/90 font-bold">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>[ 05 VERIFIED CLIENT STORIES ]</span>
          </div>
        </div>

        <div className="mt-4 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <BuzzworthyTextReveal as="div">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase tracking-tight font-montserrat leading-none">
              WE KEEP OUR PROMISE
            </h2>
          </BuzzworthyTextReveal>
        </div>

        <BuzzworthyLineAnim className="py-3 sm:py-4" />
      </div>

      {/* ── 2. Massive Background Translucent Watermark ── */}
      <div className="absolute inset-0 flex items-center justify-start pointer-events-none select-none overflow-hidden pl-4 sm:pl-8 md:pl-12 z-0">
        <span
          data-testimonials-marquee
          className="uppercase font-black tracking-tight leading-[1.08] text-[16vw] lg:text-[13.5vw] text-[#222226] font-montserrat whitespace-nowrap will-change-transform"
        >
          TESTIMONIALS REVIEWS
        </span>
      </div>

      {/* ── 3. Center: Horizontal Sliding Cards Rail (Pinned and controlled by GSAP) ── */}
      <div className="relative z-10 w-full overflow-hidden my-auto py-2">
        <div
          data-testimonials-rail
          className="flex items-stretch gap-6 sm:gap-8 lg:gap-10 will-change-transform cursor-grab active:cursor-grabbing pl-2 sm:pl-4"
          data-cursor="drag"
        >
          {TESTIMONIALS.map((t, idx) => (
            <article
              key={idx}
              data-testimonial-slide
              className="shrink-0 w-[85vw] sm:w-[480px] lg:w-[520px] rounded-[28px] sm:rounded-[34px] p-6 sm:p-9 lg:p-10 bg-[#16161a] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col justify-between relative overflow-hidden group hover:border-white/25 hover:shadow-[0_25px_60px_rgba(0,0,0,0.8)] transition-all duration-300"
            >
              {/* Card Top: Client Identity & Impact Metric */}
              <div className="flex items-center justify-between pb-5 sm:pb-6 border-b border-white/10 relative z-10">
                <div>
                  <h4 data-testimonial-author className="text-base sm:text-lg font-bold font-mono tracking-wider text-white uppercase">
                    {t.name}
                  </h4>
                  <p className="text-xs font-mono text-zinc-400 uppercase tracking-widest mt-0.5 font-bold">
                    {t.role}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-white text-xs font-mono tracking-wider font-bold shadow-sm">
                    {t.stat}
                  </span>
                  <span className="text-xs font-mono text-zinc-400 font-bold tracking-wider">
                    {t.num} / 05
                  </span>
                </div>
              </div>

              {/* Card Center: Quote Body */}
              <div className="py-6 sm:py-8 relative z-10">
                <p data-testimonial-quote className="text-zinc-200 text-base sm:text-lg lg:text-xl leading-relaxed font-normal italic font-sans">
                  "{t.quote}"
                </p>
              </div>

              {/* Card Bottom: Five Star Feedback Signature */}
              <div className="pt-5 sm:pt-6 border-t border-white/10 flex items-center justify-between relative z-10">
                <span className="text-xs font-mono text-zinc-400 font-bold uppercase tracking-wider">
                  VERIFIED PARTNER FEEDBACK
                </span>
                <div className="flex items-center gap-1 text-white text-base">
                  {[...Array(5)].map((_, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
