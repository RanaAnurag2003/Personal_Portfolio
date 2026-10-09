import React from "react";
import { motion } from "framer-motion";

const STEPS = [
  {
    step: "STEP 1",
    timeframe: "WITHIN 1 HOUR",
    title: "A real reply from a real engineer",
    description:
      "Not an automated form response. A human read your message, thought about it, and replied with what they'd want to know next.",
  },
  {
    step: "STEP 2",
    timeframe: "WITHIN 24 HOURS",
    title: "30-minute scoping call",
    description:
      "Senior engineer joins the call. No pitch deck. We ask what you're trying to do, listen, and tell you if we're the right fit.",
  },
  {
    step: "STEP 3",
    timeframe: "WITHIN 5 DAYS",
    title: "A written proposal or a \"we're not right for this\"",
    description:
      "Rough scope, fixed range, honest timeline. Or a clear no with a recommendation of who might fit better.",
  },
];

export default function ContactStepsSection() {
  return (
    <div className="w-full relative z-20">
      {/* ── Top Asymmetric S-Curve Cutout Bar (S-curve transition in Cream #f7f4ee) ── */}
      <div className="w-full relative z-30 pointer-events-none -mb-px flex items-stretch justify-end h-[56px] lg:h-[72px] xl:h-[84px]">
        <div className="w-[38.5%] max-w-[525px] h-full flex items-stretch">
          <svg
            viewBox="0 0 140 100"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-[84px] lg:w-[108px] xl:w-[126px] shrink-0 -mr-px text-[#f7f4ee] fill-[#f7f4ee] block border-none outline-none"
            shapeRendering="geometricPrecision"
          >
            <path
              d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z"
              fill="currentColor"
              stroke="none"
            />
          </svg>

          <div className="h-full flex-1 bg-[#f7f4ee]" />
        </div>
      </div>

      <div className="w-full bg-[#f7f4ee] text-[#141414] pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-20 relative z-30 font-montserrat">
        <div className="max-w-[1536px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
          {/* Eyebrow Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 mb-8 sm:mb-10"
          >
            <span
              className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse"
              aria-hidden="true"
            />
            <p className="font-montserrat text-[#ff9d31] text-[14px] leading-[20px] font-semibold uppercase tracking-[0.15em]">
              WHAT HAPPENS AFTER YOU GET IN TOUCH
            </p>
          </motion.div>

          {/* 3-Column Step Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {STEPS.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.12 }}
                className="group relative flex flex-col justify-start rounded-[24px] sm:rounded-[28px] bg-[#ece7dd] p-7 sm:p-8 lg:p-9 transition-all duration-300 hover:shadow-md hover:-translate-y-1 overflow-hidden"
              >
                {/* Left Vertical Orange Accent Notch Line */}
                <div className="absolute left-0 top-6 bottom-6 w-1.5 rounded-r-full bg-gradient-to-b from-[#ff9d31] via-[#f4784b] to-[#b8441a]" />

                {/* Step & Timeframe Tag */}
                <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-montserrat font-bold uppercase tracking-wider text-[#c2691a] mb-4">
                  <span>{item.step}</span>
                  <span className="text-[#c2691a]/60">·</span>
                  <span>{item.timeframe}</span>
                </div>

                {/* Step Heading */}
                <h3 className="font-urbanist font-bold uppercase text-xl sm:text-2xl lg:text-[23px] text-zinc-900 leading-[1.25] tracking-tight mb-3 group-hover:text-[#c2691a] transition-colors">
                  {item.title}
                </h3>

                {/* Step Description */}
                <p className="font-montserrat text-sm sm:text-[14.5px] leading-relaxed text-zinc-600 font-normal">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
