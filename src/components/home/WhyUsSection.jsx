import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Layers,
  Network,
  Search,
  HeartHandshake,
  ThumbsUp,
  Brain,
  UserCheck,
  Receipt,
  Clock,
  Key,
  ShieldCheck,
  GitBranch, 
  Cloud, 
  Database, 
  Lock, 
  Monitor, 
  Headphones, 
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

// ── 1. Top Left Visual: Interactive Avatars Micro-Interaction ──
function SeniorEngineersVisual() {
  const [activeIdx, setActiveIdx] = useState(0);

  const avatars = [
    {
      id: 1,
      name: "Alex",
      role: "Lead Architect (11+ yrs)",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80",
      accent: "#ff9d31",
    },
    {
      id: 2,
      name: "Marcus",
      role: "Principal AI (9+ yrs)",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80",
      accent: "#0095ff",
    },
    {
      id: 3,
      name: "Elena",
      role: "Staff DevOps (8+ yrs)",
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=160&h=160&q=80",
      accent: "#e869f2",
    },
    {
      id: 4,
      name: "David",
      role: "Senior Full-Stack (8+ yrs)",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&h=160&q=80",
      accent: "#10b981",
    },
  ];

  // Automated gentle cycling through avatars for live video feel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % avatars.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [avatars.length]);

  return (
    <div className="relative w-full h-24 sm:h-26 md:h-28 flex flex-col items-center justify-center select-none overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute w-36 sm:w-44 h-20 sm:h-24 bg-gradient-to-r from-[#ff9d31]/20 to-[#e869f2]/20 blur-2xl rounded-full pointer-events-none" />

      {/* Pill shape container with avatars */}
      <div className="relative z-10 flex items-center justify-center px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white/70 border border-black/10 backdrop-blur-md shadow-sm">
        <div className="flex items-center -space-x-2.5 sm:-space-x-3.5">
          {avatars.map((av, idx) => {
            const isActive = activeIdx === idx;
            return (
              <motion.div
                key={av.id}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                animate={{
                  scale: isActive ? 1.15 : 0.94,
                  zIndex: isActive ? 20 : 10,
                  y: isActive ? -2 : 0,
                }}
                transition={{ type: "spring", stiffness: 350, damping: 24 }}
                className="relative cursor-pointer"
              >
                <div 
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-full p-[2px] shadow-md transition-all duration-300"
                  style={{
                    background: isActive
                      ? `linear-gradient(135deg, ${av.accent}, #09090b)`
                      : "rgba(0,0,0,0.15)"
                  }}
                >
                  <img
                    src={av.img}
                    alt={av.name}
                    className={`w-full h-full rounded-full object-cover transition-all duration-300 ${
                      isActive ? "grayscale-0" : "grayscale-[20%] opacity-80"
                    }`}
                  />
                </div>

                {/* Online pulse dot on active */}
                {isActive && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center shadow-xs">
                    <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white animate-ping opacity-75" />
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Floating active info tooltip */}
      <div className="relative mt-2 sm:mt-2.5 min-h-[24px] sm:min-h-[26px] flex items-center justify-center z-20 max-w-[95%] px-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-[#09090b] border border-black/10 text-[10px] sm:text-[11px] text-white shadow-md max-w-full truncate"
          >
            <span 
              className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shrink-0 animate-pulse" 
              style={{ backgroundColor: avatars[activeIdx].accent }} 
            />
            <span className="font-semibold text-white truncate">{avatars[activeIdx].name}</span>
            <span className="text-zinc-500">·</span>
            <span className="text-zinc-200 truncate">{avatars[activeIdx].role}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// ── 2. Top Middle Visual: Incoming/Outgoing Chat Micro-Interaction ──
function ChatScopeVisual() {
  const [step, setStep] = useState(0);

  // Automated conversation loop
  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const conversationSteps = [
    {
      sender: "Maddy",
      time: "10:15 AM",
      msg1: "Hi, Daniel! Your design draft is ready.",
      msg2: "Want feedback before next step?",
      isProbey: false,
    },
    {
      sender: "ProbeSoft",
      time: "10:16 AM",
      msg1: "Fixed scope locked: $0 surprise fees.",
      msg2: "All change requests pre-approved in writing.",
      isProbey: true,
    },
    {
      sender: "Maddy",
      time: "10:17 AM",
      msg1: "Dedicated senior team on your account.",
      msg2: "Daily standups in your morning time.",
      isProbey: false,
    },
    {
      sender: "ProbeSoft",
      time: "10:18 AM",
      msg1: "100% Code & IP transferred on payment.",
      msg2: "Zero vendor lock-in guaranteed.",
      isProbey: true,
    },
  ];

  const current = conversationSteps[step];

  return (
    <div className="relative w-full h-24 sm:h-26 md:h-28 flex flex-col justify-center px-1.5 sm:px-2 select-none overflow-hidden">
      {/* Ambient background light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-36 sm:w-40 h-20 sm:h-24 bg-[#ff9d31]/15 blur-2xl rounded-full pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-1 sm:gap-1.5 w-full max-w-[280px] mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col gap-1 sm:gap-1.5"
          >
            {/* Header + Avatar + Bubble 1 */}
            <div className="flex items-start gap-1.5 sm:gap-2 self-start max-w-full">
              <div className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full overflow-hidden shrink-0 border border-black/20 mt-0.5 shadow-xs">
                <img 
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80" 
                  alt="Avatar" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col max-w-[calc(100%-24px)]">
                <span className="text-[9px] sm:text-[9.5px] text-zinc-600 font-semibold">
                  {current.sender} · {current.time}
                </span>
                <motion.div 
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.05, duration: 0.2 }}
                  className="mt-0.5 rounded-2xl rounded-tl-xs bg-white/95 border border-black/10 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] text-zinc-900 font-medium shadow-xs leading-tight"
                >
                  {current.msg1}
                </motion.div>
              </div>
            </div>

            {/* Bubble 2 */}
            <motion.div 
              initial={{ scale: 0.94, opacity: 0, y: 3 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.2 }}
              className="self-start ml-6 sm:ml-7 rounded-2xl rounded-tl-xs bg-white/95 border border-black/10 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] text-zinc-900 font-medium shadow-xs leading-tight"
            >
              {current.msg2}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Typing indicator bubble */}
        <div className="flex items-center gap-1 ml-6 sm:ml-7">
          <div className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-white/80 border border-black/10 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 3. Top Right Visual: Equalizer Wave & Uptime Trends Micro-Interaction ──
function TimezoneEqualizerVisual() {
  const [activePill, setActivePill] = useState("D");
  const [pulseOffset, setPulseOffset] = useState(0);

  // Equalizer wave animation
  useEffect(() => {
    const timer = setInterval(() => {
      setPulseOffset((prev) => (prev + 1) % 24);
    }, 150);
    return () => clearInterval(timer);
  }, []);

  const baseHeights = [
    30, 42, 55, 68, 80, 92, 78, 62, 48, 70, 85, 96, 100, 100, 94, 86, 70, 52, 65, 78, 72, 58, 44, 32
  ];

  return (
    <div className="relative w-full h-24 sm:h-26 md:h-28 flex flex-col justify-between p-1.5 sm:p-2 select-none overflow-hidden">
      {/* Top row: Title + Time pills D W M Y */}
      <div className="flex items-center justify-between px-1">
        <span className="text-[10.5px] sm:text-[11px] font-bold text-zinc-800">
          Uptime Trends
        </span>
        <div className="flex items-center gap-0.5 sm:gap-1 bg-white/70 p-0.5 rounded-lg border border-black/10 shadow-xs">
          {["D", "W", "M", "Y"].map((item) => (
            <button
              key={item}
              onClick={() => setActivePill(item)}
              type="button"
              className={`w-3.5 h-3.5 sm:w-4 sm:h-4 rounded text-[8px] sm:text-[8.5px] font-bold flex items-center justify-center transition-all cursor-pointer ${
                activePill === item
                  ? "bg-[#09090b] text-white shadow-xs"
                  : "text-zinc-600 hover:text-black"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Animated Equalizer Bars - High Contrast for Light Glass */}
      <div className="relative flex items-end justify-between gap-[1.5px] sm:gap-[2.5px] h-12 sm:h-14 px-1 py-0.5">
        {baseHeights.map((h, i) => {
          // Calculate dynamic ripple effect
          const isCyanHighlight = (i >= 11 && i <= 15);
          const dynamicHeight = Math.min(100, Math.max(25, h + Math.sin((i + pulseOffset) * 0.5) * 12));

          return (
            <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
              <motion.div
                animate={{ height: `${dynamicHeight}%` }}
                transition={{ duration: 0.15, ease: "linear" }}
                className={`w-full rounded-xs transition-colors duration-200 ${
                  isCyanHighlight
                    ? "bg-[#0095ff] shadow-[0_0_10px_rgba(0,149,255,0.7)]"
                    : "bg-zinc-800/20 hover:bg-zinc-800/40"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Bottom text summary */}
      <div className="flex items-center justify-between text-[9.5px] sm:text-[10.5px] text-zinc-700 px-1 pt-1 border-t border-black/10">
        <div className="flex items-center gap-1 sm:gap-1.5 text-blue-600 font-bold truncate">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shrink-0" />
          <span className="truncate">99.8% avg uptime</span>
        </div>
        <span className="text-[9px] sm:text-[9.5px] text-zinc-600 font-medium shrink-0">All systems</span>
      </div>
    </div>
  );
}

// ── 4. Bottom Left Visual: Central 3D Cube & 6 Radiating Circular Nodes ──
function CentralCubeVisual() {
  const [activeNode, setActiveNode] = useState(2);

  // Auto cycle active node
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 6);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const nodes = [
    { id: 0, icon: Headphones, label: "Voice", pos: "top-2 sm:top-2.5 left-6 sm:left-8" },
    { id: 1, icon: Headphones, label: "Audio", pos: "top-2 sm:top-2.5 right-6 sm:right-8" },
    { id: 2, icon: GitBranch, label: "Git", pos: "top-1/2 -translate-y-1/2 left-2 sm:left-3" },
    { id: 3, icon: Monitor, label: "App", pos: "top-1/2 -translate-y-1/2 right-2 sm:right-3" },
    { id: 4, icon: Lock, label: "Security", pos: "bottom-2 sm:bottom-2.5 left-6 sm:left-8" },
    { id: 5, icon: Database, label: "Data", pos: "bottom-2 sm:bottom-2.5 right-6 sm:right-8" },
  ];

  return (
    <div className="relative w-full h-24 sm:h-26 md:h-28 flex items-center justify-center overflow-hidden select-none">
      {/* Background ambient glow */}
      <div className="absolute w-28 sm:w-32 h-28 sm:h-32 bg-gradient-to-tr from-[#ff9d31]/20 to-[#e869f2]/20 blur-2xl rounded-full pointer-events-none" />

      {/* Radiating Lines SVG - High Contrast Dark lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 200">
        <line x1="150" y1="100" x2="60" y2="35" stroke="rgba(0,0,0,0.22)" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
        <line x1="150" y1="100" x2="240" y2="35" stroke="rgba(0,0,0,0.22)" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
        <line x1="150" y1="100" x2="45" y2="100" stroke="rgba(0,0,0,0.22)" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
        <line x1="150" y1="100" x2="255" y2="100" stroke="rgba(0,0,0,0.22)" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
        <line x1="150" y1="100" x2="60" y2="165" stroke="rgba(0,0,0,0.22)" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
        <line x1="150" y1="100" x2="240" y2="165" stroke="rgba(0,0,0,0.22)" strokeWidth="1.5" strokeDasharray="4 4" className="animate-pulse" />
      </svg>

      {/* 6 Surrounding Connected Nodes */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {nodes.map((node) => {
          const Icon = node.icon;
          const isActive = activeNode === node.id;
          return (
            <motion.div
              key={node.id}
              animate={{
                scale: isActive ? 1.2 : 1,
                borderColor: isActive ? "#0095ff" : "rgba(0,0,0,0.15)",
                boxShadow: isActive ? "0 0 12px rgba(0,149,255,0.6)" : "0 2px 6px rgba(0,0,0,0.06)",
              }}
              transition={{ duration: 0.3 }}
              className={`absolute ${node.pos} w-5.5 h-5.5 sm:w-6.5 sm:h-6.5 rounded-full bg-white border flex items-center justify-center ${
                isActive ? "text-[#0095ff]" : "text-zinc-800"
              }`}
            >
              <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            </motion.div>
          );
        })}
      </div>

      {/* Central 3D Isometric Cube Hub with smooth floating animation */}
      <motion.div
        animate={{
          y: [0, -4, 0],
          rotateZ: [0, 1, 0, -1, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut",
        }}
        className="relative z-10 flex items-center justify-center cursor-pointer"
      >
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-b from-white via-zinc-100 to-zinc-300 p-0.5 shadow-md border border-black/10 flex items-center justify-center">
          <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center shadow-inner">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#09090b] flex flex-col items-center justify-center shadow-md">
              <span className="text-[9px] sm:text-[10px] font-black brand-gradient-text">
                100%
              </span>
              <span className="text-[6.5px] sm:text-[7px] font-bold text-zinc-300 uppercase tracking-tight -mt-0.5">
                IP OWN
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ── 5. Bottom Right Visual: Stepped Process Roadmap Waterfall Micro-Interaction ──
function SteppedRoadmapVisual() {
  const [activeStep, setActiveStep] = useState(3); // Default Client feedback

  // Progressive Step Advancement loop
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 6);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { id: 0, label: "Brief approval", top: "top-1", left: "left-1 sm:left-3 md:left-4" },
    { id: 1, label: "Content plan", top: "top-6 sm:top-7", left: "left-[14%] sm:left-[16%] md:left-[18%]" },
    { id: 2, label: "Internal review", top: "top-6 sm:top-7", left: "left-[33%] sm:left-[36%] md:left-[40%]" },
    { id: 3, label: "Client feedback", top: "top-12 sm:top-14", left: "left-[33%] sm:left-[36%] md:left-[40%]" },
    { id: 4, label: "Asset export", top: "top-18 sm:top-20", left: "left-[52%] sm:left-[58%] md:left-[64%]" },
    { id: 5, label: "Launch setup", top: "top-24 sm:top-26", left: "left-[68%] sm:left-[74%] md:left-[80%]" },
  ];

  return (
    <div className="relative w-full h-24 sm:h-26 md:h-28 flex items-center justify-center overflow-hidden px-1.5 sm:px-2 select-none">
      {/* Vertical guideline lines - High Contrast */}
      <div className="absolute inset-0 flex justify-between px-3 sm:px-6 pointer-events-none opacity-15">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="w-px h-full bg-gradient-to-b from-transparent via-black to-transparent" />
        ))}
      </div>

      {/* Stepped Process Waterfall Pills */}
      <div className="relative z-10 w-full h-full max-w-2xl py-0.5 sm:py-1">
        {steps.map((step) => {
          const isActive = activeStep === step.id;
          return (
            <motion.div
              key={step.id}
              onClick={() => setActiveStep(step.id)}
              animate={{
                scale: isActive ? 1.06 : 1,
                y: isActive ? -2 : 0,
              }}
              transition={{ duration: 0.25 }}
              className={`absolute ${step.top} ${step.left} cursor-pointer`}
            >
              <div
                className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-md text-[9px] sm:text-[10px] font-semibold transition-all duration-300 shadow-sm whitespace-nowrap ${
                  isActive
                    ? "bg-[#09090b] border-2 border-cyan-400 text-cyan-300 font-bold shadow-[0_0_12px_rgba(0,149,255,0.4)]"
                    : "bg-white/90 border border-black/15 text-zinc-800 hover:border-black/30"
                }`}
              >
                {step.label}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ── 6. Bottom Right Visual: Honest Advice & Vendor Neutral Decision Micro-Interaction ──
function HonestAdviceVisual() {
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % 3);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  const items = [
    { label: "Off-the-shelf tool?", action: "We'll suggest it (Save $40k)" },
    { label: "Over-engineered MVP?", action: "Lean build in 4 weeks" },
    { label: "Vendor Lock-in?", action: "Zero lock-in, 100% IP" },
  ];

  return (
    <div className="relative w-full h-24 sm:h-26 md:h-28 flex flex-col items-center justify-center p-2 select-none overflow-hidden">
      <div className="absolute w-32 h-20 bg-emerald-500/10 blur-xl rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-[270px] flex flex-col gap-1.5">
        {items.map((item, idx) => {
          const isActive = activeTab === idx;
          return (
            <motion.div
              key={idx}
              animate={{
                scale: isActive ? 1.02 : 0.98,
                borderColor: isActive ? "rgba(16,185,129,0.5)" : "rgba(0,0,0,0.1)",
              }}
              transition={{ duration: 0.25 }}
              className={`flex items-center justify-between px-2.5 py-1.5 rounded-xl border text-[10px] sm:text-[11px] font-medium transition-all shadow-xs ${
                isActive
                  ? "bg-white text-zinc-900 shadow-sm"
                  : "bg-white/60 text-zinc-600"
              }`}
            >
              <span className="truncate font-semibold text-zinc-800">{item.label}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[8.5px] sm:text-[9px] font-bold shrink-0 ${
                  isActive
                    ? "bg-emerald-500 text-white"
                    : "bg-zinc-200/80 text-zinc-700"
                }`}
              >
                {item.action}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

// ── Main Why Us Section Export ──
// ── Original 6 WhyUs Items formatted in clean icon-badge style matching Image 2 layout ──
const ORIGINAL_WHY_US_ITEMS = [
  {
    id: 1,
    title: "Senior Engineers, Not Juniors On Your Account",
    desc: "Every engagement is led by someone with 8+ years of production experience. We name them in the SOW. You interview them before kickoff.",
    icon: UserCheck,
    isCream: true,
  },
  {
    id: 2,
    title: "Fixed-Scope Options With No Surprise Invoices",
    desc: "Three engagement models: Fixed Price, Time & Materials, Dedicated Team. Published rates. Written scope. Change requests priced before work starts.",
    icon: Receipt,
    isCream: false,
  },
  {
    id: 3,
    title: "Working-Hour Overlap In Your Time Zone",
    desc: "Minimum 4-hour overlap with your daytime, guaranteed in writing. Standups run in your morning, not our night.",
    icon: Clock,
    isCream: true,
  },
  {
    id: 4,
    title: "You Own 100% Of The Code And IP",
    desc: "Transferred on payment. Repository handed over. No lock-in, no licensing games, no \"our platform\" you can't leave.",
    icon: Key,
    isCream: false,
  },
  {
    id: 5,
    title: "Security & Compliance Built Into Delivery",
    desc: "SOC 2 and ISO 27001 aligned practices. GDPR, HIPAA and PCI DSS aware. NDA signed before we see requirements.",
    icon: ShieldCheck,
    isCream: true,
  },
  {
    id: 6,
    title: "We Tell You No When The Project Doesn't Need Us",
    desc: "If off-the-shelf software solves your problem, we'll say so. If your MVP doesn't need $150K of engineering, we'll say that too.",
    icon: HeartHandshake,
    isCream: false,
  },
];

export default function WhyUsSection({ onNavigate, sectionData }) {
  const d = sectionData || {};
  return (
    <section 
      id="why-us" 
      className="w-full bg-white pt-16 sm:pt-20 lg:pt-24 pb-16 sm:pb-20 lg:pb-24 overflow-hidden text-black"
    >
      <div className="max-w-8xl mx-auto px-4 sm:px-8 lg:px-14">
        
        {/* ── Header row: heading left, description right ── */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-10 mb-8 sm:mb-10 lg:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[#ff9d31] text-[10px] sm:text-xs xl:text-sm font-semibold uppercase tracking-[0.15em]">
              Why Us &middot; Perks &amp; Guarantees
            </p>
            <h2 className="mt-2 pb-1 font-urbanist font-medium max-w-2xl text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] tracking-normal text-black">
              Six Things We Can Prove{" "}
              <span className="font-medium brand-gradient-text">
                Before
              </span>{" "}
              The Invoice.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start lg:items-end gap-3 max-w-sm pt-0.5"
          >
            <p className="ty-body lg:text-right lg:text-xs text-zinc-600">
              Why ambitious companies and fast-moving teams choose ProbeSoft over traditional agencies and bloated consultancies.
            </p>
            <button
              type="button"
              onClick={() => onNavigate && onNavigate("about")}
              className="btn-skew-fill group shrink-0"
            >
              <span>Learn About Us</span>
              <ArrowUpRight className="btn-arrow w-3.5 h-3.5" />
            </button>
          </motion.div>
        </div>

        {/* ── BENTO GRID: 6 CLEAN ELEGANT CARDS WITH ORIGINAL CONTENT & BACKGROUNDS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {ORIGINAL_WHY_US_ITEMS.map((item, idx) => {
            const IconComponent = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`relative isolate overflow-hidden rounded-3xl p-7 sm:p-8 transition-all duration-300 hover:scale-[1.015] hover:shadow-lg flex flex-col justify-start text-left ${
                  item.isCream
                    ? "bg-[#f7f4ee] border border-stone-200/80 shadow-2xs"
                    : "card-gradient border border-orange-200/60 shadow-2xs"
                }`}
              >
                {/* Top Icon */}
                <IconComponent className="w-8 h-8 sm:w-9 sm:h-9 text-[#ff9d31] stroke-[1.8] mb-5 sm:mb-6 shrink-0" />

                {/* Card Title */}
                <h3 className="font-urbanist font-bold text-[#18181b] text-lg sm:text-[19px] leading-[1.3] tracking-tight mb-3">
                  {item.title}
                </h3>

                {/* Card Description */}
                <p className="ty-body text-[13px] sm:text-[14px] leading-relaxed text-[#52525b] font-normal">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
