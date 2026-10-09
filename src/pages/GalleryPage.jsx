import React from "react";
import GalleryHeroSection from "../components/gallery/GalleryHeroSection";
import GalleryGridSection from "../components/gallery/GalleryGridSection";
import CustomerReviewSection from "../components/home/CustomerReviewSection";
import ContactSection from "../components/home/ContactSection";
import { useAppNavigate } from "../navigation";

export default function GalleryPage() {
  const onNavigate = useAppNavigate();

  return (
    <div className="min-h-screen bg-white text-[#000000] font-sans pt-0 relative">
      {/* ── 1. Sticky Pinned Hero Card ── */}
      <GalleryHeroSection onNavigate={onNavigate} />

      {/* ── 2. All subsequent sections wrapped in relative z-20 so they scroll OVER the fixed hero ── */}
      <div id="gallery-grid" className="relative z-20">
        {/* Top S-Curve cutout bar — cream color to match gallery section bg */}
        <div className="w-full relative z-30 pointer-events-none -mb-px flex items-stretch justify-end h-[56px] lg:h-[72px] xl:h-[84px]">
          <div className="w-[38.5%] max-w-[525px] h-full flex items-stretch">
            <svg
              viewBox="0 0 140 100"
              preserveAspectRatio="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-full w-[84px] lg:w-[108px] xl:w-[126px] shrink-0 -mr-px block border-none outline-none"
              shapeRendering="geometricPrecision"
            >
              <path d="M 0 100 C 70 100, 70 0, 140 0 L 140 100 Z" fill="#f7f4ee" stroke="none" />
            </svg>
            <div className="h-full flex-1 bg-[#f7f4ee]" />
          </div>
        </div>

        {/* Gallery Grid */}
        <div id="gallery-grid-section" className="bg-[#f7f4ee]">
          <GalleryGridSection onNavigate={onNavigate} />
        </div>

        {/* Reviews & Contact */}
        <div className="bg-[#f7f4ee] relative z-30">
          <CustomerReviewSection />
          <ContactSection onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
}
