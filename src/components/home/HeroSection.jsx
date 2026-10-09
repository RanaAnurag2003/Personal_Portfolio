import React from "react";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { motion } from "motion/react";
import Earth3D from "./Earth3D";
import { toRunningCase } from "../../utils/titleUtils";

const ClutchLogo = ({ className = "w-4.5 h-5.5 sm:w-5.5 sm:h-6.5" }) => (
  <svg
    viewBox="0 0 95 115"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Clutch"
  >
    <path
      fill="#FFFFFF"
      d="M79.5 86.3A36.7 36.7 0 0 1 53 97.4c-20.5 0-35.4-16.1-35.4-38.2C17.6 37 32.5 20.9 53 20.9c9.9 0 19.3 3.9 26.4 11l2.8 2.8 12.3-12.3-2.7-2.8A54.2 54.2 0 0 0 52.9 3.4C22.8 3.4 0 27.4 0 59.3 0 91 22.8 115 52.9 115c14.9 0 28.7-5.8 38.9-16.3l2.7-2.8-12.2-12.5z"
    />
    <circle cx="53" cy="59.3" r="13.3" fill="#e62415" />
  </svg>
);

const DesignRushLogo = ({ className = "w-4 h-5.5 sm:w-5 sm:h-7" }) => (
  <svg
    viewBox="0 0 21 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="DesignRush"
  >
    <g fill="#A78BFA">
      <path d="M10.3108 22.4674C10.2479 22.4017 10.2479 22.4674 10.3108 22.4674L9.99646 22.2703L9.93359 22.2046L2.51483 16.6864C2.51483 16.6864 2.45196 16.6864 2.45196 16.6207L2.32622 16.4893L2.26335 16.4236H2.13761L0 14.8469L4.21235 15.5039C4.40096 15.5039 4.46383 15.5696 4.65244 15.6353C4.71531 15.6353 4.84105 15.7009 4.84105 15.7009C5.02967 15.7666 5.09254 15.8323 5.21828 15.898C5.34402 15.9637 5.40689 16.0294 5.53263 16.0951C5.59551 16.1608 5.72125 16.2265 5.72125 16.2922C5.78412 16.3579 5.84699 16.3579 5.90986 16.4236C6.0356 16.4893 6.09847 16.555 6.09847 16.6207C6.28708 16.8177 6.41283 17.0148 6.60144 17.1462L9.93359 22.0733L9.99646 22.1389L10.3108 22.4674Z" />
      <path d="M10.3104 30.0879L9.99607 29.5623L9.9332 29.4966L0.0625 14.8469L2.2001 16.4236L2.57733 16.6864L9.99607 22.2046H10.0589L10.3104 22.4017C10.3104 22.4017 10.3733 22.4017 10.3733 22.4674L10.6877 22.2046L20.6841 14.8469L10.6248 29.5623L10.5619 29.628L10.3104 30.0879Z" />
      <path d="M10.3136 19.9709L9.9992 19.4453L9.93633 19.3796L7.48438 15.8322L9.93633 16.3577H9.9992L10.3136 16.4234L10.6279 16.3577L13.017 15.7665L10.6279 19.4453V19.511L10.3136 19.9709Z" />
      <path d="M20.749 14.7811L17.6055 15.241L16.411 15.4381C15.4679 15.5695 14.5877 16.095 14.0219 16.949L10.6897 21.9417L10.6269 22.0074L10.3125 22.4673L10.6897 22.0731L10.7526 22.0074L10.3125 22.4673L18.8 16.1607L20.749 14.7811Z" />
      <path d="M11.8801 4.40148C11.8801 7.29201 7.10191 8.80297 7.10191 11.8906C7.03904 12.6132 7.22765 13.3358 7.542 13.9928C7.542 13.9928 5.71875 12.1533 5.71875 10.1825C5.71875 8.21172 7.47913 5.2555 7.47913 5.2555C7.47913 6.56938 7.9821 6.96354 8.48507 7.02923H8.54794C9.11378 7.02923 9.42813 6.56938 9.42813 5.91244C9.42813 5.2555 8.73655 4.59857 8.73655 3.28469C8.73655 2.03651 10.2455 0 10.2455 0C11.3143 1.31388 11.8801 2.82483 11.8801 4.40148Z" />
      <path d="M10.5624 14.9125C9.05355 14.9125 7.92188 13.6643 7.92188 12.1534V12.0877C7.92188 8.73731 12.3857 8.40884 12.3857 3.87598C12.5114 4.07306 13.706 5.78109 13.706 7.62052C13.706 9.9198 11.6312 10.511 11.6312 11.6278C11.6312 12.0877 11.8199 12.4162 12.4486 12.4162C12.5114 12.4162 12.5743 12.4162 12.6372 12.3505C13.8317 11.8249 14.649 10.6424 14.7119 9.26286C14.7119 9.32856 15.3406 14.9125 10.5624 14.9125Z" />
      <path d="M12.5124 12.4162C12.5753 12.4162 12.6381 12.4162 12.701 12.3505C12.0723 12.5476 9.74609 13.1388 9.74609 11.4308C9.74609 9.32856 13.204 8.86871 13.204 7.09497C13.204 5.97818 12.9525 4.86138 12.3867 3.87598C12.5124 4.07306 13.7069 5.7811 13.7069 7.62053C13.7069 9.91981 11.6322 10.5111 11.6322 11.6279C11.6951 12.0877 11.9466 12.4162 12.5124 12.4162Z" />
      <path d="M10.6259 5.58398C10.6259 7.22633 8.61402 7.09494 8.48828 7.02924H8.67689C9.24273 7.02924 9.55708 6.56939 9.55708 5.91245C9.55708 5.25551 8.86551 4.59857 8.86551 3.28469C8.86551 2.03651 10.3744 0 10.3744 0C9.87144 0.85402 9.61996 1.77373 9.55708 2.69345C9.55708 4.20441 10.6259 4.3358 10.6259 5.58398Z" />
      <path d="M9.36753 34.292L7.98438 33.3066H9.68188L10.2477 31.5328L10.7507 33.3066H12.4482L11.065 34.292L11.568 36L10.1848 34.9489L8.73882 36L9.36753 34.292Z" />
      <path d="M16.598 34.292L15.2148 33.3066H16.9124L17.4782 31.5328L17.9812 33.3066H19.6787L18.2955 34.292L18.7985 36L17.4153 34.9489L15.9693 36L16.598 34.292Z" />
    </g>
  </svg>
);

