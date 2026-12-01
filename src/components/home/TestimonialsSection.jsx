import React from "react";
import { Layers, Rocket, Smartphone, Users, Code2, Zap } from "lucide-react";
import { CardTransformed, CardsContainer, ContainerScroll, StackBackgroundWord, StackSlideIn } from "../ui/animated-cards-stack";

const TESTIMONIALS = [
  {
    id: 1,
    name: "ONE DEV, FULL STACK",
    role: "FRONTEND + BACKEND + CLOUD",
    Icon: Layers,
    quote:
      "I build Scalable Softwares and Web Applications end to end—React frontend, architecture, and Node.js or Spring Boot backend—without hand-offs between teams.",
    align: "self-start",
  },
  {
    id: 2,
    name: "PROVEN IN PRODUCTION",
    role: "4 LIVE PRODUCTS",
    Icon: Rocket,
    quote:
      "My Scalable Softwares and Web Applications—Inkludo HRMS, Probey Services, KBS Travels and Jobora-X—are live and used every day with speed, stability and rate-limited security.",
    align: "self-end mt-20 sm:mt-28",
  },
  {
    id: 3,
    name: "PRODUCTION READY",
    role: "CI/CD + CLOUD DEPLOY",
    Icon: Smartphone,
    quote:
      "I handle builds, Docker containers, CI/CD pipelines, DNS, SSL and cloud server deployments, so shipping Scalable Softwares and Web Applications into production is never a blocker.",
    align: "self-center mt-8 sm:mt-12",
  },
  {
    id: 4,
    name: "SOFTWARE DEVELOPER",
    role: "1.5 YEARS EXPERIENCE",
    Icon: Users,
    quote:
      "I build both frontend and backend architectures with clean APIs and code quality, collaborating smoothly with designers and QA in Agile sprints to ship Scalable Softwares and Web Applications.",
    align: "self-start",
  },
  {
    id: 5,
    name: "CLEAN, SCALABLE CODE",
    role: "REUSABLE & MAINTAINABLE",
    Icon: Code2,
    quote:
      "Reusable components, clear state management and refactored legacy modules mean fewer bugs, easier onboarding and a codebase that grows with the product.",
    align: "self-end mt-20 sm:mt-28",
  },
  {
    id: 6,
    name: "FAST LEARNER",
    role: "ALWAYS SHIPPING",
    Icon: Zap,
    quote:
      "From Spring Boot and Node.js to React, Agora calls and payment gateways, I pick up new tools quickly and turn them into working features on schedule.",
    align: "self-center mt-8 sm:mt-12",
  },
];

const HEADING_LINE_1 = ["W", "H", "Y", "\u00A0", "H", "I", "R", "E"];
const HEADING_LINE_2 = ["M", "E", "."];

/**
 * Buzzworthy Studio Exact Re-creation: #testimonials (We Keep Our Promise)
 * Structured identically to #attitude (Principles Section):
 * 1. Pinned full-screen container locking at top of viewport ('top top')
 * 2. Giant stationary background text 'WE KEEP OUR PROMISE.' with letter-by-letter entrance & scrubbed red color wipe
 * 3. Horizontal sliding cards rail with 6 client endorsements gliding across
 * 4. Staggered organic card wave rhythm + velocity-driven card scaling compression
 * 5. Dynamic live counter, narrative step indicator, and bottom progress bar
 */
