import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "motion/react";

const EXPERIENCES_DATA = [
  {
    id: "kumpin",
    company: "Kumpin Studio",
    role: "UI/UX & Product Designer",
    date: "Nov 2025 - Now",
    image: "/experience/kumpin.jpg",
  },
  {
    id: "mikan",
    company: "Mikan Team",
    role: "Creative Director",
    date: "Aug 2025 - Now",
    image: "/experience/mikan.jpg",
  },
  {
    id: "microsoft",
    company: "Microsoft",
    role: "Interaction Designer",
    date: "Jan 2022 - Aug 2025",
    image: "/experience/microsoft.jpg",
  },
  {
    id: "facebook",
    company: "Facebook",
    role: "Visual Designer",
    date: "Mar 2019 - Dec 2021",
    image: "/experience/facebook.jpg",
  },
  {
    id: "apple",
    company: "Apple",
    role: "Experience Designer",
    date: "Feb 2017 - Feb 2019",
    image: "/experience/apple.jpg",
  },
];

export default function ExperienceSection() {
  const [activeId, setActiveId] = useState(null);
  const sectionRef = useRef(null);

  // Smooth scroll parallax for the background watermark text
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const watermarkX = useTransform(smoothProgress, [0, 1], ["4%", "-4%"]);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative w-full bg-[#18181a] text-white pt-20 sm:pt-28 pb-28 sm:pb-36 px-6 sm:px-10 lg:px-14 overflow-visible rounded-t-[44px] sm:rounded-t-[60px] shadow-none border-t border-white/10 z-30"
    >
      <div className="max-w-[1450px] mx-auto relative overflow-visible">
        
        {/* ── 1. Giant Background Watermark Text: EXPERIENCE ── */}
        <div className="w-full relative flex justify-start items-center pointer-events-none select-none overflow-hidden -ml-2 sm:-ml-4">
          <motion.span
            style={{ x: watermarkX }}
            className="uppercase font-black tracking-tight leading-none text-[16vw] lg:text-[14vw] text-white/[0.03] font-montserrat select-none whitespace-nowrap will-change-transform"
          >
            EXPERIENCE
          </motion.span>
        </div>

        {/* ── 2. Foreground Section Header: /EXPERIENCE + Years Tag ── */}
        <div className="relative -mt-10 sm:-mt-14 md:-mt-20 lg:-mt-24 z-10 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 mb-12 sm:mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white uppercase tracking-tight font-montserrat"
          >
            /EXPERIENCE
          </motion.h2>

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-zinc-400 font-medium text-sm sm:text-base md:text-lg select-none"
          >
            9+ years of experience
          </motion.span>
        </div>

        {/* ── 3. Interactive Experience Timeline Rows ── */}
        <div
          onMouseLeave={() => setActiveId(null)}
          className="relative z-10 flex flex-col border-t border-white/10 overflow-visible"
        >
          {EXPERIENCES_DATA.map((item, idx) => {
            const isHovered = activeId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onMouseEnter={() => setActiveId(item.id)}
                onClick={() => setActiveId((prev) => (prev === item.id ? null : item.id))}
                className="relative w-full cursor-pointer select-none py-7 sm:py-9 px-2 sm:px-4 border-b border-white/10 group transition-colors duration-200"
              >
                {/* Row Content */}
                <div className="relative z-10 flex items-center justify-between w-full">
                  {/* Left: Company & Role */}
                  <div className="flex flex-col pr-6 sm:pr-8">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-white transition-colors duration-200">
                      {item.company}
                    </h3>
                    <p className="text-zinc-400 text-sm sm:text-base md:text-lg font-normal mt-1 sm:mt-1.5 transition-colors duration-200 group-hover:text-zinc-300">
                      {item.role}
                    </p>
                  </div>

                  {/* Right: Date */}
                  <div className="shrink-0">
                    <span className="text-zinc-400 text-sm sm:text-base md:text-lg font-normal tracking-wide whitespace-nowrap transition-colors duration-200 group-hover:text-zinc-200">
                      {item.date}
                    </span>
                  </div>
                </div>

                {/* ── Floating Tilted Mockup Preview Card ── */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.88, y: 18, rotate: 2 }}
                      animate={{ opacity: 1, scale: 1, y: 0, rotate: 7 }}
                      exit={{ opacity: 0, scale: 0.88, y: 12, rotate: 2 }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 24,
                        mass: 0.65,
                      }}
                      className="absolute right-12 sm:right-24 md:right-36 lg:right-48 -top-12 sm:-top-16 md:-top-20 z-40 pointer-events-none hidden sm:block will-change-transform"
                    >
                      <div className="w-56 sm:w-68 md:w-76 lg:w-88 aspect-[16/10] rounded-[18px] sm:rounded-[22px] overflow-hidden shadow-[0_30px_70px_rgba(0,0,0,0.65)] border-4 sm:border-[6px] border-white bg-[#111111]">
                        <img
                          src={item.image}
                          alt={`${item.company} Work Preview`}
                          className="w-full h-full object-cover object-center select-none"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
