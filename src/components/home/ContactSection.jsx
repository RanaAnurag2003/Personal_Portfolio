import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X, Send, CheckCircle2 } from "lucide-react";
import {
  BuzzworthySectionTag,
  BuzzworthyLineAnim,
  BuzzworthyCircleLink,
  BuzzworthyTextReveal,
} from "../common/BuzzworthyElements";
import { pauseLenis, resumeLenis } from "../../js/motion/smoothScroll";

function DribbbleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" />
      <path d="M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" />
      <path d="M8.56 2.75c4.37 6 6 9.42 8 17.72" />
    </svg>
  );
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94z" />
    </svg>
  );
}

function BehanceIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 7h-7v2h7V7zm-7.7 5.7c0-2.6 1.9-4.7 4.6-4.7 2.8 0 4.6 2.1 4.6 4.7 0 .3 0 .7-.1 1h-7.2c.2 1.4 1.2 2.3 2.7 2.3 1.1 0 2-.5 2.4-1.3l1.8.8c-.8 1.5-2.3 2.3-4.2 2.3-2.9 0-4.6-2.2-4.6-5.1zm4.6-3c-1.4 0-2.4.9-2.6 2.1h5.1c-.1-1.2-1.1-2.1-2.5-2.1zM2 6h5.8c2.4 0 4.1 1.2 4.1 3.2 0 1.2-.6 2.2-1.7 2.7 1.4.5 2.2 1.6 2.2 3.1 0 2.3-1.9 3.6-4.5 3.6H2V6zm2.4 5.3h3.2c1.2 0 2-.6 2-1.6 0-1.1-.8-1.6-2-1.6H4.4v3.2zm0 5h3.4c1.3 0 2-.6 2-1.8 0-1.2-.9-1.8-2.2-1.8H4.4v3.6z" />
    </svg>
  );
}

const SERVICE_LINKS = [
  "UI/UX Architecture",
  "Design Systems",
  "Front-End Engineering",
  "Motion Design & WebGL",
  "Creative Art Direction",
  "Performance & SEO",
];

const SOCIAL_LINKS = [
  { name: "LINKEDIN", href: "https://linkedin.com", icon: LinkedInIcon },
  { name: "DRIBBBLE", href: "https://dribbble.com", icon: DribbbleIcon },
  { name: "BEHANCE", href: "https://behance.net", icon: BehanceIcon },
  { name: "INSTAGRAM", href: "https://instagram.com", icon: InstagramIcon },
];

