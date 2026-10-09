import React from "react";
import { ArrowUpRight } from "lucide-react";

const ALL_MORE_INDUSTRIES = [
  {
    id: "fintech",
    title: "FinTech & Banking",
    desc: "PCI DSS, SOC 2, PSD2, KYC/AML & core banking APIs",
    image: "/industries/banking.png",
    page: "industries",
  },
  {
    id: "retail",
    title: "Retail & E-commerce",
    desc: "Headless commerce, omni-channel POS & marketplace scale",
    image: "/industries/ecommerce.png",
    page: "industries",
  },
  {
    id: "logistics",
    title: "Logistics & Supply Chain",
    desc: "Real-time fleet tracking, WMS/TMS & telematics",
    image: "/industries/logistics.png",
    page: "industries",
  },
  {
    id: "edtech",
    title: "EdTech & E-Learning",
    desc: "LMS, adaptive learning platforms & SIS integrations",
    image: "/industries/education.png",
    page: "industries",
  },
  {
    id: "proptech",
    title: "Real Estate & PropTech",
    desc: "MLS / IDX sync, virtual tours & tenant portal engines",
    image: "/industries/estate.png",
    page: "industries",
  },
  {
    id: "healthcare",
    title: "Healthcare & MedTech",
    desc: "HIPAA aware, HL7/FHIR native & EHR clinical workflows",
    image: "/industries/healthcare.png",
    page: "healthcare",
  },
];

export default function ExploreMoreIndustriesSection({
  id = "explore-more-industries",
  eyebrow = "MORE INDUSTRIES",
  title = "Explore more ",
  titleAccent = "industries",
  titleSuffix = ".",
  viewAllLabel = "View All Industries",
  viewAllPage = "industries",
  currentSlug,
  items,
  onNavigate,
}) {
  const displayItems = React.useMemo(() => {
    if (items && items.length > 0) return items;
    if (currentSlug) {
      const filtered = ALL_MORE_INDUSTRIES.filter(
        (it) => it.id !== currentSlug.toLowerCase() && it.page !== currentSlug.toLowerCase()
      );
      if (filtered.length >= 3) return filtered.slice(0, 3);
    }
    return ALL_MORE_INDUSTRIES.slice(0, 3);
  }, [items, currentSlug]);

  return (
    <section
      id={id}
      className="relative overflow-hidden w-full bg-[#f7f4ee] pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-28"
    >
      {/* ── Top Inverted Curve Cut (Matching Navbar Center Tab Dimensions & Curvature) ── */}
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

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header row: eyebrow + heading left, link right */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 sm:mb-12 gap-4 pb-6 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#ff9d31] inline-block animate-pulse" />
              <p className="font-montserrat text-[#ff9d31] text-xs sm:text-sm font-semibold uppercase tracking-[0.15em]">
                {eyebrow}
              </p>
            </div>
            <h2 className="uppercase font-urbanist font-bold text-zinc-950 text-2xl sm:text-3xl lg:text-[38px] leading-[44px]">
              {title}<span className="brand-gradient-text">{titleAccent}</span>{titleSuffix}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate && onNavigate(viewAllPage)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-zinc-900 transition-colors hover:text-[#ff9d31] cursor-pointer"
          >
            <span>{viewAllLabel}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3-Column Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-9 md:gap-10 lg:gap-12 xl:gap-14">
          {displayItems.map((item, idx) => (
            <div
              key={item.id || idx}
              onClick={() => onNavigate && onNavigate(item.page || "industries")}
              className="group flex flex-col cursor-pointer text-left"
            >
              {/* Media Box Wrapper */}
              <div className="relative w-full transition-all duration-700 ease-out group-hover:-translate-y-2.5">
                <div
                  className="relative h-[340px] sm:h-[380px] md:h-[400px] w-full overflow-hidden rounded-[28px] sm:rounded-[32px] border-0 outline-none shadow-none isolate"
                  style={{ transform: "translate3d(0,0,0)", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover object-center border-0 outline-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />

                  {/* Arrow Button (Right - visible when not hovering bottom notch) */}
                  <div className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-10 flex items-center justify-end pointer-events-none transition-opacity duration-300 group-hover:opacity-0">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#ff9d31] text-zinc-900 flex items-center justify-center transition-all duration-400 ease-out group-hover:rotate-45 group-hover:scale-105 shadow-none border-0 outline-none pointer-events-auto">
                      <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-900 stroke-[2.3]" />
                    </div>
                  </div>
                </div>

                {/* Bottom-Right Cutout Notch Tag */}
                <div className="absolute -bottom-[2px] -right-[2px] z-20 bg-[#f7f4ee] rounded-br-[28px] sm:rounded-br-[32px] rounded-tl-[24px] pt-3.5 pr-5 pb-4 pl-5 sm:pt-4 sm:pr-5.5 sm:pb-4.5 sm:pl-5.5 text-left translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none group-hover:pointer-events-auto border-0 shadow-none outline-none">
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
                  <div className="inline-flex items-center gap-2.5 pl-4 sm:pl-5 pr-1.5 py-1.5 sm:py-2 rounded-full bg-black text-white font-urbanist font-semibold text-xs sm:text-sm tracking-wide border-0 outline-none shadow-none">
                    <span>Explore Industry</span>
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#F4784B] text-white flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                    </span>
                  </div>
                </div>
              </div>

              <h3 className="font-urbanist font-bold text-lg sm:text-xl text-zinc-950 mt-3.5 group-hover:text-[#ff9d31] transition-colors duration-300">
                {item.title}
              </h3>
              {item.desc && (
                <p className="text-xs sm:text-sm text-zinc-600 font-normal mt-1">
                  {item.desc}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
