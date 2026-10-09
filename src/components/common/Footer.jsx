import React from "react";
import { ArrowUp, Mail, Sparkles } from "lucide-react";

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.47 1.47 0 1 0 0 2.94 1.47 1.47 0 0 0 0-2.94z" />
  </svg>
);

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      if (window.__lenis) {
        window.__lenis.scrollTo(el, { offset: -80 });
      } else {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else if (onNavigate) {
      onNavigate(sectionId);
    }
  };

  return (
    <footer className="bg-[#09090b] text-white border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      
      {/* Background Decorative Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(229,135,31,0.06),transparent_60%)] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#E5871F] via-[#F27A45] to-[#B8441A] flex items-center justify-center font-extrabold text-white text-base tracking-wider border border-white/20 shadow-md">
                  PKP
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    Prince Kumar Patel
                  </h3>
                  <p className="text-xs text-zinc-400 font-medium">
                    Full-Stack Developer & Digital Solutions Expert
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
                Engineering high-performance web applications, scalable backend microservices, and pixel-perfect user experiences.
              </p>
            </div>

            <div className="flex items-center gap-3 mt-6">
              <a
                href="https://github.com/IMPRINCE09"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/15 hover:text-[#ff9d31] transition-colors"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com/in/princekumarpatel"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/15 hover:text-[#ff9d31] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="mailto:prince.patel@example.com"
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/15 hover:text-[#ff9d31] transition-colors"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <a href="#home" onClick={(e) => handleNavClick(e, "home")} className="hover:text-[#ff9d31] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, "about")} className="hover:text-[#ff9d31] transition-colors">
                  About Me
                </a>
              </li>
              <li>
                <a href="#experience" onClick={(e) => handleNavClick(e, "experience")} className="hover:text-[#ff9d31] transition-colors">
                  Experience
                </a>
              </li>
              <li>
                <a href="#projects" onClick={(e) => handleNavClick(e, "projects")} className="hover:text-[#ff9d31] transition-colors">
                  Featured Projects
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Expertise & Services
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <a href="#skills" onClick={(e) => handleNavClick(e, "skills")} className="hover:text-[#ff9d31] transition-colors">
                  Technical Arsenal & Skills
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, "services")} className="hover:text-[#ff9d31] transition-colors">
                  Custom Web Development
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, "services")} className="hover:text-[#ff9d31] transition-colors">
                  UI/UX & Design Systems
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => handleNavClick(e, "contact")} className="hover:text-[#ff9d31] transition-colors">
                  Contact & Project Inquiries
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Back-to-Top Button */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500 font-medium text-center sm:text-left">
            © {new Date().getFullYear()} Prince Kumar Patel. All rights reserved. Built with React & Vite.
          </p>

          <button
            onClick={scrollToTop}
            className="btn-skew-circle group shadow-lg"
            title="Back to Top"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4 text-black group-hover:text-white transition-colors" />
          </button>
        </div>

      </div>
    </footer>
  );
}
