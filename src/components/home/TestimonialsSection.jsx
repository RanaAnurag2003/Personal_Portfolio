import React, { useRef, useState } from "react";
import { motion } from "motion/react";
import { BuzzworthySectionTag } from "../common/BuzzworthyElements";

const TESTIMONIALS = [
  {
    id: 1,
    name: "LEWIS HERRIN",
    role: "CEO / SSI",
    quote: "They are friendly, engaging and excellent at what they do. Great ideas and a great interpretation of our strategic needs.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: 2,
    name: "JULIANNE HOUGH",
    role: "FOUNDER / KINRGY",
    quote: "Among the plethora of agencies we spoke with, Probey stood out significantly. Their work not only exceeded our expectations, but what truly set them apart was the sheer talent. They breathed life into our vision with finesse and expertise.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: 3,
    name: "RICHARD VEVERS",
    role: "CEO / OCEAN AGENCY",
    quote: "Our site was unveiled in September, and the influx of requests has soared to 10x compared to our previous website. Probey met our stringent deadlines, but also catapulted us beyond our expectations, designing an absolute masterpiece.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: 4,
    name: "ROB D’AMBROSIO",
    role: "FOUNDER / HELIAS",
    quote: "Our website has received numerous design awards and garnered us traffic growth +1000% YOY. I was also very impressed by and appreciative of how the team made anything we asked possible.",
    avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: 5,
    name: "DAVID MARCY",
    role: "COO / AWESTRUCK",
    quote: "Their design skills were uncanny. They produced a top-tier, custom work of art that continues to convert beyond benchmark forecasts.",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&auto=format&fit=crop&q=80",
  },
  {
    id: 6,
    name: "TYLER BARNET",
    role: "FOUNDER / GRAPESEED MEDIA",
    quote: "Beyond technical skill, they operated like an intrinsic partner. The attention to motion typography and micro-interactions was world class.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&auto=format&fit=crop&q=80",
  },
];

/**
 * Buzzworthy Studio Exact Re-creation: #testimonials (We Keep Our Promise)
 * Horizontal draggable carousel with client quotes, avatar thumbnails,
 * drag progress track, and cursor interactions.
 */
export default function TestimonialsSection() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sliderRef = useRef(null);

  const handleScroll = (e) => {
    const el = e.currentTarget;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll > 0) {
      setScrollProgress((el.scrollLeft / maxScroll) * 100);
    }
  };

  return (
    <section
      id="testimonials"
      className="relative w-full bg-[#09090b] text-white pt-24 sm:pt-36 pb-28 sm:pb-36 px-6 sm:px-10 lg:px-16 overflow-hidden select-none border-t border-white/10"
    >
      <div className="max-w-[1440px] mx-auto">
        
        {/* ── Header: Left Section Tag + Right Giant Headline ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start mb-16 sm:mb-20">
          <div className="lg:col-span-5">
            <BuzzworthySectionTag label="Testimonials" />
          </div>
          <div className="lg:col-span-7">
            <h3 className="font-buzzworthy text-5xl sm:text-7xl md:text-8xl lg:text-[6.5vw] uppercase tracking-tight text-white leading-none">
              We keep our promise
              <span className="w-3 h-3 rounded-full bg-white inline-block ml-3 mb-1" />
            </h3>
          </div>
        </div>

        {/* ── Draggable Horizontal Carousel ── */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex items-stretch gap-6 sm:gap-8 overflow-x-auto pb-6 cursor-grab active:cursor-grabbing no-scrollbar scroll-smooth"
          style={{ scrollbarWidth: "none" }}
          data-cursor="drag"
        >
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className="shrink-0 w-[85vw] sm:w-[480px] md:w-[540px] rounded-[18px] sm:rounded-[22px] p-7 sm:p-9 lg:p-10 bg-[#141418] border border-white/10 flex flex-col justify-between hover:border-white/25 transition-all shadow-xl"
            >
              <div>
                <div className="mb-6 flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full border border-white inline-block" />
                  <span className="w-2 h-2 rounded-full bg-white inline-block" />
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-white">
                    {t.name}, {t.role}
                  </span>
                </div>

                <div className="flex gap-5 items-start">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover shrink-0 grayscale contrast-125 border border-white/20"
                  />
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed font-normal">
                    "{t.quote}"
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-500 uppercase tracking-widest">
                <span>Verified Endorsement</span>
                <span>[0{t.id} / 0{TESTIMONIALS.length}]</span>
              </div>
            </article>
          ))}
        </div>

        {/* ── Bottom Drag Progress Bar ── */}
        <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mt-8 sm:mt-12">
          <div
            style={{ width: `${Math.max(16, scrollProgress)}%` }}
            className="h-full bg-white transition-all duration-150"
          />
        </div>

      </div>
    </section>
  );
}
