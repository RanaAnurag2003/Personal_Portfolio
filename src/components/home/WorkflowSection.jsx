import React, { useState } from "react";

const WORKFLOW_STEPS = [
  {
    number: "01",
    title1: "MOBILE",
    title2: "APPS",
    description:
      "Android and iOS apps from one React Native codebase with TypeScript, Redux and Context API. Offline-first with SQLite, WatermelonDB and MMKV, push via FCM, APNs and Notifee, and smooth performance through lazy loading, list virtualization and caching.",
  },
  {
    number: "02",
    title1: "WEB",
    title2: "DEVELOPMENT",
    description:
      "Responsive websites and web apps with React, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS and Bootstrap. Pixel-perfect screens from Figma, reusable component architecture and fast, optimized pages on every screen size.",
  },
  {
    number: "03",
    title1: "BACKEND",
    title2: "& APIS",
    description:
      "Secure REST APIs and real-time features with Node.js, Express, Java Spring Boot and Laravel. JWT and OTP login, role-based access, Socket.IO chat, BullMQ and Redis jobs, clean API integration and careful debugging for stable systems.",
  },
  {
    number: "04",
    title1: "DATABASES",
    title2: "& CLOUD",
    description:
      "Well-structured data with MySQL, PostgreSQL, MongoDB, Prisma and SQL, plus media and video delivered fast through BunnyCDN, Cloudinary and Firebase. Storage, streaming and notifications set up so your app stays quick as it grows.",
  },
  {
    number: "05",
    title1: "PAYMENTS",
    title2: "& INTEGRATIONS",
    description:
      "Smooth checkouts with Razorpay, PhonePe and PayU, Shopify storefronts, Agora video and audio calls, Google and Apple sign-in, maps and WhatsApp. I connect the third-party services your product needs and make them work reliably together.",
  },
  {
    number: "06",
    title1: "DEVOPS",
    title2: "& DEPLOYMENT",
    description:
      "Play Console and App Store Connect (Xcode) releases, EAS Build and EAS Update (OTA). Hosting on DigitalOcean, Hostinger and GoDaddy with Cloudflare and BunnyCDN, Docker basics, CI/CD with GitHub Actions, Git, Jira and Agile/Scrum teamwork.",
  },
];

/**
 * Buzzworthy Studio Exact Re-creation: Flying Panes (Workflow / Pathway to Success)
 * - Buttery smooth GPU-accelerated cubic-bezier flex expansion
 * - Seamless synchronized crossfade for collapsed and expanded typography
 * - Zero overlap with visibility toggling, visible collapsed titles before hovering
 * - Elevated active card z-index (z-20) and zero bottom section gap
 */
export default function WorkflowSection() {
  const [activePane, setActivePane] = useState(0); // Open on 01 (MOBILE APPS) by default

  return (
    <section
      id="workflow"
      className="relative w-full bg-transparent text-white pt-10 sm:pt-14 lg:pt-18 pb-0 sm:pb-0 lg:pb-0 px-4 sm:px-8 lg:px-12 select-none overflow-hidden"
    >
      <div className="max-w-[1360px] 2xl:max-w-[1440px] mx-auto">
        {/* ── Section Header: OUR PATHWAY TO SUCCESS (SUCCESS in Red) ── */}
        <div className="flex flex-col mb-6 sm:mb-8">
          <div className="flex items-center gap-2 text-xs font-mono tracking-[0.2em] uppercase text-zinc-400 mb-2">
            <span className="w-2.5 h-2.5 rounded-full border border-[#ef4444] flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-[#ef4444]" />
            </span>
            <span>SKILLS & SERVICES</span>
          </div>
          <h2 className="font-buzzworthy text-3xl sm:text-4xl md:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-none">
            WHAT I <span className="text-[#ef4444]">DO</span>
            <span className="w-2.5 h-2.5 rounded-full bg-[#ef4444] inline-block ml-2 mb-0.5" />
          </h2>
        </div>

        {/* ── Buzzworthy Signature Flying Panes Accordion Deck ── */}
        <div className="w-full rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#EEEEF2] flex flex-col lg:flex-row lg:h-[500px] shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
          {WORKFLOW_STEPS.map((step, idx) => {
            const isActive = activePane === idx;
            // Leftmost card has cascading z-index; active card floats above all (z-20)
            const zIndex = WORKFLOW_STEPS.length - idx;

            return (
              <article
                key={step.number}
                onMouseEnter={() => setActivePane(idx)}
                onClick={() => setActivePane(idx)}
                style={{
                  zIndex: isActive ? 20 : zIndex,
                  flex: isActive ? 5.2 : 1,
                  boxShadow: isActive
                    ? "0 20px 45px rgba(0, 0, 0, 0.28), 10px 0 30px -4px rgba(0, 0, 0, 0.18)"
                    : "10px 0 30px -4px rgba(0, 0, 0, 0.18), 3px 0 10px rgba(0, 0, 0, 0.1)",
                }}
                className={`fp-card relative bg-[#EEEEF2] text-[#141418] overflow-hidden cursor-pointer transition-[flex] duration-900 ease-[cubic-bezier(0.19,1,0.22,1)] p-5 sm:p-7 lg:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-black/5 last:border-none will-change-[flex] ${
                  "min-h-0"
                }`}
              >
                {/* ── Top Monospace Number Tag with Red Center Dot ── */}
                <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs font-bold tracking-widest text-[#141418] shrink-0 z-20">
                  <span className="w-3 h-3 rounded-full border border-black/30 flex items-center justify-center">
                    <span className="w-1 h-1 rounded-full bg-[#ef4444]" />
                  </span>
                  <span>{step.number}</span>
                </div>

                {/* ── Unified Kinetic Text Content Area (Single h3 and p with GPU uncurling motion) ── */}
                <div className="fp-card-content relative mt-auto z-10 select-none">
                  <h3
                    className={`fp-card-title font-buzzworthy text-2xl sm:text-3xl lg:text-[1.9rem] xl:text-5xl 2xl:text-[3.25rem] uppercase text-[#141418] leading-[0.88] tracking-tight ${
                      isActive ? "is-active" : "is-collapsed"
                    }`}
                  >
                    {step.title1}
                    <br />
                    {step.title2}
                  </h3>

                  <p
                    className={`fp-card-desc mt-3 sm:mt-5 text-xs sm:text-sm lg:text-[0.92rem] font-sans text-zinc-700 leading-relaxed max-w-xl lg:max-w-[560px] font-normal ${
                      isActive ? "is-active" : "is-collapsed"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
