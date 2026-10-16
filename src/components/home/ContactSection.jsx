import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X, Send, CheckCircle2 } from "lucide-react";

// Crisp SVG Icons matching exact visual style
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
      <path d="M22 7h-7v2h7V7zm-7.7 5.7c0-2.6 1.9-4.7 4.6-4.7 2.8 0 4.6 2.1 4.6 4.7 0 .3 0 .7-.1 1h-7.2c.2 1.4 1.2 2.3 2.7 2.3 1.1 0 2-.5 2.4-1.3l1.8.8c-.8 1.5-2.3 2.3-4.2 2.3-2.9 0-4.6-2.2-4.6-5.1zm4.6-3c-1.4 0-2.4.9-2.6 2.1h5.1c-.1-1.2-1.1-2.1-2.5-2.1zM2 6h5.8c2.4 0 4.1 1.2 4.1 3.2 0 1.2-.6 2.2-1.7 2.7 1.4.5 2.2 1.6 2.2 3.1 0 2.3-1.9 3.6-4.5 3.6H2V6zm2.4 5.3h3.2c1.2 0 2-.6 2-1.6 0-1.1-.8-1.6-2-1.6H4.4v3.2zm0 5h3.4c1.3 0 2.2-.6 2.2-1.8 0-1.2-.9-1.8-2.2-1.8H4.4v3.6z" />
    </svg>
  );
}

