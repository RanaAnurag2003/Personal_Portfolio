import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useAppNavigate } from "../navigation";

/**
 * Shell for routes that exist in the navigation but have no content written yet.
 * Replace a route's element with a real page component as each one is built.
 */
export default function PlaceholderPage({ eyebrow, title, description }) {
  const onNavigate = useAppNavigate();

  return (
    <section className="relative w-full bg-[#f7f4ee] pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-8 text-center">
        <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
          {eyebrow}
        </p>
        <h1 className="mt-3 uppercase font-urbanist font-bold text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] text-[var(--theme-black,#09090b)]">
          {title}
        </h1>
        <p className="ty-body mx-auto mt-5 max-w-xl text-sm sm:text-[15px] text-zinc-600">
          {description}
        </p>

        <button
          type="button"
          onClick={() => onNavigate("contact")}
          className="group mt-8 inline-flex items-center justify-center gap-2 bg-[#09090b] text-white hover:bg-zinc-800 px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
        >
          <span>Talk to us in the meantime</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </section>
  );
}
