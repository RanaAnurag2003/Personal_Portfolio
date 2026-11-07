import React from "react";
import HeroSection from "../components/home/HeroSection";
import IntroAboutSection from "../components/home/IntroAboutSection";
import SelectedWorkSection from "../components/home/SelectedWorkSection";
import WorkflowSection from "../components/home/WorkflowSection";
import AttitudeSection from "../components/home/AttitudeSection";
import ClientsSection from "../components/home/ClientsSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import ContactSection from "../components/home/ContactSection";
import { useAppNavigate } from "../navigation";

/**
 * HomePage: Exact Clone of Buzzworthy Studio section sequence and structure,
 * preserving Probey's original hero section, rendered in a strict
 * black-and-white monochrome design system.
 */
export default function HomePage() {
  const onNavigate = useAppNavigate();

  return (
    <div className="relative w-full bg-transparent text-white font-sans selection:bg-white selection:text-black">
      
      {/* ── 01. PRESERVED EXISTING HERO SECTION (100% UNTOUCHED, BLACK BG) ── */}
      <HeroSection onNavigate={onNavigate} />

      {/* ── 02. BUZZWORTHY #intro (ABOUT SECTION WITH THREE.JS SPHERE) ── */}
      <IntroAboutSection onNavigate={onNavigate} />

      {/* ── 03. BUZZWORTHY #work (RECENT WORK WITH STAGGERED 2-COLUMN GRID) ── */}
      <SelectedWorkSection onNavigate={onNavigate} />

      {/* ── 04. BUZZWORTHY #workflow (AUTHENTIC FLYING PANES LIFECYCLE DECK) ── */}
      <WorkflowSection />

      {/* ── 05. BUZZWORTHY #attitude (PINNED HORIZONTAL 5-RULE PRINCIPLES RAIL) ── */}
      <AttitudeSection />

      {/* ── 05. BUZZWORTHY #clients (TRUE PARTNERSHIP / FLOATING HEART STAT BADGE) ── */}
      <ClientsSection />

      {/* ── 06. BUZZWORTHY #testimonials (WE KEEP OUR PROMISE DRAGGABLE SLIDER) ── */}
      <TestimonialsSection />

      {/* ── 08. BUZZWORTHY #footer (LET'S TALK / STUDIO / SERVICES / WORK TRIAD) ── */}
      <ContactSection onNavigate={onNavigate} />

    </div>
  );
}
