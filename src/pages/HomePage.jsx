import React from "react";
import HeroSection from "../components/home/HeroSection";
import ParticleMarkSection from "../components/home/ParticleMarkSection";
import AboutSection from "../components/home/AboutSection";
import ExperienceSection from "../components/home/ExperienceSection";
import ProjectsSection from "../components/home/ProjectsSection";
import SkillsSection from "../components/home/SkillsSection";
import ServicesSection from "../components/home/ServicesSection";
import ContactSection from "../components/home/ContactSection";
import { useAppNavigate } from "../navigation";

export default function HomePage() {
  const onNavigate = useAppNavigate();

  return (
    <div className="w-full bg-[#09090b] text-white">
      <HeroSection onNavigate={onNavigate} />
      <ParticleMarkSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <ServicesSection />
      <ContactSection />
    </div>
  );
}
