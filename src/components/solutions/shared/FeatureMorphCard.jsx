import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function FeatureMorphCard({ feat, idx }) {
  // Take first 4 bullet points for clean formatting
  const displayItems = feat.items ? feat.items.slice(0, 4) : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      className="group flex flex-col justify-between h-full cursor-pointer border-0 outline-none ring-0 shadow-none"
    >
      <div>
        {/* ── Cutout Notch Media Container (Plain light image stage by default, reveals Bottom-Right Black Pill Notch on hover) ── */}
        <div className="relative w-full mb-4.5 transition-all duration-700 ease-out group-hover:-translate-y-2">
          {/* Inner Light Image Container */}
          <div className="relative w-full h-[240px] sm:h-[260px] lg:h-[270px] rounded-[28px] sm:rounded-[32px] overflow-hidden bg-[#f4efe6] border-0 outline-none ring-0 shadow-none">
            {/* Light Theme Cover Image */}
            <img
              src={feat.image}
              alt={feat.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            {/* Light subtle overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* ── Bottom-Right Cutout Notch (Solid Black Pill Button, Hidden by default, slides UP on hover!) ── */}
          <div className="absolute -bottom-[2px] -right-[2px] z-20 bg-[#f7f4ee] rounded-br-[28px] rounded-tl-[24px] pt-3.5 pr-5 pb-4 pl-5 sm:pt-4 sm:pr-5.5 sm:pb-4.5 sm:pl-5.5 text-left translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto border-0 outline-none shadow-none">
            {/* Left Inverted Corner SVG Fillet */}
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute right-[calc(100%-1px)] bottom-0 text-[#f7f4ee] block border-none outline-none"
              shapeRendering="geometricPrecision"
            >
              <path
                d="M 28 28 L 0 28 C 15.464 28 28 15.464 28 0 Z"
                fill="currentColor"
              />
            </svg>

            {/* Solid Black Pill Button inside Bottom-Right Notch */}
            <div className="inline-flex items-center gap-2.5 pl-4 sm:pl-4.5 pr-2 py-2 sm:py-2.5 rounded-full bg-[#000000] text-white font-montserrat font-semibold text-xs sm:text-sm tracking-wide border-0 outline-none shadow-none">
              <span>Explore Module</span>
              <span className="w-6.5 h-6.5 rounded-full bg-[#F4784B] text-white flex items-center justify-center shrink-0 border-0 outline-none shadow-none group-hover:rotate-45 transition-transform duration-500">
                <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
            </div>
          </div>
        </div>

        {/* ── Title & Text Content Section ── */}
        <div className="px-1">
          {/* Title */}
          <h3 className="text-xl sm:text-2xl font-urbanist font-bold text-[#141414] group-hover:text-[#F4784B] leading-snug tracking-tight mb-2.5 transition-colors duration-500">
            {feat.title}
          </h3>

          {/* Bullet Items List or Subtitle */}
          {displayItems.length > 0 ? (
            <ul className="space-y-2 text-[14px] leading-[24px] font-montserrat">
              {displayItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#F4784B] font-mono font-bold shrink-0">▸</span>
                  <span className="leading-[24px] text-[#555555] font-normal">{item}</span>
                </li>
              ))}
            </ul>
          ) : feat.description ? (
            <p className="text-[14px] leading-[24px] text-[#555555] font-normal font-montserrat">
              {feat.description}
            </p>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