export default function ContactSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ submitting: false, submitted: false, error: null });

  const contactEmail = "rana.anurag2003@gmail.com";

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

  return (
    <section
      id="contact"
      className="relative w-full text-zinc-950 pt-28 sm:pt-36 md:pt-44 pb-24 sm:pb-36 min-h-[90vh] flex flex-col justify-center px-6 sm:px-10 overflow-hidden rounded-t-[44px] sm:rounded-t-[60px] shadow-[0_-35px_90px_rgba(0,0,0,0.22)] border-t border-zinc-200/80 z-40 bg-[#f4f5f8]"
    >
      {/* ── Realistic Ethereal Cloud Texture Background ── */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        {/* Soft Organic Cloud Shapes */}
        <div className="absolute -top-[15%] left-[5%] w-[60vw] h-[60vw] rounded-full bg-white blur-[90px] opacity-95" />
        <div className="absolute top-[20%] right-[0%] w-[50vw] h-[50vw] rounded-full bg-white blur-[110px] opacity-90" />
        <div className="absolute bottom-[0%] left-[25%] w-[65vw] h-[45vw] rounded-full bg-white blur-[100px] opacity-95" />
        <div className="absolute -bottom-[10%] right-[10%] w-[55vw] h-[55vw] rounded-full bg-[#f8f9fc] blur-[90px] opacity-90" />

        {/* Ambient Cloud Mist Vector Matrix */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.20] mix-blend-overlay">
          <filter id="contactCloudFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.85 0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#contactCloudFilter)" fill="#9498a4" />
        </svg>

        {/* Soft Radial Vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.75)_0%,rgba(244,245,248,0.4)_50%,rgba(230,234,242,0.6)_100%)]" />
      </div>

      <div className="max-w-[1350px] mx-auto relative z-10 flex flex-col items-center justify-center text-center">
        
        {/* ── 1. Top Badge: Available for New Project ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-zinc-200/80 shadow-[0_4px_16px_rgba(0,0,0,0.06)] mb-8 sm:mb-10 cursor-default select-none"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
          </span>
          <span className="text-xs sm:text-sm font-medium text-zinc-800 tracking-tight">
            Available for New Project
          </span>
        </motion.div>

        {/* ── 2. Massive Headline: HAVE A PROJECT IN MIND? ── */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-black text-[#111111] uppercase tracking-tight font-montserrat text-center leading-[1.05] max-w-5xl select-none"
        >
          HAVE A PROJECT IN MIND?
        </motion.h2>

        {/* ── 3. Subtitle Description ── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-zinc-600 text-sm sm:text-base md:text-lg max-w-2xl sm:max-w-3xl text-center font-normal leading-relaxed mt-4 sm:mt-6 select-none"
        >
          Together, we can create something clear and impactful. Let&apos;s collaborate to bring our ideas to life in a way that resonates with everyone.
        </motion.p>

        {/* ── 4. Center CTA Button: Contact Me ↗ ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10"
        >
          <button
            onClick={() => setIsModalOpen(true)}
            className="group relative inline-flex items-center gap-2.5 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#161618] hover:bg-black text-white font-medium text-sm sm:text-base tracking-wide shadow-[0_12px_32px_rgba(0,0,0,0.22)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.32)] transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer border-none"
          >
            <span>Contact Me</span>
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>

        {/* ── 5. Bottom Social Navigation Pills Dock ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 sm:mt-28 md:mt-32 w-full flex flex-wrap items-center justify-center gap-3 sm:gap-4 select-none"
        >
          {/* Avatar Pill */}
          <div className="flex items-center gap-2.5 pl-1.5 pr-4 sm:pr-5 py-1.5 rounded-full bg-[#18181a] text-white shadow-[0_6px_20px_rgba(0,0,0,0.18)] hover:scale-105 transition-all duration-300 cursor-pointer">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border border-white/20 bg-zinc-800">
              <img
                src="/Friendly Bearded Professional with Headphones.png"
                alt="Prince Patel"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <span className="text-xs sm:text-sm font-medium tracking-tight">
              Prince Patel
            </span>
          </div>

          {/* Dribbble Pill */}
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-zinc-200/80 text-zinc-800 text-xs sm:text-sm font-medium shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 hover:text-black transition-all duration-200"
          >
            <DribbbleIcon className="w-4 h-4 text-zinc-700" />
            <span>Dribbble</span>
          </a>

          {/* Instagram Pill */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-zinc-200/80 text-zinc-800 text-xs sm:text-sm font-medium shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 hover:text-black transition-all duration-200"
          >
            <InstagramIcon className="w-4 h-4 text-zinc-700" />
            <span>Instagram</span>
          </a>

          {/* LinkedIn Pill */}
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-zinc-200/80 text-zinc-800 text-xs sm:text-sm font-medium shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 hover:text-black transition-all duration-200"
          >
            <LinkedInIcon className="w-4 h-4 text-zinc-700" />
            <span>LinkedIn</span>
          </a>

          {/* Behance Pill */}
          <a
            href="https://behance.net"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-zinc-200/80 text-zinc-800 text-xs sm:text-sm font-medium shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 hover:text-black transition-all duration-200"
          >
            <BehanceIcon className="w-4 h-4 text-zinc-700" />
            <span>Behance</span>
          </a>
        </motion.div>

      </div>

      {/* ── 6. Interactive Contact Modal Popup ── */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 28 }}
              className="relative w-full max-w-lg bg-[#141416] text-white rounded-3xl p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.5)] border border-white/10 z-10"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-montserrat">Let&apos;s Connect</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                    Direct Email: <span className="text-white font-mono">{contactEmail}</span>
                  </p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border-none cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    required
                    className="w-full px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/10 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alex@company.com"
                    required
                    className="w-full px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/10 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider block mb-1.5">
                    Project Details
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Tell me about your project, timeline, and goals..."
                    required
                    className="w-full px-4 py-3 rounded-2xl bg-white/[0.04] border border-white/10 text-white text-sm placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-colors resize-none"
                  />
                </div>

                {status.error && (
                  <div className="text-rose-400 text-xs font-mono bg-rose-500/10 border border-rose-500/20 p-3 rounded-xl">
                    {status.error}
                  </div>
                )}

                {status.submitted && (
                  <div className="text-emerald-400 text-xs font-mono bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Thank you! Your message has been sent successfully.</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status.submitting}
                  className="w-full mt-2 py-3.5 rounded-full bg-white text-black hover:bg-zinc-200 font-bold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer border-none"
                >
                  <span>{status.submitting ? "Sending..." : "Send Message"}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
