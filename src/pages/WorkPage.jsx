import React from "react";
import WorkHeroSection from "../components/work/WorkHeroSection";
import WorkProjectsGridSection from "../components/work/WorkProjectsGridSection";
import CustomerReviewSection from "../components/home/CustomerReviewSection";
import ContactSection from "../components/home/ContactSection";
import { useAppNavigate } from "../navigation";

export default function WorkPage() {
  const onNavigate = useAppNavigate();

  return (
    <div className="relative w-full bg-white font-montserrat">
      <WorkHeroSection onNavigate={onNavigate} />
      <div id="work-content-section" className="relative z-30 bg-white">
        <WorkProjectsGridSection onNavigate={onNavigate} />
        <CustomerReviewSection />
        <ContactSection onNavigate={onNavigate} />
      </div>
    </div>
  );
}
