import React from "react";
import HeroSection from "../components/home/HeroSection";
import SelectedWorkSection from "../components/home/SelectedWorkSection";
import AttitudeSection from "../components/home/AttitudeSection";
import ServicesSection from "../components/home/ServicesSection";
import ExperienceSection from "../components/home/ExperienceSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import ContactSection from "../components/home/ContactSection";
import { useAppNavigate } from "../navigation";

export default function HomePage() {
  const onNavigate = useAppNavigate();

  return (
    <div className="relative w-full bg-[#09090b] text-white font-sans selection:bg-white selection:text-black">
      
      {/* ── SECTION 1: HERO SECTION ── */}
      <HeroSection onNavigate={onNavigate} />

      {/* ── SECTION 2: SELECTED WORK / PROJECTS ── */}
      <SelectedWorkSection onNavigate={onNavigate} />

      {/* ── SECTION 3: ATTITUDE & PRINCIPLES ── */}
      <AttitudeSection />

      {/* ── SECTION 4: SERVICES & CAPABILITIES ── */}
      <ServicesSection onNavigate={onNavigate} />

      {/* ── SECTION 5: EXPERIENCE & AWARDS TICKER ── */}
      <ExperienceSection />

      {/* ── SECTION 6: DRAGGABLE TESTIMONIALS CAROUSEL ── */}
      <TestimonialsSection />

      {/* ── SECTION 7: LET'S TALK MAGNETIC FOOTER ── */}
      <ContactSection />

    </div>
  );
}