const GoodFirmsLogo = ({ className = "w-4.5 h-5.5 sm:w-5.5 sm:h-7" }) => (
  <svg
    viewBox="0 0 27 30"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="GoodFirms"
  >
    <path
      d="M0 7.356h13.179 13.179V2.817c0-1.555-1.259-2.814-2.814-2.814L13.179.257C10.591.257 2.814.003 2.814.003 1.259.003 0 1.261 0 2.817v4.539z"
      fill="#dbb879"
    />
    <path
      d="M3.493 25.654l4.681 3.422a8.51 8.51 0 0 0 10.026 0l4.681-3.422c2.192-1.598 3.493-4.143 3.493-6.858V2.704c0-1.555-1.273-2.772-2.814-2.701l-2.107.24c-5.487.622-11.03.622-16.516 0L2.814.003A2.7 2.7 0 0 0 0 2.704v16.078c0 2.715 1.301 5.274 3.493 6.872z"
      fill="url(#goodfirms_gold_grad)"
    />
    <g opacity=".2">
      <path
        d="M18.684 12.645l-2.446 2.39.58 3.365c.028.141-.042.297-.156.382-.071.057-.155.071-.226.071-.057 0-.127-.014-.184-.042l-3.026-1.584-3.04 1.584a.39.39 0 0 1-.41-.028c-.127-.085-.184-.24-.156-.382l.58-3.365-2.446-2.39c-.113-.099-.141-.255-.099-.396s.17-.24.311-.269l3.38-.495 1.513-3.069c.127-.269.566-.269.707 0l1.513 3.069 3.38.495c.141.028.269.127.311.269a.37.37 0 0 1-.085.396z"
        fill="#000"
      />
    </g>
    <path
      d="M18.684 12.079l-2.446 2.39.58 3.365c.028.141-.042.297-.156.382-.071.057-.155.071-.226.071-.057 0-.127-.014-.184-.042l-3.026-1.584-3.04 1.584a.39.39 0 0 1-.41-.028c-.127-.085-.184-.24-.156-.382l.58-3.365-2.446-2.39c-.113-.099-.141-.255-.099-.396s.17-.24.311-.269l3.38-.495 1.513-3.068c.127-.269.566-.269.707 0l1.513 3.068 3.38.495c.141.028.269.127.311.269a.37.37 0 0 1-.085.396z"
      fill="#fff"
    />
    <defs>
      <linearGradient
        id="goodfirms_gold_grad"
        x1="0"
        y1="15.353"
        x2="26.366"
        y2="15.353"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#dcb45a" />
        <stop offset=".15" stopColor="#cfa84f" />
        <stop offset=".426" stopColor="#ad8733" />
        <stop offset=".5" stopColor="#a37d2b" />
        <stop offset=".583" stopColor="#ad8634" />
        <stop offset=".844" stopColor="#c69f4a" />
        <stop offset="1" stopColor="#d0a853" />
      </linearGradient>
    </defs>
  </svg>
);

