import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, X, Send, CheckCircle2 } from "lucide-react";
import { BuzzworthyLineAnim } from "../common/BuzzworthyElements";
import { pauseLenis, resumeLenis } from "../../js/motion/smoothScroll";
import { sendContactMessage } from "../../lib/sendContact";
import { toastSent, toastSendFailed, toastResume, copyEmail } from "../../lib/notify";

const SERVICES_LIST = [
  "Scalable Softwares",
  "Web Applications",
  "Backend & APIs",
  "Databases & Cloud",
  "Payments & Integrations",
  "DevOps & Deployment",
  "Frontend Architecture",
  "System Architecture",
];

const SOCIAL_LINKS = [
  { name: "GitHub", href: "https://github.com/RanaAnurag2003" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/anurag-rana28" },
  { name: "Email", href: "https://mail.google.com/mail/?view=cm&fs=1&to=rana.anurag2003@gmail.com" },
];

const RESUME_URL = "/Anurag_Rana_Resume.pdf";
const downloadResume = () => {
  toastResume();
  const a = document.createElement("a");
  a.href = RESUME_URL;
  a.download = "Anurag_Rana_Resume.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
};

/**
 * Buzzworthy Studio Exact Re-creation: #footer (Grand Editorial Footer & Contact)
 * Features oversized 'LET'S TALK' headline, hexagon line dividers,
 * Studio/Services/Work triad, 10-item services list, newsletter dispatch form,
 * and interactive collaboration modal.
 */
export default function ContactSection({ onNavigate }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Form submission state for modal
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    budget: "$10k - $25k",
    message: "",
  });

  const handleOpenModal = () => {
    setModalOpen(true);
    pauseLenis();
  };

  // Floating corner button (in the site frame) opens this form from anywhere on the page
  useEffect(() => {
    const open = () => handleOpenModal();
    window.addEventListener("open-contact-form", open);
    return () => window.removeEventListener("open-contact-form", open);
  }, []);

  const handleCloseModal = () => {
    setModalOpen(false);
    resumeLenis();
  };

  // Contact sending state (EmailJS)
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [quickSending, setQuickSending] = useState(false);
  const [quickError, setQuickError] = useState("");

  // "Get in Touch" box: sends just the visitor's email so I can reach out
  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail || quickSending) return;
    setQuickError("");
    setQuickSending(true);
    try {
      await sendContactMessage({ name: "", email: newsletterEmail, message: "" });
      toastSent();
      setSubscribed(true);
      setTimeout(() => {
        setNewsletterEmail("");
        setSubscribed(false);
      }, 3500);
    } catch (err) {
      console.error("EmailJS quick send error:", err);
      toastSendFailed();
      setQuickError(err?.text || err?.message || "Couldn't send. Please email me directly.");
    } finally {
      setQuickSending(false);
    }
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSendError("");
    setSending(true);
    try {
      await sendContactMessage(formData);
      toastSent();
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        handleCloseModal();
        setFormData({ name: "", email: "", budget: "", message: "" });
      }, 2800);
    } catch (err) {
      console.error("EmailJS contact error:", err);
      toastSendFailed();
      const detail = err?.text || err?.message;
      setSendError(
        detail
          ? `Message couldn't be sent (${detail}). Please email me at rana.anurag2003@gmail.com.`
          : "Message couldn't be sent. Please email me at rana.anurag2003@gmail.com."
      );
    } finally {
      setSending(false);
    }
  };

  const scrollTo = (id) => {
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        if (window.__lenis) {
          window.__lenis.scrollTo(el, { offset: -30 });
        } else {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  };

  return (
    <>
      <footer
        id="footer"
        className="relative w-full bg-transparent text-white pt-24 sm:pt-36 pb-16 sm:pb-24 px-6 sm:px-10 lg:px-16 overflow-hidden select-none"
      >
        <div className="max-w-[1440px] mx-auto">

          {/* ── 1. Top Oversized Headline: LET'S TALK with red TALK. ── */}
          <div className="mb-8 sm:mb-16">
            <button
              onClick={handleOpenModal}
              className="group flex items-center gap-4 text-left cursor-pointer bg-transparent border-none p-0 w-full"
            >
              <h2 className="font-buzzworthy text-6xl sm:text-8xl md:text-9xl lg:text-[11.5vw] uppercase tracking-tight leading-none flex items-center gap-4 sm:gap-8">
                <span className="text-white">LET’S </span>
                <span className="text-[#ef4444] transition-colors duration-200">
                  TALK
                  <span className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-[#ef4444] inline-block ml-3 sm:ml-5 mb-1 transition-transform group-hover:scale-125" />
                </span>
              </h2>
            </button>
          </div>

          {/* ── 2. Editorial 3-Column Grid: Studio (Left), Services (Center), Services/Work (Right) ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start mb-10 sm:mb-24">

            {/* Left Column (bs-xl-4): Studio & Address */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <button
                  onClick={() => scrollTo("intro")}
                  className="group flex items-center gap-3 text-left cursor-pointer bg-transparent border-none p-0"
                >
                  <h3 className="font-buzzworthy text-5xl sm:text-7xl lg:text-8xl uppercase tracking-tight text-white group-hover:text-[#ef4444] transition-colors duration-200 leading-none">
                    About
                    <span className="w-2.5 h-2.5 rounded-full bg-white group-hover:bg-[#ef4444] transition-colors duration-200 inline-block ml-3 mb-1" />
                  </h3>
                </button>

                <address className="mt-5 sm:mt-8 not-italic text-xs sm:text-sm font-mono tracking-[0.16em] uppercase text-zinc-400 leading-loose">
                  Noida, Uttar Pradesh, India<br />
                  Open to full-time roles<br />
                  <a href="mailto:rana.anurag2003@gmail.com" onClick={copyEmail} className="hover:text-[#ef4444] transition-colors duration-200 normal-case">rana.anurag2003@gmail.com</a>
                </address>
              </div>
            </div>

            {/* Middle Column (bs-xl-4): 10-Item Services Directory */}
            <div className="lg:col-span-4">
              <ul className="flex flex-wrap gap-2 sm:block sm:space-y-2.5 font-mono text-[10px] sm:text-[13px] tracking-[0.12em] sm:tracking-[0.18em] uppercase text-zinc-400">
                {SERVICES_LIST.map((srv, idx) => (
                  <li key={idx}>
                    <button
                      onClick={handleOpenModal}
                      className="hover:text-[#ef4444] transition-colors duration-200 cursor-pointer text-left uppercase px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.03] sm:px-0 sm:py-0 sm:rounded-none sm:border-none sm:bg-transparent"
                    >
                      {srv}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column (bs-xl-4): Giant SERVICES & WORK with Divider */}
            <div className="lg:col-span-4 flex flex-row lg:flex-col justify-between gap-6 lg:gap-0 lg:space-y-10">
              {/* Giant RESUME Link (downloads CV) */}
              <button
                onClick={downloadResume}
                className="group flex items-center justify-start lg:justify-end gap-3 text-left cursor-pointer bg-transparent border-none p-0"
              >
                <h3 className="font-buzzworthy text-[42px] sm:text-7xl lg:text-8xl uppercase tracking-tight text-white group-hover:text-[#ef4444] transition-colors duration-200 leading-none lg:text-right">
                  Resume
                  <span className="w-2.5 h-2.5 rounded-full bg-white group-hover:bg-[#ef4444] transition-colors duration-200 inline-block ml-3 mb-1" />
                </h3>
              </button>

              {/* Giant WORK Link */}
              <button
                onClick={() => scrollTo("work")}
                className="group flex items-center justify-start lg:justify-end gap-3 text-left cursor-pointer bg-transparent border-none p-0"
              >
                <h3 className="font-buzzworthy text-[42px] sm:text-7xl lg:text-8xl uppercase tracking-tight text-white group-hover:text-[#ef4444] transition-colors duration-200 leading-none lg:text-right">
                  Work
                  <span className="w-2.5 h-2.5 rounded-full bg-white group-hover:bg-[#ef4444] transition-colors duration-200 inline-block ml-3 mb-1" />
                </h3>
              </button>
            </div>
          </div>

          {/* ── 3. Bottom Row: Newsletter Subscription + Copyright + Social Links ── */}
          <div className="pt-8 sm:pt-14 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end">

            {/* Newsletter Dispatch Form (bs-xl-5) */}
            <div className="lg:col-span-5">
              <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-zinc-400 hover:text-[#ef4444] transition-colors duration-200 mb-4 cursor-default">
                Get in Touch
              </h4>
              <form onSubmit={handleNewsletterSubmit} className="relative flex items-center">
                <input
                  type="email"
                  placeholder="Your Email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="w-full bg-transparent border-b border-white/30 focus:border-[#ef4444] py-2 text-xs sm:text-sm font-mono tracking-wider text-white placeholder-zinc-600 outline-none transition-colors pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-white hover:text-[#ef4444] transition-colors duration-200 bg-transparent border-none cursor-pointer p-1"
                  title="Subscribe"
                >
                  <ArrowUpRight className="w-5 h-5 stroke-[2.5]" />
                </button>
              </form>
              {subscribed && (
                <span className="block mt-2 text-[11px] font-mono text-[#ef4444] tracking-widest uppercase">
                  ✓ Thanks! I&apos;ll be in touch
                </span>
              )}
              {quickSending && (
                <span className="block mt-2 text-[11px] font-mono text-zinc-400 tracking-widest uppercase">Sending...</span>
              )}
              {quickError && (
                <span className="block mt-2 text-[11px] font-mono text-[#ef4444] tracking-wider">{quickError}</span>
              )}
            </div>

            {/* Copyright & Social Links (bs-xl-7) */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <small className="text-xs font-mono uppercase tracking-[0.18em] text-zinc-500 hover:text-[#ef4444] transition-colors duration-200 cursor-default">
                &copy;2024 Anurag Rana
              </small>

              <ul className="flex flex-wrap items-center gap-2 sm:gap-6 text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-zinc-400">
                {SOCIAL_LINKS.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      onClick={s.name === "Email" ? copyEmail : undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#ef4444] transition-colors duration-200 inline-block px-3 py-1.5 rounded-full border border-white/15 sm:p-0 sm:border-none sm:rounded-none"
                    >
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </footer>

      {/* ── Interactive Collaboration Inquiry Modal ── */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 md:p-10 select-none">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Dialog Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl rounded-[24px] bg-[#141418] border border-white/15 p-8 sm:p-12 shadow-[0_30px_90px_rgba(0,0,0,0.9)] z-10 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-6 right-6 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer bg-transparent"
                title="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-8">
                <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-zinc-400">
                  Get In Touch
                </span>
                <h3 className="font-buzzworthy text-4xl sm:text-5xl uppercase tracking-tight text-white mt-2 leading-none">
                  Let’s work together.
                </h3>
              </div>

              {formSubmitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center">
                  <CheckCircle2 className="w-16 h-16 text-white mb-4 animate-bounce" />
                  <h4 className="font-buzzworthy text-2xl uppercase tracking-wider text-white">
                    Message Received
                  </h4>
                  <p className="mt-2 text-xs font-mono uppercase tracking-widest text-zinc-400">
                    Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleModalSubmit} className="space-y-6">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-zinc-400 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-[12px] px-4 py-3 text-sm text-white font-mono placeholder-zinc-600 outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-zinc-400 mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full bg-white/[0.04] border border-white/10 rounded-[12px] px-4 py-3 text-sm text-white font-mono placeholder-zinc-600 outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-widest text-zinc-400 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about the role, team or project..."
                      className="w-full bg-white/[0.04] border border-white/10 rounded-[12px] px-4 py-3 text-sm text-white font-mono placeholder-zinc-600 outline-none focus:border-white transition-colors resize-none"
                    />
                  </div>

                  {sendError && (
                    <p className="text-[11px] font-mono text-[#ef4444] tracking-wider">{sendError}</p>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full py-4 rounded-full bg-white hover:bg-zinc-200 text-black font-buzzworthy text-lg uppercase tracking-wider transition-all duration-300 shadow-xl cursor-pointer border-none flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-wait"
                  >
                    <span>{sending ? "Sending..." : "Send Message"}</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
