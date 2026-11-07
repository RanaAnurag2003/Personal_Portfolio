import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export function useAppNavigate() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (target) => {
      if (!target) return;
      
      const anchor = target.startsWith("#") ? target : `#${target}`;
      const el = document.querySelector(anchor);
      
      if (el) {
        if (window.__lenis) {
          window.__lenis.scrollTo(el, { offset: -80 });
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