const REVIEW_BADGES = [
  { name: "Clutch", count: "80+ reviews", Logo: ClutchLogo },
  { name: "DesignRush", count: "110+ reviews", Logo: DesignRushLogo },
  { name: "GoodFirms", count: "120+ reviews", Logo: GoodFirmsLogo },
];

export default function HeroSection({ onNavigate, sectionData }) {
  const d = sectionData || {};

  return (
    <div data-hero="true" className="w-full px-3 sm:px-4 lg:px-4 pt-4 pb-2 sm:pb-3 bg-white">
      <section
        className="relative w-full min-h-[calc(100vh-76px)] sm:min-h-0 lg:min-h-[calc(100vh-28px)] bg-[#030712] text-white overflow-hidden flex flex-col justify-center py-3 lg:py-4"
        style={{ borderRadius: "24px" }}
      >
        {/* ── Deep Space Ambient Background Layers ── */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Soft Radial Cyan Glow behind Earth (Right Side) */}
          <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[650px] h-[650px] bg-cyan-500/10 rounded-full blur-[140px]" />
          
          {/* Subtle Blue Depth Glow (Center/Left) */}
          <div className="absolute bottom-10 left-[15%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[160px]" />

          {/* Faint Horizontal Light Streak in Space */}
          <div className="absolute top-1/3 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent" />
        </div>

        {/* ── Main Container: Split Layout ── */}
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14 xl:px-14 flex-1 flex flex-col justify-center pt-4 sm:pt-8 lg:pt-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">

            {/* ── LEFT ~45% (Cols 1-6): Content Column ── */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left gap-5 sm:gap-5 max-w-2xl lg:max-w-3xl py-0 z-20 mx-auto lg:mx-0 w-full"
            >
              {/* Eyebrow Label (Geist Mono with orange bullet) */}
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="eyebrow flex items-center gap-2 text-zinc-400 text-[12.5px] sm:text-[13.5px] tracking-[0.06em] font-medium font-mono uppercase"
              >
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#ff9d31] shrink-0" />
                {d.eyebrow || "PERSONAL PORTFOLIO · PRINCE KUMAR PATEL"}
              </motion.p>

              {/* Main Headline (Refined Inter Tight size & tracking) */}
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="max-w-5xl text-white text-3xl sm:text-5xl lg:text-[64px] xl:text-[72px] font-medium leading-[1.02] tracking-[-0.04em] sm:tracking-[-0.045em]"
              >
                {d.title ? (
                  <>{d.highlight ? <span className="brand-gradient-text">{d.highlight}</span> : null}{d.highlight ? ' ' + d.title : <><span className="brand-gradient-text">{d.title.split(' ').slice(0, 4).join(' ')}</span>{' '}{d.title.split(' ').slice(4).join(' ')}</>}</>
                ) : (
                  <>
                    Prince Kumar Patel <br className="hidden sm:inline" />
                    Building <span className="brand-gradient-text">Digital Experiences.</span>
                  </>
                )}
              </motion.h1>

              {/* ── TABLET ONLY: Circular Sphere Video player ── */}
              <div className="w-full hidden sm:flex lg:hidden justify-center my-4 z-10">
                <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-full overflow-hidden border-2 border-white/20 shadow-[0_0_60px_rgba(242,122,69,0.3)] bg-black/60 backdrop-blur-md group">
                  <video
                    src="/Hero Video/Hero_Video.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover rounded-full"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#030712]/50 via-transparent to-cyan-400/20 pointer-events-none ring-1 ring-white/30" />
                </div>
              </div>

              {/* Supporting Paragraph (Hidden on Mobile, Visible on Tablet & Desktop) */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.8 }}
                className="hidden sm:block text-zinc-300 max-w-xl font-normal text-sm sm:text-base lg:text-lg leading-relaxed px-1 sm:px-0 tracking-[-0.01em]"
              >
                {d.description || 'Explore my professional journey, technical expertise, selected projects, and the digital solutions I create.'}
              </motion.p>

              {/* CTA Buttons (Order 2 on Mobile: Below Review Badges) */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="order-2 sm:order-none flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-3 sm:pt-4 mt-1 sm:mt-0 w-full sm:w-auto"
              >
                <button
                  onClick={() => onNavigate && onNavigate("work")}
                  className="btn-skew-fill btn-skew-fill-white group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-semibold w-full sm:w-auto cursor-pointer shadow-lg"
                >
                  <span>{d.primaryCta?.label || 'Explore My Work'}</span>
                  <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onNavigate && onNavigate("contact")}
                  className="btn-skew-fill btn-skew-fill-dark group !py-2.5 sm:!py-3 !px-5 sm:!px-6 text-xs sm:text-sm font-semibold w-full sm:w-auto cursor-pointer"
                >
                  <span>Let's Connect</span>
                  <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
                </button>
              </motion.div>

              {/* Review Trust Badges: 3-Line Cards on Mobile (<640px), Original 1-Row Layout on Tablet/Desktop (>=640px) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.8 }}
                className="order-1 sm:order-none w-full pt-4 sm:pt-4 my-1 sm:my-0 grid grid-cols-3 sm:flex sm:flex-nowrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2.5 lg:gap-3 max-w-full"
              >
                {REVIEW_BADGES.map((review) => {
                  const Logo = review.Logo;
                  return (
                    <div
                      key={review.name}
                      className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2.5 rounded-xl sm:rounded-2xl bg-white/10 backdrop-blur-xl border border-white/15 px-1.5 py-2.5 sm:px-3 sm:py-2 shadow-[0_8px_24px_rgba(0,0,0,0.25)] hover:bg-white/15 hover:border-white/25 active:scale-[0.98] transition-all duration-200 cursor-default select-none min-w-0 shrink-0"
                    >
                      {/* Desktop Original Left Score (5.0) */}
                      <span className="hidden sm:inline-block font-urbanist text-lg sm:text-xl lg:text-2xl font-bold text-[#ff9d31] leading-none shrink-0">
                        5.0
                      </span>

                      {/* Desktop Original Right Column (Logo+Name, Count) */}
                      <div className="hidden sm:flex flex-col items-start text-left shrink-0">
                        <div className="flex items-center gap-1.5">
                          {Logo && <Logo className="h-3.5 sm:h-4 lg:h-4.5 w-auto shrink-0" />}
                          <p className="text-white text-[11px] sm:text-xs font-semibold leading-tight whitespace-nowrap">
                            {review.name}
                          </p>
                        </div>
                        <p className="mt-0.5 text-[9.5px] sm:text-[10.5px] text-white/60 font-medium leading-tight whitespace-nowrap">
                          {review.count}
                        </p>
                      </div>

                      {/* Mobile Only: 3-Line Stacked Card Content */}
                      <div className="flex sm:hidden flex-col items-center justify-center gap-1.5 my-0.5 w-full min-w-0">
                        {/* Mobile Line 1: Logo & Name */}
                        <div className="flex items-center justify-center gap-1 w-full">
                          {Logo && <Logo className="h-3 w-auto shrink-0" />}
                          <p className="text-white text-[9.5px] font-bold leading-tight whitespace-nowrap">
                            {review.name}
                          </p>
                        </div>

                        {/* Mobile Line 2: 5.0 + 5 Stars */}
                        <div className="flex items-center justify-center gap-0.5 w-full min-w-0">
                          <span className="font-urbanist text-[9.5px] font-bold text-[#ff9d31] leading-none shrink-0">
                            5.0
                          </span>
                          <div className="flex items-center gap-[0.5px] shrink-0">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className="w-1.5 h-1.5 fill-[#ff9d31] text-[#ff9d31] shrink-0"
                              />
                            ))}
                          </div>
                        </div>

                        {/* Mobile Line 3: Count */}
                        <p className="text-[8px] text-white/60 font-medium leading-tight whitespace-nowrap text-center w-full">
                          {review.count}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </motion.div>

            </motion.div>

            {/* ── DESKTOP ONLY: Spherical Half-Circle Video Player (Exact Earth3D Layout & Position) ── */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block absolute -right-[190px] xl:-right-[240px] 2xl:-right-[280px] top-1/2 -translate-y-1/2 w-[700px] h-[700px] xl:w-[840px] xl:h-[840px] 2xl:w-[960px] 2xl:h-[960px] pointer-events-auto z-10"
            >
              <div className="w-full h-full rounded-full overflow-hidden relative border-2 border-white/20 shadow-[0_0_90px_rgba(242,122,69,0.3)] bg-black/60 backdrop-blur-xl group">
                <video
                  src="/Hero Video/Hero_Video.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Spherical Gradient Overlay & Atmosphere Ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#030712]/60 via-transparent to-cyan-400/20 pointer-events-none ring-1 ring-white/30" />
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