export default function ContactSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle");

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ submitting: false, submitted: false, error: null });

  const contactEmail = "rana.anurag2003@gmail.com";

  // Stop Lenis smooth scroll while interactive modal dialog is open
  useEffect(() => {
    if (isModalOpen) {
      pauseLenis();
    } else {
      resumeLenis();
    }
  }, [isModalOpen]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ submitting: false, submitted: false, error: "Please fill in all required fields." });
      return;
    }

    setStatus({ submitting: true, submitted: false, error: null });
    setTimeout(() => {
      setStatus({ submitting: false, submitted: true, error: null });
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => {
        setIsModalOpen(false);
        setStatus({ submitting: false, submitted: false, error: null });
      }, 2000);
    }, 800);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus("submitting");
    setTimeout(() => {
      setNewsletterStatus("success");
      setNewsletterEmail("");
      setTimeout(() => setNewsletterStatus("idle"), 3500);
    }, 600);
  };

  return (
    <footer
      id="contact"
      data-reveal-footer
      className="relative w-full bg-[#09090b] text-white pt-24 sm:pt-32 pb-16 sm:pb-24 px-6 sm:px-10 lg:px-16 overflow-hidden select-none border-t border-zinc-800"
    >
      <div className="max-w-[1450px] mx-auto relative z-10 flex flex-col justify-between">
        
        {/* ── Massive Buzzworthy Signature "LET'S TALK" Headline ── */}
        <div className="pb-8 sm:pb-14">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <BuzzworthyTextReveal as="div">
              <h2
                onClick={() => setIsModalOpen(true)}
                className="text-6xl sm:text-8xl md:text-9xl lg:text-[10.5vw] font-black uppercase font-montserrat tracking-tighter leading-none hover:text-zinc-300 transition-colors cursor-pointer text-white"
              >
                LET’S TALK
              </h2>
            </BuzzworthyTextReveal>

            <div className="shrink-0">
              <BuzzworthyCircleLink
                text="OPEN INQUIRY"
                onClick={() => setIsModalOpen(true)}
              />
            </div>
          </div>
        </div>

        {/* Buzzworthy Signature Line Divider */}
        <BuzzworthyLineAnim className="py-4" />

        {/* ── 3. Middle Grid: Studio Direct Info & Service Directory ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-14 py-12 border-b border-zinc-800">
          
          {/* Col 1: Direct Contact & Location */}
          <div className="md:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2 font-bold">
                DIRECT EMAIL INQUIRIES
              </span>
              <a
                href={`mailto:${contactEmail}`}
                data-text-roll
                className="text-xl sm:text-2xl lg:text-3xl font-bold font-montserrat text-white hover:text-zinc-300 transition-colors inline-block"
              >
                {contactEmail}
              </a>
            </div>

            <div className="pt-4">
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2 font-bold">
                OPERATIONAL BASE
              </span>
              <p className="text-zinc-300 text-sm font-mono leading-relaxed font-medium">
                GLOBAL CREATIVE PRACTICE<br />
                REMOTE & ONSITE DEPLOYMENT WORLDWIDE
              </p>
            </div>
          </div>

          {/* Col 2: Services Directory */}
          <div className="md:col-span-3">
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-4 font-bold">
              CAPABILITIES
            </span>
            <ul className="flex flex-col gap-2.5 list-none p-0 m-0">
              {SERVICE_LINKS.map((item) => (
                <li key={item}>
                  <span className="text-xs sm:text-sm font-mono text-zinc-300 hover:text-white transition-colors cursor-default font-semibold">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Newsletter & Dispatch */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-2 font-bold">
                STAY CONNECTED
              </span>
              <p className="text-zinc-400 text-xs sm:text-sm font-mono leading-relaxed mb-6 font-medium">
                Receive curated dispatches on UI architecture, motion design, and product engineering.
              </p>

              <form onSubmit={handleNewsletterSubmit} className="relative">
                <div className="flex items-center border-b-2 border-white/30 pb-2 transition-colors focus-within:border-white">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full bg-transparent border-none outline-none text-white placeholder-zinc-500 text-xs sm:text-sm font-mono font-medium"
                    required
                  />
                  <button
                    type="submit"
                    className="shrink-0 p-2 text-white hover:text-zinc-300 transition-colors bg-transparent border-none cursor-pointer"
                    aria-label="Subscribe"
                  >
                    <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                  </button>
                </div>

                {newsletterStatus === "success" && (
                  <span className="text-emerald-400 text-xs font-mono mt-2 block font-semibold animate-fade-in">
                    ✓ Subscribed to dispatch.
                  </span>
                )}
              </form>
            </div>

            {/* Direct Quick Action Button */}
            <div className="pt-8">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full py-4 rounded-full bg-white text-black text-xs sm:text-sm font-bold font-mono uppercase tracking-widest hover:bg-zinc-200 transition-all cursor-pointer shadow-lg active:scale-98"
              >
                REQUEST COLLABORATION PROPOSAL
              </button>
            </div>
          </div>

        </div>

        {/* ── 4. Bottom Footer Bar: Copyright & Social Links ── */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-zinc-500 font-semibold">
          <div>
            &copy; {new Date().getFullYear()} ALL RIGHTS RESERVED. CRAFTED WITH OBSESSIVE DISCIPLINE.
          </div>

          <div className="flex items-center gap-6 sm:gap-8">
            {SOCIAL_LINKS.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                data-text-roll
                className="text-zinc-400 hover:text-white transition-colors font-mono tracking-wider no-underline font-bold"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* ── Interactive Inquiry Modal ── */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              className="relative w-full max-w-xl bg-[#16161a] border border-white/20 rounded-[32px] p-8 sm:p-12 shadow-2xl z-10 text-white"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors border-none cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[2.5]" />
              </button>

              <div className="mb-8">
                <BuzzworthySectionTag label="INITIATE PROJECT" />
                <h3 className="text-3xl sm:text-4xl font-extrabold uppercase font-montserrat text-white tracking-tight mt-3">
                  LET’S CREATE SOMETHING BUZZWORTHY.
                </h3>
                <p className="text-zinc-400 text-xs sm:text-sm font-mono mt-2">
                  Tell us about your project, timeline, and strategic goals.
                </p>
              </div>

              {status.submitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <CheckCircle2 className="w-16 h-16 text-white mb-4" />
                  <h4 className="text-2xl font-bold font-montserrat uppercase text-white">
                    MESSAGE TRANSMITTED
                  </h4>
                  <p className="text-zinc-400 text-xs font-mono mt-2">
                    We will review your inquiry and reply within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2 font-bold">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Alex Morgan"
                      required
                      className="w-full px-5 py-3.5 rounded-2xl bg-[#09090b] border border-zinc-700 text-white placeholder-zinc-500 text-sm font-mono focus:border-white focus:bg-[#09090b] outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2 font-bold">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      required
                      className="w-full px-5 py-3.5 rounded-2xl bg-[#09090b] border border-zinc-700 text-white placeholder-zinc-500 text-sm font-mono focus:border-white focus:bg-[#09090b] outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-zinc-400 uppercase tracking-wider mb-2 font-bold">
                      PROJECT DETAILS *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Brief overview of the scope, goals, and desired timeframe..."
                      required
                      className="w-full px-5 py-3.5 rounded-2xl bg-[#09090b] border border-zinc-700 text-white placeholder-zinc-500 text-sm font-mono focus:border-white focus:bg-[#09090b] outline-none transition-all resize-none"
                    />
                  </div>

                  {status.error && (
                    <span className="text-red-400 text-xs font-mono">
                      {status.error}
                    </span>
                  )}

                  <button
                    type="submit"
                    disabled={status.submitting}
                    className="w-full py-4 mt-2 rounded-full bg-white text-black font-bold font-mono text-xs sm:text-sm uppercase tracking-widest hover:bg-zinc-200 transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
                  >
                    {status.submitting ? (
                      <span>TRANSMITTING...</span>
                    ) : (
                      <>
                        <span>TRANSMIT INQUIRY</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
