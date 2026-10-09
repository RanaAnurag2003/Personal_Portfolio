import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowUpRight,
  ShieldCheck,
  Lock,
  FileCheck,
  Activity,
  CreditCard,
  Scale,
  Building2,
  Sparkles,
  Cloud,
  Layers,
  Star,
  Trophy,
  Award,
} from "lucide-react";

const XIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="currentColor"
    {...props}
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GithubIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="currentColor"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="currentColor"
    {...props}
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94z" />
  </svg>
);

const OpenAIIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
    <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.182a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.989 5.989 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zm-9.022 12.608a4.475 4.475 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .393-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.505 4.505 0 0 1-4.495 4.494zm-9.66-4.125a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.758a.771.771 0 0 0 .78 0l5.843-3.368v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646ZM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.677l5.814 3.354-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.896zm16.1 3.856-5.843-3.37 2.02-1.163a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.104v-5.677a.79.79 0 0 0-.402-.686zm2.01-3.023-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L8.907 9.23V6.897a.066.066 0 0 1 .028-.061l4.996-2.886a4.5 4.5 0 0 1 6.53 1.765 4.485 4.485 0 0 1 .491 3.01zM10.707 14.288 8.048 12.753l2.66-1.535 2.658 1.535-2.659 1.535z" />
  </svg>
);

const ClaudeIcon = (props) => (
  <svg viewBox="0 0 100 100" width="20" height="20" fill="currentColor" {...props}>
    <path d="m19.6 66.5 19.7-11 .3-1-.3-.5h-1l-3.3-.2-11.2-.3L14 53l-9.5-.5-2.4-.5L0 49l.2-1.5 2-1.3 2.9.2 6.3.5 9.5.6 6.9.4L38 49.1h1.6l.2-.7-.5-.4-.4-.4L29 41l-10.6-7-5.6-4.1-3-2-1.5-2-.6-4.2 2.7-3 3.7.3.9.2 3.7 2.9 8 6.1L37 36l1.5 1.2.6-.4.1-.3-.7-1.1L33 25l-6-10.4-2.7-4.3-.7-2.6c-.3-1-.4-2-.4-3l3-4.2L28 0l4.2.6L33.8 2l2.6 6 4.1 9.3L47 29.9l2 3.8 1 3.4.3 1h.7v-.5l.5-7.2 1-8.7 1-11.2.3-3.2 1.6-3.8 3-2L61 2.6l2 2.9-.3 1.8-1.1 7.7L59 27.1l-1.5 8.2h.9l1-1.1 4.1-5.4 6.9-8.6 3-3.5L77 13l2.3-1.8h4.3l3.1 4.7-1.4 4.9-4.4 5.6-3.7 4.7-5.3 7.1-3.2 5.7.3.4h.7l12-2.6 6.4-1.1 7.6-1.3 3.5 1.6.4 1.6-1.4 3.4-8.2 2-9.6 2-14.3 3.3-.2.1.2.3 6.4.6 2.8.2h6.8l12.6 1 3.3 2 1.9 2.7-.3 2-5.1 2.6-6.8-1.6-16-3.8-5.4-1.3h-.8v.4l4.6 4.5 8.3 7.5L89 80.1l.5 2.4-1.3 2-1.4-.2-9.2-7-3.6-3-8-6.8h-.5v.7l1.8 2.7 9.8 14.7.5 4.5-.7 1.4-2.6 1-2.7-.6-5.8-8-6-9-4.7-8.2-.5.4-2.9 30.2-1.3 1.5-3 1.2-2.5-2-1.4-3 1.4-6.2 1.6-8 1.3-6.4 1.2-7.9.7-2.6v-.2H49L43 72l-9 12.3-7.2 7.6-1.7.7-3-1.5.3-2.8L24 86l10-12.8 6-7.9 4-4.6-.1-.5h-.3L17.2 77.4l-4.7.6-2-2 .2-3 1-1 8-5.5Z" />
  </svg>
);

const PerplexityIcon = (props) => (
  <svg viewBox="0 0 16 16" width="20" height="20" fill="currentColor" {...props}>
    <path d="M8 .188a.5.5 0 0 1 .503.5V4.03l3.022-2.92.059-.048a.51.51 0 0 1 .49-.054.5.5 0 0 1 .306.46v3.247h1.117l.1.01a.5.5 0 0 1 .403.49v5.558a.5.5 0 0 1-.503.5H12.38v3.258a.5.5 0 0 1-.312.462.51.51 0 0 1-.55-.11l-3.016-3.018v3.448c0 .275-.225.5-.503.5a.5.5 0 0 1-.503-.5v-3.448l-3.018 3.019a.51.51 0 0 1-.548.11.5.5 0 0 1-.312-.463v-3.258H2.503a.5.5 0 0 1-.503-.5V5.215l.01-.1c.047-.229.25-.4.493-.4H3.62V1.469l.006-.074a.5.5 0 0 1 .302-.387.51.51 0 0 1 .547.102l3.023 2.92V.687c0-.276.225-.5.503-.5M4.626 9.333v3.984l2.87-2.872v-4.01zm3.877 1.113 2.871 2.871V9.333l-2.87-2.897zm3.733-1.668a.5.5 0 0 1 .145.35v1.145h.612V5.715H9.201zm-9.23 1.495h.613V9.13c0-.131.052-.257.145-.35l3.033-3.064h-3.79zm1.62-5.558H6.76L4.626 2.652zm4.613 0h2.134V2.652z" />
  </svg>
);

