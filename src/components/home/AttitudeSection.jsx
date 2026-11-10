import React from "react";
import { CardTransformed, CardsContainer, ContainerScroll, StackBackgroundWord, StackSlideIn } from "../ui/animated-cards-stack";

const ATTITUDE_RULES = [
  {
    num: "2021 – 2025",
    title: "B.TECH, CSE",
    align: "self-start",
    desc: "Bachelor of Technology in Computer Science from RGPV University, Bhopal (CGPA 7.5). I built my foundation in Java, data structures, SQL and Spring Boot, and shipped 16 web projects of my own along the way.",
  },
  {
    num: "MAY 2024 – JUL 2025",
    title: "YBRANTWORKS",
    align: "self-end mt-24 sm:mt-32",
    desc: "Full Stack Web Developer in Bengaluru. Built end-to-end web apps with React and Node.js, debugged and stabilised backend APIs, and deployed Node.js services and databases on DigitalOcean and GoDaddy.",
  },
  {
    num: "AUG 2025 – PRESENT",
    title: "PROBEY SERVICES",
    align: "self-center mt-10 sm:mt-14",
    desc: "Full Stack Mobile Developer (Android & iOS) in Noida. I build reusable React Native components, integrate REST APIs and auth flows, and manage releases on Google Play Console and the Apple App Store.",
  },
  {
    num: "NOV 2025 – MAR 2026",
    title: "7 APPS SHIPPED",
    align: "self-start",
    desc: "VforIAS (50K+ downloads), Urban Shelter, Perfume Palace, Squeako, GoodBelly, Advio and FileSign, live on the Play Store, App Store and the web, and used by real people every day.",
  },
  {
    num: "TODAY",
    title: "TEAM LEAD",
    align: "self-center mt-10 sm:mt-14",
    desc: "I lead both frontend and backend work, mentor junior developers on architecture, APIs and code quality, set up Git-based CI/CD for faster releases, and ship features on schedule in Agile sprints.",
  },
];

const ATTITUDE_CHARS = ["J", "O", "U", "R", "N", "E", "Y", "."];

/**
 * Buzzworthy Studio Exact Re-creation: #attitude (Principles Section)
 * Features pinned horizontal scroll choreography:
 * 1. Stationary 'attitude' watermark in background with scrubbed white-to-red color wipe
 * 2. Cards start offscreen to the right and glide across one-by-one upon scrolling
 * 3. Interactive live rule counter, step indicator, and bottom progress bar
 */
