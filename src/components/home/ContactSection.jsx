import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94z" />
  </svg>
);

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: null
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ submitting: false, submitted: false, error: "Please fill in all required fields." });
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setStatus({ submitting: false, submitted: false, error: "Please enter a valid email address." });
      return;
    }

    setStatus({ submitting: true, submitted: false, error: null });

    // Simulate submission state safely
    setTimeout(() => {
      setStatus({
        submitting: false,
        submitted: true,
        error: null
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 800);
  };

  return (
    <section id="contact" className="relative bg-[#09090b] text-white py-20 sm:py-28 border-t border-white/10">
      
      {/* Background Decorative Radial */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(229,135,31,0.08),transparent_50%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-4 py-1.5 mb-4 shadow-sm"
          >
            <span className="text-xs font-semibold tracking-wider text-[#ff9d31] uppercase">
              Get In Touch
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight"
          >
            Let's <span className="brand-gradient-text">Connect</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-sm sm:text-base text-zinc-400 font-normal leading-relaxed"
          >
            Have an upcoming project, freelance inquiry, or technical leadership role? Send a message and let's start a conversation.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-white/5 border border-white/10 p-7 sm:p-9 backdrop-blur-xl shadow-2xl"
          >
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight mb-3">
                Prince Kumar Patel
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed mb-8">
                Full-Stack Developer & Digital Solutions Expert available for select opportunities, enterprise engineering, and custom web application development.
              </p>

              <div className="space-y-6">
                
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-2xl bg-[#ff9d31]/20 border border-[#ff9d31]/30 flex items-center justify-center text-[#ff9d31] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-400 block uppercase tracking-wider">Email</span>
                    <a href="mailto:prince.patel@example.com" className="text-sm font-semibold text-white hover:text-[#ff9d31] transition-colors">
                      prince.patel@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-2xl bg-[#ff9d31]/20 border border-[#ff9d31]/30 flex items-center justify-center text-[#ff9d31] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-zinc-400 block uppercase tracking-wider">Location</span>
                    <span className="text-sm font-semibold text-white">
                      India / Remote Worldwide
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10 pt-6 border-t border-white/10">
              <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-3">
                Social Links
              </span>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/IMPRINCE09"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all border border-white/10"
                >
                  <GithubIcon className="w-4 h-4 text-[#ff9d31]" />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com/in/princekumarpatel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-all border border-white/10"
                >
                  <LinkedinIcon className="w-4 h-4 text-[#ff9d31]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 rounded-3xl bg-white/5 border border-white/10 p-7 sm:p-9 backdrop-blur-xl shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-white tracking-tight mb-6">
              Send a Message
            </h3>

            {status.error && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{status.error}</span>
              </div>
            )}

            {status.submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-white">Message Sent Successfully!</h4>
                <p className="text-xs text-zinc-300 mt-2">
                  Thank you for reaching out. Prince will review your message and reply back shortly.
                </p>
                <button
                  onClick={() => setStatus({ submitting: false, submitted: false, error: null })}
                  className="mt-5 btn-skew-fill btn-skew-fill-white text-xs font-semibold uppercase px-5 py-2"
                >
                  <span>Send Another Message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff9d31] transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff9d31] transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Frontend Development"
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff9d31] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project requirements or how I can help..."
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-[#ff9d31] transition-colors resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={status.submitting}
                  className="btn-skew-fill btn-skew-fill-white group w-full py-3 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <span>{status.submitting ? "Sending..." : "Submit Message"}</span>
                  <Send className="w-4 h-4 text-black group-hover:text-white transition-colors" />
                </button>
              </form>
            )}

          </motion.div>

        </div>

      </div>
    </section>
  );
}
