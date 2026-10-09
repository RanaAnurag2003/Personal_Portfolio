import React, { useEffect } from "react";
import ContactHeroSection from "../components/contact/ContactHeroSection";
import ContactStepsSection from "../components/contact/ContactStepsSection";
import ContactSection from "../components/home/ContactSection";
import FaqSection from "../components/home/FaqSection";
import { useAppNavigate } from "../navigation";

export default function ContactPage() {
  const onNavigate = useAppNavigate();

  useEffect(() => {
    document.title = "Contact Us | ProbeySoft";
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#000000] font-montserrat relative selection:bg-[#ff9d31] selection:text-white">
      {/* ── 1. Sticky Pinned Hero Card ── */}
      <ContactHeroSection onNavigate={onNavigate} />

      {/* ── 2. All subsequent sections wrapped in relative z-20 (transparent wrapper so S-curve cutout shows through) ── */}
      <div id="contact-section" className="relative z-20">
        {/* ── What Happens After You Get In Touch (3-Steps Process with top S-Curve transition) ── */}
        <ContactStepsSection />

        {/* Contact Form & Consultation Section (with continuous cream background) */}
        <div className="bg-[#f7f4ee] relative z-30">
          <ContactSection onNavigate={onNavigate} />
          <FaqSection category="Getting Started" onNavigate={onNavigate} />
        </div>
      </div>
    </div>
  );
}