export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      data-pinned-testimonials
      className="relative w-full md:h-screen md:min-h-[660px] md:max-h-[960px] bg-transparent text-white select-none block md:flex flex-col justify-center px-6 sm:px-10 lg:px-14 md:overflow-hidden"
    >
      {/* ── Phones: WHY HIRE ME. letters rise in → card stack slides in → cards fly up on scroll ── */}
      <div className="md:hidden">
        <ContainerScroll className="h-[400vh]">
          <div className="sticky left-0 top-0 h-svh w-full flex items-center justify-center py-12">
            <StackBackgroundWord text="WHY HIRE ME." className="text-[15vw] -mx-6" lettersIn={[0, 0.15]} wipe={[0.3, 1]} />
            <StackSlideIn range={[0.13, 0.27]} className="relative z-10">
              <CardsContainer className="mx-auto h-[310px] w-[78vw] max-w-[300px]">
                {TESTIMONIALS.map((t, index) => (
                  <CardTransformed
                    key={t.id}
                    arrayLength={TESTIMONIALS.length}
                    index={index + 2}
                    role="article"
                    className="flex size-full flex-col justify-between gap-4 rounded-[18px] border border-white/10 bg-[#141418]/95 p-5 shadow-[0_25px_60px_rgba(0,0,0,0.85)]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <span className="w-11 h-11 rounded-full shrink-0 border border-white/20 bg-white/5 flex items-center justify-center">
                          <t.Icon className="w-5 h-5 text-[#ef4444]" strokeWidth={1.8} />
                        </span>
                        <span className="text-[9px] font-mono tracking-widest text-zinc-400 uppercase text-right leading-snug">
                          {t.role}
                        </span>
                      </div>
                      <h4 className="font-buzzworthy text-[26px] uppercase tracking-tight text-white leading-none">
                        {t.name}
                      </h4>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <p className="text-zinc-300 text-[11.5px] leading-relaxed">{t.quote}</p>
                      <div className="mt-3 flex items-center justify-between text-[9px] font-mono uppercase tracking-widest text-zinc-500">
                        <span className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
                          WHY HIRE ME
                        </span>
                        <span className="text-white/80 font-bold">[0{t.id} / 0{TESTIMONIALS.length}]</span>
                      </div>
                    </div>
                  </CardTransformed>
                ))}
              </CardsContainer>
            </StackSlideIn>
          </div>
        </ContainerScroll>
      </div>


      {/* ── 2. Giant Stationary Background Text: 'WE KEEP OUR PROMISE.' with Letter Entrance & Red Wipe ── */}
      <div
        data-testimonials-container
        className="absolute inset-0 hidden md:flex items-center justify-center pointer-events-none select-none overflow-visible z-0 px-2 sm:px-4"
      >
        <div
          data-testimonials-stage
          className="relative font-buzzworthy text-[15vw] sm:text-[13.5vw] md:text-[12.5vw] lg:text-[11.8vw] xl:text-[11.5vw] leading-[0.88] tracking-tight uppercase select-none text-center will-change-transform flex flex-col items-center justify-center"
        >
          {/* Base Layer: White text with uncropped letter-by-letter stagger wrapper */}
          <div
            data-testimonials-base
            className="flex flex-col items-center justify-center select-none text-white tracking-tight"
          >
            <div className="flex items-center justify-center flex-nowrap whitespace-nowrap">
              {HEADING_LINE_1.map((char, idx) => (
                <span key={`b1-${idx}`} className="inline-block align-top leading-none py-0.5 sm:py-1">
                  <span
                    data-testimonials-char
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </span>
                </span>
              ))}
            </div>
            <div className="flex items-center justify-center flex-nowrap whitespace-nowrap">
              {/* Characteristic circle dot preceding PROMISE. matching reference */}
              <span className="inline-block align-middle mr-2 sm:mr-4">
                <span
                  data-testimonials-char
                  className="inline-block w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 rounded-full bg-white will-change-transform align-middle mb-1 sm:mb-2"
                />
              </span>
              {HEADING_LINE_2.map((char, idx) => (
                <span key={`b2-${idx}`} className="inline-block align-top leading-none py-0.5 sm:py-1">
                  <span
                    data-testimonials-char
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Overlay Layer: Vibrant Red text revealed via scrubbed clip-path during pinned horizontal scroll */}
          <div
            data-testimonials-fill
            className="absolute inset-0 flex flex-col items-center justify-center select-none text-[#ef4444] tracking-tight pointer-events-none"
            style={{ clipPath: "inset(0 100% 0 0)" }}
          >
            <div className="flex items-center justify-center flex-nowrap whitespace-nowrap">
              {HEADING_LINE_1.map((char, idx) => (
                <span key={`f1-${idx}`} className="inline-block align-top leading-none py-0.5 sm:py-1">
                  <span
                    data-testimonials-char-fill
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </span>
                </span>
              ))}
            </div>
            <div className="flex items-center justify-center flex-nowrap whitespace-nowrap">
              {/* Characteristic red circle dot matching fill sweep */}
              <span className="inline-block align-middle mr-2 sm:mr-4">
                <span
                  data-testimonials-char-fill
                  className="inline-block w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 rounded-full bg-[#ef4444] will-change-transform align-middle mb-1 sm:mb-2"
                />
              </span>
              {HEADING_LINE_2.map((char, idx) => (
                <span key={`f2-${idx}`} className="inline-block align-top leading-none py-0.5 sm:py-1">
                  <span
                    data-testimonials-char-fill
                    className="inline-block will-change-transform"
                  >
                    {char}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── 3. Center: Horizontal Sliding Staggered Cards Rail (Enters from right edge) ── */}
      <div className="relative z-10 w-full overflow-x-auto sm:overflow-visible my-auto py-4 hidden md:flex items-center min-h-[480px] sm:min-h-[520px] no-scrollbar">
        <div
          data-testimonials-rail
          className="flex items-center gap-8 sm:gap-12 lg:gap-16 will-change-transform cursor-grab active:cursor-grabbing pl-2 sm:pl-6 pr-24"
          data-cursor="scroll"
        >
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              data-testimonial-card
              className={`shrink-0 w-[85vw] sm:w-[440px] md:w-[480px] lg:w-[500px] min-h-[260px] sm:min-h-[280px] rounded-[18px] sm:rounded-[22px] p-7 sm:p-9 lg:p-10 bg-[#141418] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.85)] flex flex-col justify-between relative overflow-hidden transition-[border-color,background-color] duration-300 hover:border-white/30 will-change-transform ${t.align}`}
            >
              <div>
                {/* Header: Client Identifier */}
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-white/90">
                    {t.name}
                  </span>
                  <span className="text-[11px] font-mono tracking-widest text-zinc-400 uppercase">
                    {t.role}
                  </span>
                </div>

                {/* Body: Avatar Thumbnail + Client Quote */}
                <div className="flex gap-4 sm:gap-5 items-start">
                  <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full shrink-0 border border-white/20 bg-white/5 flex items-center justify-center shadow-md">
                    <t.Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#ef4444]" strokeWidth={1.8} />
                  </span>
                  <p className="text-zinc-200 text-xs sm:text-sm lg:text-[14px] leading-relaxed font-normal">
                    {t.quote}
                  </p>
                </div>
              </div>

              {/* Bottom Footer: Verified Endorsement + Card Number */}
              <div className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-zinc-400 uppercase tracking-widest">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444]" />
                  WHY HIRE ME
                </span>
                <span className="text-white/80 font-bold">
                  [0{t.id} / 0{TESTIMONIALS.length}]
                </span>
              </div>
            </article>
          ))}

          {/* ── 4. Buzzworthy Signature Polyline Wireframe SVG Shape ── */}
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
            data-testimonials-progress-bar
            className="h-full bg-gradient-to-r from-white via-[#ef4444] to-[#ef4444] w-full origin-left"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </section>
  );
}
