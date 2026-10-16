import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import HeroSection from "../components/home/HeroSection";
import SelectedWorkSection from "../components/home/SelectedWorkSection";
import ExperienceSection from "../components/home/ExperienceSection";
import ServicesSection from "../components/home/ServicesSection";
import ContactSection from "../components/home/ContactSection";
import { useAppNavigate } from "../navigation";

export default function HomePage() {
  const onNavigate = useAppNavigate();

  // Scroll references for each stacked card deck (exact architecture from ProjectDetailPage)
  const s1Ref = useRef(null);
  const s2Ref = useRef(null);
  const s3Ref = useRef(null);
  const s4Ref = useRef(null);
  const s5Ref = useRef(null);

  // 1. Card 1 (Hero) Receding: Recedes as Card 2 (Selected Work) slides over it
  const { scrollYProgress: s2Progress } = useScroll({
    target: s2Ref,
    offset: ["start end", "start start"],
  });
  const smoothS2 = useSpring(s2Progress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const s1Scale = useTransform(smoothS2, [0, 1], [1, 0.90]);
  const s1Opacity = useTransform(smoothS2, [0, 0.7, 1], [1, 0.85, 0.4]);
  const s1Y = useTransform(smoothS2, [0, 1], ["0%", "-4%"]);

  // 2. Card 2 (Selected Work) Receding: Recedes as Card 3 (Services) slides over it
  const { scrollYProgress: s3Progress } = useScroll({
    target: s3Ref,
    offset: ["start end", "start start"],
  });
  const smoothS3 = useSpring(s3Progress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const s2Scale = useTransform(smoothS3, [0, 1], [1, 0.90]);
  const s2Opacity = useTransform(smoothS3, [0, 0.7, 1], [1, 0.85, 0.4]);
  const s2Y = useTransform(smoothS3, [0, 1], ["0%", "-4%"]);

  // 3. Card 3 (Services) Receding: Recedes as Card 4 (Experience) slides over it
  const { scrollYProgress: s4Progress } = useScroll({
    target: s4Ref,
    offset: ["start end", "start start"],
  });
  const smoothS4 = useSpring(s4Progress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const s3Scale = useTransform(smoothS4, [0, 1], [1, 0.90]);
  const s3Opacity = useTransform(smoothS4, [0, 0.7, 1], [1, 0.85, 0.4]);
  const s3Y = useTransform(smoothS4, [0, 1], ["0%", "-4%"]);

  // 4. Card 4 (Experience) Receding: Recedes as Card 5 (Contact) slides over it
  const { scrollYProgress: s5Progress } = useScroll({
    target: s5Ref,
    offset: ["start end", "start start"],
  });
  const smoothS5 = useSpring(s5Progress, { stiffness: 120, damping: 25, restDelta: 0.001 });
  const s4Scale = useTransform(smoothS5, [0, 1], [1, 0.90]);
  const s4Opacity = useTransform(smoothS5, [0, 0.7, 1], [1, 0.85, 0.4]);
  const s4Y = useTransform(smoothS5, [0, 1], ["0%", "-4%"]);

  return (
    <div className="relative w-full bg-[#0a0a0c] text-zinc-950 font-sans selection:bg-zinc-900 selection:text-white overflow-visible">
      
      {/* ── CARD 1: Hero Section (Pinned Sticky Deck 1) ── */}
      <section
        ref={s1Ref}
        className="sticky top-0 min-h-screen w-full bg-white z-10 overflow-hidden flex flex-col justify-between"
      >
        <motion.div
          style={{
            scale: s1Scale,
            opacity: s1Opacity,
            y: s1Y,
            transformOrigin: "center 35%",
          }}
          className="w-full h-full will-change-transform"
        >
          <HeroSection onNavigate={onNavigate} />
        </motion.div>
      </section>

      {/* ── CARD 2: Selected Work Section (Slides over Hero, Deck 2) ── */}
      <section
        ref={s2Ref}
        className="relative z-20 w-full bg-white rounded-t-[44px] sm:rounded-t-[60px] shadow-[0_-35px_90px_rgba(0,0,0,0.18)] border-t border-zinc-200/80 overflow-visible"
      >
        <motion.div
          style={{
            scale: s2Scale,
            opacity: s2Opacity,
            y: s2Y,
            transformOrigin: "center 35%",
          }}
          className="w-full will-change-transform"
        >
          <SelectedWorkSection onNavigate={onNavigate} />
        </motion.div>
      </section>

      {/* ── CARD 3: Services Section (Slides over Selected Work, Sticky Deck 3) ── */}
      <section
        ref={s3Ref}
        className="sticky top-0 min-h-screen w-full bg-white rounded-t-[44px] sm:rounded-t-[60px] shadow-[0_-35px_90px_rgba(0,0,0,0.20)] border-t border-zinc-200/80 z-30 overflow-visible flex flex-col justify-center"
      >
        <motion.div
          style={{
            scale: s3Scale,
            opacity: s3Opacity,
            y: s3Y,
            transformOrigin: "center 35%",
          }}
          className="w-full will-change-transform"
        >
          <ServicesSection onNavigate={onNavigate} />
        </motion.div>
      </section>

      {/* ── CARD 4: Experience Section (Slides over Services, Sticky Deck 4) ── */}
      <section
        ref={s4Ref}
        className="sticky top-0 min-h-screen w-full bg-[#18181a] rounded-t-[44px] sm:rounded-t-[60px] shadow-none border-t border-white/10 z-40 overflow-visible flex flex-col justify-center"
      >
        <motion.div
          style={{
            scale: s4Scale,
            opacity: s4Opacity,
            y: s4Y,
            transformOrigin: "center 35%",
          }}
          className="w-full will-change-transform"
        >
          <ExperienceSection />
        </motion.div>
      </section>

      {/* ── CARD 5: Contact Section (Slides over Experience, Sticky Deck 5) ── */}
      <section
        ref={s5Ref}
        className="sticky top-0 min-h-screen w-full bg-[#f4f5f8] rounded-t-[44px] sm:rounded-t-[60px] shadow-[0_-35px_90px_rgba(0,0,0,0.25)] border-t border-zinc-200/80 z-50 overflow-visible flex flex-col justify-center"
      >
        <ContactSection />
      </section>

    </div>
  );
}