const GeminiIcon = (props) => (
  <svg viewBox="0 0 192 192" width="20" height="20" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path
      d="M164.93 86.68c-13.56-5.84-25.42-13.84-35.6-24.01-10.17-10.17-18.18-22.04-24.01-35.6-2.23-5.19-4.04-10.54-5.42-16.02C99.45 9.26 97.85 8 96 8s-3.45 1.26-3.9 3.05c-1.38 5.48-3.18 10.81-5.42 16.02-5.84 13.56-13.84 25.43-24.01 35.6-10.17 10.16-22.04 18.17-35.6 24.01-5.19 2.23-10.54 4.04-16.02 5.42C9.26 92.55 8 94.15 8 96s1.26 3.45 3.05 3.9c5.48 1.38 10.81 3.18 16.02 5.42 13.56 5.84 25.42 13.84 35.6 24.01 10.17 10.17 18.18 22.04 24.01 35.6 2.24 5.2 4.04 10.54 5.42 16.02A4.03 4.03 0 0 0 96 184c1.85 0 3.45-1.26 3.9-3.05 1.38-5.48 3.18-10.81 5.42-16.02 5.84-13.56 13.84-25.42 24.01-35.6 10.17-10.17 22.04-18.18 35.6-24.01 5.2-2.24 10.54-4.04 16.02-5.42A4.03 4.03 0 0 0 184 96c0-1.85-1.26-3.45-3.05-3.9-5.48-1.38-10.81-3.18-16.02-5.42"
      fill="url(#gemini-official-aurora)"
    />
    <defs>
      <linearGradient id="gemini-official-aurora" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3186FF" />
        <stop offset="35%" stopColor="#6E8BFF" />
        <stop offset="70%" stopColor="#C568FF" />
        <stop offset="100%" stopColor="#FF6FA6" />
      </linearGradient>
    </defs>
  </svg>
);

const USFlag = ({ className = "w-5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 640 480" aria-label="US Flag">
    <g fillRule="evenodd">
      <path fill="#bd3d44" d="M0 0h640v480H0z"/>
      <path stroke="#fff" strokeWidth="37" d="M0 55.4h640M0 129.2h640M0 203h640M0 277h640M0 350.8h640M0 424.6h640"/>
      <path fill="#192f5d" d="M0 0h256v258.5H0z"/>
      <g fill="#fff">
        <circle cx="28" cy="24" r="8"/>
        <circle cx="76" cy="24" r="8"/>
        <circle cx="124" cy="24" r="8"/>
        <circle cx="172" cy="24" r="8"/>
        <circle cx="220" cy="24" r="8"/>
        <circle cx="52" cy="50" r="8"/>
        <circle cx="100" cy="50" r="8"/>
        <circle cx="148" cy="50" r="8"/>
        <circle cx="196" cy="50" r="8"/>
        <circle cx="28" cy="76" r="8"/>
        <circle cx="76" cy="76" r="8"/>
        <circle cx="124" cy="76" r="8"/>
        <circle cx="172" cy="76" r="8"/>
        <circle cx="220" cy="76" r="8"/>
        <circle cx="52" cy="102" r="8"/>
        <circle cx="100" cy="102" r="8"/>
        <circle cx="148" cy="102" r="8"/>
        <circle cx="196" cy="102" r="8"/>
        <circle cx="28" cy="128" r="8"/>
        <circle cx="76" cy="128" r="8"/>
        <circle cx="124" cy="128" r="8"/>
        <circle cx="172" cy="128" r="8"/>
        <circle cx="220" cy="128" r="8"/>
        <circle cx="52" cy="154" r="8"/>
        <circle cx="100" cy="154" r="8"/>
        <circle cx="148" cy="154" r="8"/>
        <circle cx="196" cy="154" r="8"/>
        <circle cx="28" cy="180" r="8"/>
        <circle cx="76" cy="180" r="8"/>
        <circle cx="124" cy="180" r="8"/>
        <circle cx="172" cy="180" r="8"/>
        <circle cx="220" cy="180" r="8"/>
        <circle cx="52" cy="206" r="8"/>
        <circle cx="100" cy="206" r="8"/>
        <circle cx="148" cy="206" r="8"/>
        <circle cx="196" cy="206" r="8"/>
        <circle cx="28" cy="232" r="8"/>
        <circle cx="76" cy="232" r="8"/>
        <circle cx="124" cy="232" r="8"/>
        <circle cx="172" cy="232" r="8"/>
        <circle cx="220" cy="232" r="8"/>
      </g>
    </g>
  </svg>
);

const ClutchMiniIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 95 115" fill="none" className={className} aria-label="Clutch">
    <path fill="#111827" d="M79.5 86.3A36.7 36.7 0 0 1 53 97.4c-20.5 0-35.4-16.1-35.4-38.2C17.6 37 32.5 20.9 53 20.9c9.9 0 19.3 3.9 26.4 11l2.8 2.8 12.3-12.3-2.7-2.8A54.2 54.2 0 0 0 52.9 3.4C22.8 3.4 0 27.4 0 59.3 0 91 22.8 115 52.9 115c14.9 0 28.7-5.8 38.9-16.3l2.7-2.8-12.2-12.5z" />
    <circle cx="53" cy="59.3" r="13.3" fill="#e62415" />
  </svg>
);

const DesignRushMiniIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 21 36" fill="none" className={className} aria-label="DesignRush">
    <g fill="#7C3AED">
      <path d="M10.3108 22.4674L9.99646 22.2703L9.93359 22.2046L2.51483 16.6864L2.45196 16.6207L2.32622 16.4893L2.26335 16.4236H2.13761L0 14.8469L4.21235 15.5039C4.40096 15.5039 4.46383 15.5696 4.65244 15.6353C4.71531 15.6353 4.84105 15.7009 4.84105 15.7009C5.02967 15.7666 5.09254 15.8323 5.21828 15.898C5.34402 15.9637 5.40689 16.0294 5.53263 16.0951C5.59551 16.1608 5.72125 16.2265 5.72125 16.2922C5.78412 16.3579 5.84699 16.3579 5.90986 16.4236C6.0356 16.4893 6.09847 16.555 6.09847 16.6207C6.28708 16.8177 6.41283 17.0148 6.60144 17.1462L9.93359 22.0733L9.99646 22.1389L10.3108 22.4674Z" />
      <path d="M10.3104 30.0879L9.99607 29.5623L9.9332 29.4966L0.0625 14.8469L2.2001 16.4236L2.57733 16.6864L9.99607 22.2046H10.0589L10.3104 22.4017C10.3104 22.4017 10.3733 22.4017 10.3733 22.4674L10.6877 22.2046L20.6841 14.8469L10.6248 29.5623L10.5619 29.628L10.3104 30.0879Z" />
      <path d="M10.3136 19.9709L9.9992 19.4453L9.93633 19.3796L7.48438 15.8322L9.93633 16.3577H9.9992L10.3136 16.4234L10.6279 16.3577L13.017 15.7665L10.6279 19.4453V19.511L10.3136 19.9709Z" />
      <path d="M20.749 14.7811L17.6055 15.241L16.411 15.4381C15.4679 15.5695 14.5877 16.095 14.0219 16.949L10.6897 21.9417L10.6269 22.0074L10.3125 22.4673L10.6897 22.0731L10.7526 22.0074L10.3125 22.4673L18.8 16.1607L20.749 14.7811Z" />
    </g>
  </svg>
);

const GoodFirmsMiniIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 27 30" fill="none" className={className} aria-label="GoodFirms">
    <path d="M3.493 25.654l4.681 3.422a8.51 8.51 0 0 0 10.026 0l4.681-3.422c2.192-1.598 3.493-4.143 3.493-6.858V2.704c0-1.555-1.273-2.772-2.814-2.701l-2.107.24c-5.487.622-11.03.622-16.516 0L2.814.003A2.7 2.7 0 0 0 0 2.704v16.078c0 2.715 1.301 5.274 3.493 6.872z" fill="#D97706" />
    <path d="M18.684 12.079l-2.446 2.39.58 3.365c.028.141-.042.297-.156.382-.071.057-.155.071-.226.071-.057 0-.127-.014-.184-.042l-3.026-1.584-3.04 1.584a.39.39 0 0 1-.41-.028c-.127-.085-.184-.24-.156-.382l.58-3.365-2.446-2.39c-.113-.099-.141-.255-.099-.396s.17-.24.311-.269l3.38-.495 1.513-3.068c.127-.269.566-.269.707 0l1.513 3.068 3.38.495c.141.028.269.127.311.269a.37.37 0 0 1-.085.396z" fill="#fff" />
  </svg>
);

const MicrosoftMiniIcon = ({ className = "w-3.5 h-3.5" }) => (
  <svg viewBox="0 0 23 23" fill="none" className={className} aria-label="Microsoft">
    <path fill="#f35325" d="M1 1h10v10H1z"/>
    <path fill="#81bc06" d="M12 1h10v10H12z"/>
    <path fill="#05a6f0" d="M1 12h10v10H1z"/>
    <path fill="#ffba08" d="M12 12h10v10H12z"/>
  </svg>
);