export default function AttitudeSection() {
  return (
    <section
      id="attitude"
      data-pinned-story
      className="relative w-full md:h-screen md:min-h-[660px] md:max-h-[960px] bg-transparent text-white select-none block md:flex flex-col justify-center px-6 sm:px-10 lg:px-14 md:overflow-hidden"
    >
      {/* ── Phones: JOURNEY letters rise in → card stack slides in from the right → stack animation ── */}
      <div className="md:hidden">
        <ContainerScroll className="h-[380vh]">
          <div className="sticky left-0 top-0 h-svh w-full flex items-center justify-center py-12">
            <StackBackgroundWord text="JOURNEY." className="text-[25vw] -mx-6" lettersIn={[0, 0.15]} wipe={[0.33, 1]} />
            <StackSlideIn range={[0.15, 0.3]} className="relative z-10">
            <CardsContainer className="mx-auto h-[300px] w-[72vw] max-w-[280px]">
              {ATTITUDE_RULES.map((rule, index) => (
                <CardTransformed
                  key={rule.num}
                  arrayLength={ATTITUDE_RULES.length}
                  index={index + 2}
                  role="article"
                  className="flex size-full flex-col justify-between gap-4 rounded-[18px] border border-white/10 bg-[#141418]/95 p-5 shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
                >
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase mb-2 block">
                      {rule.num}
                    </span>
                    <h4 className="font-buzzworthy text-[28px] uppercase tracking-tight text-white leading-none">
                      {rule.title}
                    </h4>
                  </div>
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-zinc-300 text-[11.5px] leading-relaxed">{rule.desc}</p>
                  </div>
                </CardTransformed>
              ))}
            </CardsContainer>
            </StackSlideIn>
          </div>
        </ContainerScroll>
      </div>


      {/* ── 2. Giant Stationary Background Text: 'ATTITUDE.' with Letter-by-Letter Entrance & Red Wipe ── */}
      <div
        data-attitude-container
        className="absolute inset-0 hidden md:flex items-center justify-center pointer-events-none select-none overflow-visible z-0 px-2 sm:px-4"
      >
        <div
          data-attitude-stage
          className="relative font-buzzworthy text-[24vw] sm:text-[22vw] md:text-[20vw] lg:text-[18.5vw] xl:text-[18vw] leading-none tracking-tight uppercase select-none text-center will-change-transform"
        >
          
          {/* Base Layer: White text with uncropped letter-by-letter stagger wrapper */}
          <div
            data-attitude-base
            className="flex items-center justify-center select-none text-white tracking-tight flex-nowrap whitespace-nowrap"
          >
            {ATTITUDE_CHARS.map((char, idx) => (
              <span
                key={idx}
                className="inline-block align-top leading-none py-1 sm:py-2"
              >
                <span
                  data-attitude-char
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              </span>
            ))}
          </div>

          {/* Overlay Layer: Vibrant Red text revealed via scrubbed clip-path during pinned horizontal scroll */}
          <div
            data-attitude-fill
            className="absolute inset-0 flex items-center justify-center select-none text-[#ef4444] tracking-tight pointer-events-none flex-nowrap whitespace-nowrap"
            style={{ clipPath: "inset(0 100% 0 0)" }}
          >
            {ATTITUDE_CHARS.map((char, idx) => (
              <span
                key={idx}
                className="inline-block align-top leading-none py-1 sm:py-2"
              >
                <span
                  data-attitude-char-fill
                  className="inline-block will-change-transform"
                >
                  {char}
                </span>
              </span>
            ))}
          </div>

        </div>
      </div>

      {/* ── 3. Center: Horizontal Sliding Staggered Cards Rail (Enters from right edge) ── */}
      <div className="relative z-10 w-full overflow-visible my-auto py-4 hidden md:flex items-center min-h-[500px]">
        <div
          data-cards-rail
          className="flex items-center gap-8 sm:gap-12 lg:gap-16 will-change-transform cursor-grab active:cursor-grabbing pl-2 sm:pl-6 pr-24"
          data-cursor="scroll"
        >
          {ATTITUDE_RULES.map((rule) => (
            <article
              key={rule.num}
              data-rule-card
              className={`shrink-0 w-[85vw] sm:w-[420px] md:w-[460px] lg:w-[480px] rounded-[18px] sm:rounded-[22px] p-7 sm:p-9 lg:p-10 bg-[#141418] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between relative overflow-hidden transition-[border-color,background-color] duration-300 hover:border-white/30 will-change-transform ${rule.align}`}
            >
              <div>
                {/* Condensed Rule Number */}
                <span className="text-[11px] font-mono tracking-widest text-zinc-400 uppercase mb-3 block">
                  {rule.num}
                </span>

                {/* Massive Condensed Headline */}
                <h4 className="font-buzzworthy text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-none mb-6">
                  {rule.title}
                </h4>
              </div>

              {/* Card Body: Description Text */}
              <div className="pt-5 border-t border-white/10">
                <p className="text-zinc-300 text-xs sm:text-sm lg:text-[14.5px] leading-relaxed font-normal">
                  {rule.desc}
                </p>
              </div>
            </article>
          ))}

          {/* ── 4. Buzzworthy Exact Geometric Polyline Wireframe SVG Shape ── */}
          <div className="shrink-0 flex items-center justify-center pl-8 pr-16 select-none opacity-40 hover:opacity-100 transition-opacity">
            <svg
              className="w-64 h-56"
              viewBox="0 0 256 218"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.5"
            >
              <polyline
                vectorEffect="non-scaling-stroke"
                points="0 0 0 34.9 31.9 54 63.8 34.9 95.8 54 95.8 88.9 127.5 108.5 159.6 88.9"
              />
              <polyline
                vectorEffect="non-scaling-stroke"
                points="95.8 88.9 63.8 108 63.8 142.9 32 162"
              />
              <polyline
                vectorEffect="non-scaling-stroke"
                points="63.9 142.9 95.8 162 127.5 142.9 160 162 159.6 197 127.7 216.1"
              />
              <polyline
                vectorEffect="non-scaling-stroke"
                points="160 162 191.4 142.9 223.6 162.1 254.8 142.9"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* ── 5. Bottom Rail Progress Bar ── */}
      <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-10 lg:left-14 right-6 sm:right-10 lg:right-14 z-20 pointer-events-none hidden md:block">
        <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
          <div
            data-story-progress-bar
            className="h-full bg-gradient-to-r from-white via-[#ef4444] to-[#ef4444] w-full origin-left"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}
