import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useAppNavigate() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (target) => {
      if (!target) return;
      
      const anchor = target.startsWith("#") ? target : `#${target}`;
      const el = document.querySelector(anchor);
      
      if (el) {
        // Pinned (scroll-animated) sections must be entered at their pin start, otherwise the
        // big background word hasn't animated in yet and the screen looks empty.
        const spacer = el.parentElement?.classList.contains("pin-spacer") ? el.parentElement : null;
        const pinned = spacer || el.hasAttribute("data-pinned-story") || el.hasAttribute("data-pinned-testimonials");
        if (window.__lenis) {
          if (pinned) {
            // Land just after the big word has animated in (first ~quarter of the pin).
            const st = ScrollTrigger.getAll().find((t) => t.trigger === el && t.pin);
            const top = st
              ? st.start + (st.end - st.start) * 0.27
              : (spacer || el).getBoundingClientRect().top + window.scrollY + 2;
            window.__lenis.scrollTo(top, { duration: 1.4 });
          } else {
            // Work has a sticky full-height column with its own top spacing: land exactly on the
            // section so the previous section's buttons don't peek in above it.
            const offset = el.id === "work" && window.innerWidth >= 1024 ? 0 : -80;
            window.__lenis.scrollTo(el, { offset });
          }
        } else {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      } else if (pathname !== "/") {
        navigate(`/${anchor}`);
      }
    },
    [navigate, pathname]
  );
}

export function pathForPage() {
  return "/";
}

export function pageForPath() {
  return "home";
}