const AWSMiniIcon = ({ className = "w-4 h-3.5" }) => (
  <svg viewBox="0 0 24 24" fill="#FF9900" className={className} aria-label="AWS">
    <path d="M12.012 3C8.423 3 5.48 5.602 4.887 9.022A5.992 5.992 0 0 0 0 15c0 3.314 2.686 6 6 6h12c3.314 0 6-2.686 6-6 0-3.045-2.272-5.556-5.212-5.945C18.232 5.568 15.42 3 12.012 3z"/>
  </svg>
);

const UKFlag = ({ className = "w-5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 60 30" aria-label="UK Flag">
    <clipPath id="uk-clip-all">
      <path d="M0 0v30h60V0z"/>
    </clipPath>
    <clipPath id="uk-clip-diag">
      <path d="M30 15h30v15zv15H0zH0V0zV0h30z"/>
    </clipPath>
    <g clipPath="url(#uk-clip-all)">
      <path d="M0 0v30h60V0z" fill="#012169"/>
      <path d="M0 0l60 30m0-30L0 30" stroke="#fff" strokeWidth="6"/>
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#uk-clip-diag)" stroke="#C8102E" strokeWidth="4"/>
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10"/>
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6"/>
    </g>
  </svg>
);

const IndiaFlag = ({ className = "w-5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 640 480" aria-label="India Flag">
    <path fill="#FF9933" d="M0 0h640v160H0z"/>
    <path fill="#FFFFFF" d="M0 160h640v160H0z"/>
    <path fill="#128807" d="M0 320h640v160H0z"/>
    <g transform="translate(320 240)">
      <circle r="60" fill="none" stroke="#000080" strokeWidth="7"/>
      <circle r="12" fill="#000080"/>
      {[0, 15, 30, 45, 60, 75, 90, 105, 120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270, 285, 300, 315, 330, 345].map((angle) => (
        <line
          key={angle}
          x1="0"
          y1="0"
          x2="0"
          y2="-58"
          stroke="#000080"
          strokeWidth="3.5"
          transform={`rotate(${angle})`}
        />
      ))}
    </g>
  </svg>
);

const SGFlag = ({ className = "w-5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 640 480" aria-label="Singapore Flag">
    <path fill="#ED2939" d="M0 0h640v240H0z"/>
    <path fill="#FFFFFF" d="M0 240h640v240H0z"/>
    <circle cx="160" cy="120" r="75" fill="#FFFFFF"/>
    <circle cx="185" cy="120" r="70" fill="#ED2939"/>
    <g fill="#FFFFFF" transform="translate(192 120)">
      <circle cx="-10" cy="-28" r="8"/>
      <circle cx="18" cy="-10" r="8"/>
      <circle cx="18" cy="16" r="8"/>
      <circle cx="-10" cy="30" r="8"/>
      <circle cx="-28" cy="2" r="8"/>
    </g>
  </svg>
);

const Footer = ({ onNavigate }) => {
  const [officeTimes, setOfficeTimes] = useState({
    US: { statusText: "Loading...", isOpen: false },
    UK: { statusText: "Loading...", isOpen: false },
    IN: { statusText: "Loading...", isOpen: false },
    SG: { statusText: "Loading...", isOpen: false },
  });
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Section 1 (Middle / White Nav) slides up and out as user scrolls on desktop
  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  // Section 2 (Combined Dark Section: Offices + Newsletter + Credentials + PROBEY) slides up over Section 1 on desktop
  const y2 = useTransform(scrollYProgress, [0, 1], ["100%", "0%"]);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(typeof window !== "undefined" && window.innerWidth >= 1024);
    };
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const config = [
        { id: "US", tz: "America/New_York", open: [9, 18] },
        { id: "UK", tz: "Europe/London", open: [9, 18] },
        { id: "IN", tz: "Asia/Kolkata", open: [9, 19] },
        { id: "SG", tz: "Asia/Singapore", open: [9, 18] },
      ];
      const newTimes = {};
      config.forEach((c) => {
        try {
          const timeStr = now.toLocaleTimeString("en-US", {
            timeZone: c.tz,
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          });
          const hour = parseInt(
            now.toLocaleString("en-US", {
              timeZone: c.tz,
              hour: "2-digit",
              hour12: false,
            }),
            10,
          );
          const day = now.toLocaleString("en-US", {
            timeZone: c.tz,
            weekday: "short",
          });
          const isWeekend = day === "Sat" || day === "Sun";
          const isOpen = hour >= c.open[0] && hour < c.open[1] && !isWeekend;
          newTimes[c.id] = {
            isOpen,
            statusText: isOpen ? `${timeStr} · open` : `${timeStr} · closed`,
          };
        } catch (e) {
          newTimes[c.id] = { isOpen: false, statusText: "—" };
        }
      });
      setOfficeTimes(newTimes);
    };
    updateTimes();
    const interval = setInterval(updateTimes, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmail("");
    }
  };

  const nav = (page, hash) => {
    if (onNavigate) onNavigate(page, hash);
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const offices = [
    {
      id: "US",
      code: "US",
      num: "01",
      name: "United States",
      flag: <USFlag className="w-8 h-5.5 sm:w-9 sm:h-6" />,
      phone: "+1 (202) 847-6988",
      tel: "tel:+12028476988",
      email: "us@probeyservices.com",
      role: "North America",
    },
    {
      id: "UK",
      code: "GB",
      num: "02",
      name: "United Kingdom",
      flag: <UKFlag className="w-8 h-5.5 sm:w-9 sm:h-6" />,
      phone: "+44 75371 88459",
      tel: "tel:+447537188459",
      email: "uk@probeyservices.com",
      role: "Europe",
    },
    {
      id: "IN",
      code: "IN",
      num: "03",
      name: "India · HQ",
      flag: <IndiaFlag className="w-8 h-5.5 sm:w-9 sm:h-6" />,
      phone: "+91 97739 01990",
      tel: "tel:+919773901990",
      email: "service@probeyservices.com",
      role: "Headquarters",
    },
    {
      id: "SG",
      code: "APAC",
      num: "04",
      name: "Asia-Pacific",
      flag: <SGFlag className="w-8 h-5.5 sm:w-9 sm:h-6" />,
      phone: "+65 8123 4567",
      tel: "tel:+6581234567",
      email: "apac@probeyservices.com",
      role: "Asia & Pacific",
    },
  ];

  const navCols = [
    {
      title: "Services",
      links: [
        { label: "AI & Machine Learning", page: "service" },
        { label: "Custom Software", page: "service" },
        { label: "Mobile Apps", page: "service" },
        { label: "Web Development", page: "service" },
        { label: "Cloud & DevOps", page: "service" },
        { label: "UI/UX Design", page: "service" },
        { label: "QA & Testing", page: "service" },
        { label: "Cybersecurity", page: "service" },
      ],
    },
    {
      title: "Solutions",
      links: [
        { label: "On-Demand Apps", page: "solution" },
        { label: "Industry Platforms", page: "solution" },
        { label: "White-Label OTT", page: "solution" },
        { label: "Fintech Base", page: "solution" },
        { label: "Healthcare Platform", page: "solution" },
        { label: "eCommerce Base", page: "solution" },
      ],
    },
    {
      title: "Hire",
      links: [
        { label: "AI Developers", page: "hire" },
        { label: "React / Node", page: "hire" },
        { label: "iOS / Android", page: "hire" },
        { label: "DevOps", page: "hire" },
        { label: "Dedicated Team", page: "hire" },
        { label: "Staff Augmentation", page: "hire" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", page: "about", hash: "" },
        { label: "How We Work", page: "about", hash: "#our-story" },
        { label: "Trust Center", page: "about", hash: "#our-values" },
        { label: "Pricing", page: "pricing" },
        { label: "Careers", page: "about", hash: "#leadership" },
        { label: "Blogs & Insights", page: "blog" },
        { label: "Resources", page: "work" },
        { label: "Contact", page: "contact" },
      ],
    },
  ];

  const credentials = [
    { label: "ISO 9001:2015", image: "/certification/iso.webp" },
    { label: "ISO 27001 · in progress", image: "/certification/iso.webp" },
    { label: "SOC 2 Type I · Q2 2027", image: "/certification/soc2.webp" },
    { label: "GDPR ready", image: "/certification/gdpr.webp" },
    { label: "HIPAA aware", image: "/certification/hipaa.webp" },
    { label: "PCI DSS aware", image: "/certification/pci.webp" },
    { label: "DPDP Act 2023", image: "/certification/dpdp act.webp" },
    { label: "DMCA protected", image: "/certification/dmca.webp" },
    { label: "VPAT / Section 508", image: "/certification/vpat.webp" },
    { label: "NASSCOM Member", icon: Building2, color: "text-amber-600" },
    { label: "DPIIT Recognized Startup", icon: Sparkles, color: "text-orange-500" },
    { label: "AWS Advanced Partner", customIcon: AWSMiniIcon },
    { label: "Microsoft Solutions Partner", customIcon: MicrosoftMiniIcon },
    { label: "Clutch 5.0 · 80+ reviews", customIcon: ClutchMiniIcon },
    { label: "DesignRush · Top 2025", customIcon: DesignRushMiniIcon },
    { label: "GoodFirms 5.0 · 120+", customIcon: GoodFirmsMiniIcon },
  ];
  const legalLinks = [
    "Privacy",
    "Terms",
    "DPA",
    "Cookies",
    "Accessibility",
    "Sitemap",
    "llms.txt",
  ];
  const socialLinks = [
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      icon: <LinkedinIcon width="15" height="15" />,
    },
    {
      label: "GitHub",
      href: "https://github.com",
      icon: <GithubIcon width="15" height="15" />,
    },
    {
      label: "X",
      href: "https://x.com",
      icon: <XIcon width="14" height="14" />,
    },
  ];

  return (
    <footer
      ref={containerRef}
      className="relative z-30 h-auto lg:h-[200vh] font-inherit"
    >
      <div className="relative lg:sticky lg:top-0 h-auto lg:h-screen lg:overflow-hidden bg-[#09090b]">
        {/* ══════════════════════════════════════════════════
            SECTION 1 — COMBINED FIRST + LAST SECTIONS (WHITE THEME BASE)
        ══════════════════════════════════════════════════ */}
        <motion.div
          style={{ y: isDesktop ? y1 : 0 }}
          className="relative lg:absolute top-0 left-0 w-full min-h-auto lg:h-full z-[1] bg-white text-zinc-900 font-urbanist antialiased flex flex-col justify-center"
        >
          <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-14 relative z-[1] w-full py-8 sm:py-12 lg:py-8 flex flex-col justify-between min-h-auto lg:min-h-[580px] lg:max-h-[92vh]">
            {/* Top Row: Brand Intro & 4 Global Offices */}
            <div className="flex flex-col lg:flex-row items-stretch gap-6 sm:gap-8 lg:gap-0 mb-6 sm:mb-8">
              {/* Left: Brand Column */}
              <div className="w-full lg:w-[260px] xl:w-[280px] lg:shrink-0 lg:pr-8 pb-6 lg:pb-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-zinc-200">
                <div>
                  <div className="mb-4">
                    <img
                      src="/logo/logo.webp"
                      alt="Probey Logo"
                      className="h-11 sm:h-9 w-auto object-contain block"
                    />
                    <p className="text-[10px] tracking-[0.24em] text-[#ff9d31] font-urbanist uppercase font-extrabold pl-7 -mt-0.5 leading-none">
                      services
                    </p>
                  </div>

                  <p className="text-xs sm:text-[13px] text-zinc-600 leading-relaxed font-normal mb-5 font-urbanist max-w-md lg:max-w-none">
                    Where innovation meets delivery. We design. We code. We
                    build experiences that last.
                  </p>

                  <button
                    onClick={() => nav("contact")}
                    className="btn-skew-fill btn-skew-fill-dark group !px-5 !py-2.5 rounded-full text-xs font-semibold font-urbanist w-full sm:w-auto cursor-pointer shadow-sm border-0"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right: Office Locations */}
              <div className="flex-1 lg:pl-8 flex flex-col justify-center">
                <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-0">
                  {offices.map((office, idx) => {
                    const ot = officeTimes[office.id] || {};
                    return (
                      <div
                        key={office.id}
                        className={`group p-4 sm:p-5 lg:p-0 rounded-2xl bg-zinc-50 lg:bg-transparent border border-zinc-200 lg:border-none ${
                          idx < offices.length - 1
                            ? "lg:pr-6 xl:pr-8 lg:border-r lg:border-zinc-200"
                            : ""
                        } ${idx > 0 ? "lg:pl-6 xl:pl-8" : ""}`}
                      >
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <p className="font-urbanist text-xs sm:text-sm font-extrabold text-zinc-400 tracking-wider transition-colors group-hover:text-[#ff9d31]">
                            {office.num}/{office.code}
                          </p>
                          <div className="shrink-0">
                            {office.flag}
                          </div>
                        </div>
                        <p className="text-base sm:text-lg lg:text-xl font-extrabold text-zinc-900 mb-0.5 tracking-tight font-urbanist">
                          {office.name}
                        </p>
                        <p className="text-xs sm:text-sm text-zinc-500 font-semibold mb-2.5 font-urbanist">
                          {office.role}
                        </p>
                        <div
                          className={`flex items-center gap-1.5 font-urbanist text-xs sm:text-[13px] font-bold mb-2.5 ${
                            ot.isOpen ? "text-emerald-600" : "text-zinc-400"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full inline-block ${
                              ot.isOpen ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]" : "bg-zinc-300"
                            }`}
                          />
                          {ot.statusText}
                        </div>
                        <a
                          href={office.tel}
                          className="block text-sm sm:text-base font-extrabold font-urbanist text-zinc-900 no-underline mb-1 tracking-tight hover:text-[#ff9d31] transition-colors"
                        >
                          {office.phone}
                        </a>
                        <p className="text-xs sm:text-sm font-urbanist font-semibold text-zinc-400 hover:text-zinc-600 transition-colors break-all xs:break-normal">
                          {office.email}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Middle Row: Newsletter Card */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 sm:gap-6 p-5 sm:p-6 lg:p-7 bg-zinc-50/90 border border-zinc-200 rounded-2xl mb-6 shadow-sm">
              <div className="max-w-xl">
                <p className="text-base sm:text-[17px] font-bold text-zinc-900 font-urbanist leading-snug tracking-tight mb-1">
                  Two useful things a month. Nothing else.
                </p>
                <p className="text-xs sm:text-[13px] text-zinc-500 font-normal leading-relaxed font-urbanist">
                  Read by 8,400 founders and engineering leaders. Written by the
                  team, not by marketing.
                </p>
              </div>

              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 w-full md:w-auto md:min-w-[340px] lg:min-w-[420px]"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email"
                  className="w-full sm:flex-1 px-4 py-2.5 bg-white border border-zinc-300 rounded-lg text-zinc-900 text-xs sm:text-sm font-medium font-urbanist placeholder-zinc-400 outline-none transition-all duration-200 focus:border-[#ff9d31] focus:ring-1 focus:ring-[#ff9d31]"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-[#FF9D31] via-[#F4784B] to-[#B8441A] text-white border-0 rounded-lg font-bold text-xs sm:text-sm cursor-pointer whitespace-nowrap font-urbanist transition-all duration-200 shadow-[0_4px_16px_rgba(244,120,75,0.35)] hover:brightness-110 hover:-translate-y-px"
                >
                  {subscribed ? "Subscribed! ✓" : "Subscribe →"}
                </button>
              </form>
            </div>

            {/* Credentials & Certifications Bar */}
            <div className="py-2 sm:py-3 mb-2">
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {credentials.map((c) => {
                  const Icon = c.icon;
                  return (
                    <span
                      key={c.label}
                      className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 bg-zinc-100/90 border border-zinc-200 rounded-full text-[10.5px] sm:text-[11.5px] text-zinc-800 font-semibold font-urbanist transition-all duration-200 cursor-default hover:border-[#ff9d31] hover:bg-[#ff9d31]/10 shadow-2xs group"
                    >
                      {c.image ? (
                        <img
                          src={c.image}
                          alt={c.label}
                          className="h-3.5 sm:h-4 w-auto max-w-[20px] object-contain shrink-0 rounded-[2px]"
                          loading="lazy"
                        />
                      ) : c.customIcon ? (
                        <c.customIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                      ) : (
                        <Icon className={`w-3.5 h-3.5 ${c.color || "text-zinc-600"} shrink-0`} />
                      )}
                      <span>{c.label}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Legal bar & Social links */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-4 border-t border-zinc-100 gap-3 sm:gap-4">
              <div className="flex gap-2 sm:gap-4 flex-wrap text-[11px] sm:text-xs text-zinc-500 font-urbanist font-medium">
                <span>© 2026 Probey Services Private Limited</span>
                <span className="hidden xs:inline">·</span>
                <span>CIN: U74999UP2019PTC124494</span>
              </div>
              <div className="flex gap-3 sm:gap-4 flex-wrap items-center">
                {legalLinks.map((l) => (
                  <button
                    key={l}
                    onClick={() => nav("about")}
                    className="bg-transparent border-0 cursor-pointer p-0 text-[11px] sm:text-xs text-zinc-500 font-semibold font-urbanist transition-colors hover:text-zinc-900"
                  >
                    {l}
                  </button>
                ))}
                <span className="text-zinc-300 text-xs">·</span>
                <div className="flex gap-2.5 items-center">
                  {socialLinks.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="text-zinc-500 no-underline flex items-center justify-center w-6 h-6 transition-colors hover:text-zinc-900"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ══════════════════════════════════════════════════
            SECTION 2 — MIDDLE SECTION (DARK LUXURY NAVIGATION SLIDES OVER)
        ══════════════════════════════════════════════════ */}
        <motion.div
          style={{ y: isDesktop ? y2 : 0 }}
          className="relative lg:absolute top-0 left-0 w-full min-h-auto lg:h-full z-[2] bg-[#08080a] text-white font-urbanist antialiased flex flex-col justify-center"
        >
          {/* ── Top Center Curve Cutout (Mathematically Continuous Apple-grade Curve) ── */}
          <div className="hidden lg:flex absolute -top-px left-1/2 -translate-x-1/2 z-30 pointer-events-none w-[680px] xl:w-[880px] max-w-[calc(100vw-280px)] h-[56px] items-stretch border-none outline-none">
            {/* Left Corner: Smooth Continuous Curvature (48x56) */}
            <svg
              width="48"
              height="56"
              viewBox="0 0 48 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 -mr-px text-white fill-white border-none outline-none block pointer-events-none stroke-none"
              shapeRendering="geometricPrecision"
              aria-hidden="true"
            >
              <path
                d="M 0 0 C 13.255 0 24 10.745 24 24 L 24 32 C 24 45.255 34.745 56 48 56 L 48 0 Z"
                fill="currentColor"
                stroke="none"
              />
            </svg>

            {/* Center Fill */}
            <div className="flex-1 bg-white h-[56px] border-none outline-none" />

            {/* Right Corner: Smooth Continuous Curvature (48x56) */}
            <svg
              width="48"
              height="56"
              viewBox="0 0 48 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0 -ml-px text-white fill-white border-none outline-none block pointer-events-none stroke-none"
              shapeRendering="geometricPrecision"
              aria-hidden="true"
            >
              <path
                d="M 48 0 C 34.745 0 24 10.745 24 24 L 24 32 C 24 45.255 13.255 56 0 56 L 0 0 Z"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </div>
          <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-14 w-full relative z-[1] pt-10 sm:pt-14 lg:pt-16 pb-6 sm:pb-8 lg:pb-6 flex flex-col justify-between min-h-auto lg:min-h-[580px] lg:max-h-[92vh]">
            <div className="flex flex-col lg:flex-row gap-8 sm:gap-10 lg:gap-14 items-start mb-6">
              {/* Brand block */}
              <div className="w-full lg:w-64 xl:w-72 shrink-0">
                <button
                  onClick={() => nav("home")}
                  className="bg-transparent border-0 cursor-pointer p-0 text-left mb-4 block group"
                >
                  <img
                    src="/logo/logo.webp"
                    alt="Probey Logo"
                    className="h-11 sm:h-9 w-auto object-contain brightness-0 invert block transition-opacity group-hover:opacity-90"
                  />
                  <p className="text-[10px] tracking-[0.24em] text-[#ff9d31] font-urbanist uppercase font-extrabold pl-7 -mt-0.5 leading-none">
                    services
                  </p>
                </button>
                <p className="text-xs sm:text-[13px] text-zinc-400 leading-relaxed font-normal mb-5 font-urbanist max-w-md lg:max-w-none">
                  We take you behind the scenes of world-class software
                  development. A project by Probey Services.
                </p>
                <div className="flex items-center gap-2 font-urbanist text-xs font-semibold text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                  System status · All operational
                </div>
                <p className="font-urbanist text-[11px] font-medium text-zinc-500 mt-1.5">
                  last deploy · 2h 14m ago · v3.147.2
                </p>

                {/* AI Summarise Widget */}
                <div className="mt-5 sm:mt-7 pt-4">
                  <div className="flex items-center mb-2.5">
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#ff9d31] font-bold">
                      SUMMARISE PROBEY SERVICES
                    </span>
                  </div>
                  <div className="w-full h-px bg-white/10 mb-3.5" />
                  <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
                    {/* OpenAI / ChatGPT */}
                    <a
                      href="https://chatgpt.com/?q=Summarise%20Probey%20Services%20software%20development%20and%20AI%20solutions"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Summarise with ChatGPT"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 flex items-center justify-center transition-all duration-200 group hover:scale-105 cursor-pointer shadow-sm"
                    >
                      <OpenAIIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-white transition-transform group-hover:scale-110" />
                    </a>

                    {/* Claude / Anthropic */}
                    <a
                      href="https://claude.ai/new?q=Summarise%20Probey%20Services%20software%20development%20and%20AI%20solutions"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Summarise with Claude"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 flex items-center justify-center transition-all duration-200 group hover:scale-105 cursor-pointer shadow-sm"
                    >
                      <ClaudeIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-[#d97757] transition-transform group-hover:scale-110" />
                    </a>

                    {/* Perplexity */}
                    <a
                      href="https://www.perplexity.ai/search?q=Summarise+Probey+Services+software+development"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Summarise with Perplexity"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 flex items-center justify-center transition-all duration-200 group hover:scale-105 cursor-pointer shadow-sm"
                    >
                      <PerplexityIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-white transition-transform group-hover:scale-110" />
                    </a>

                    {/* Google Gemini */}
                    <a
                      href="https://gemini.google.com/app"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Summarise with Gemini"
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 flex items-center justify-center transition-all duration-200 group hover:scale-105 cursor-pointer shadow-sm"
                    >
                      <GeminiIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5 transition-transform group-hover:scale-110" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Nav columns */}
              <div className="w-full flex-1 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                {navCols.map((col) => (
                  <div key={col.title}>
                    <p className="font-urbanist text-xs tracking-[0.16em] uppercase text-[#ff9d31] font-bold mb-3 sm:mb-4">
                      {col.title}
                    </p>
                    <ul className="list-none p-0 m-0 flex flex-col gap-2 sm:gap-2.5">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <button
                            onClick={() => nav(link.page, link.hash)}
                            className="bg-transparent border-0 cursor-pointer p-0 text-xs sm:text-sm text-zinc-400 hover:text-white text-left transition-all duration-200 font-urbanist font-normal hover:translate-x-1"
                          >
                            {link.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/10 pt-4">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-center sm:text-left">
                <p className="text-[11px] sm:text-xs text-zinc-500 font-urbanist font-medium">
                  © 2026 PROBEY Services. All rights reserved.
                </p>
                <p className="text-[11px] sm:text-xs text-zinc-500 font-urbanist font-medium">
                  Built with purpose. Designed with vision.
                </p>
              </div>
            </div>

            {/* Giant Prototype Warm Gradient Architectural Watermark "probey" - Bleeding directly off bottom edge with 0px gap */}
            <div className="w-full text-center select-none pointer-events-none overflow-hidden mt-3 -mb-16 sm:-mb-20 lg:-mb-16">
              <span className="block w-full font-semibold text-center select-none tracking-[-0.075em] leading-[0.74] text-transparent bg-clip-text bg-[linear-gradient(180deg,rgba(255,157,49,0.98)_0%,rgba(242,122,69,0.85)_40%,rgba(220,95,35,0.4)_75%,rgba(184,68,26,0)_100%)] translate-y-[22%] font-urbanist text-[clamp(96px,24.5vw,420px)]">
                probey
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
