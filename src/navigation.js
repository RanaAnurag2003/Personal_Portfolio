import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/**
 * The section components call `onNavigate("contact")`, `onNavigate("work")` and
 * so on. This map is the single place where those keys become real URLs, so the
 * components themselves never need to know about the router.
 */
export const PAGE_PATHS = {
  home: "/",
  about: "/about",
  services: "/services/ai-agent-development",
  solutions: "/solutions",
  "on-demand-apps": "/solutions/food-delivery",
  "food-delivery": "/solutions/food-delivery",
  industry: "/industries",
  industries: "/industries",
  healthcare: "/industries/healthcare",
  developers: "/hire-developers",
  "hire-react-js-developers": "/hire-developers/react-js-developers",
  "hire-react-developers": "/hire-developers/react-js-developers",
  "ai-agent-development": "/services/ai-agent-development",
  work: "/work",
  blog: "/blogs",
  blogs: "/blogs",
  gallery: "/gallery",
  company: "/about",
  contact: "/contact",
};

export function pathForPage(page) {
  if (typeof page !== "string" || page.length === 0) return "/";
  if (page.startsWith("/")) return page;
  const lower = page.toLowerCase();
  if (PAGE_PATHS[lower]) return PAGE_PATHS[lower];
  if (lower.startsWith("hire-")) return `/hire-developers/${lower.replace(/^hire-/, "")}`;
  if (lower.startsWith("solutions/") || lower.startsWith("solution-") || lower.startsWith("solutions-")) {
    return `/solutions/${lower.replace(/^(solutions\/|solutions-|solution-)/, "")}`;
  }
  if (lower.startsWith("industries/") || lower.startsWith("industry-") || lower.startsWith("industries-")) {
    return `/industries/${lower.replace(/^(industries\/|industries-|industry-)/, "")}`;
  }
  return `/services/${lower}`;
}

export function pageForPath(pathname) {
  if (pathname.startsWith("/services")) return "services";
  if (pathname.startsWith("/solutions")) return "solutions";
  if (pathname.startsWith("/gallery")) return "gallery";
  const entry = Object.entries(PAGE_PATHS).find(([, path]) => path === pathname);
  return entry ? entry[0] : "home";
}

/**
 * Drop-in replacement for the old `setCurrentPage` state setter. Accepts the same
 * page keys, plus a raw "/path" or a "#anchor" on the current page.
 */
export function useAppNavigate() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return useCallback(
    (page, targetHash, options) => {
      if (typeof page === "string" && page.startsWith("#")) {
        const el = document.querySelector(page);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      let cleanPage = page;
      let extraHash = typeof targetHash === "string" ? targetHash : "";
      let navOptions = typeof targetHash === "object" ? targetHash : options || {};

      if (typeof page === "string" && page.includes("#")) {
        const parts = page.split("#");
        cleanPage = parts[0];
        extraHash = `#${parts[1]}`;
      }

      const to = pathForPage(cleanPage);
      const fullPath = extraHash ? `${to}${extraHash.startsWith("#") ? extraHash : `#${extraHash}`}` : to;

      if (to === pathname) {
        if (extraHash) {
          const hashId = extraHash.startsWith("#") ? extraHash : `#${extraHash}`;
          const cleanId = hashId.replace("#", "");
          const targetId = cleanId === "how-we-work" ? "our-story" : cleanId === "trust-center" ? "our-values" : cleanId;
          const el = document.getElementById(targetId) || document.getElementById(cleanId) || document.querySelector(hashId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      navigate(fullPath, navOptions);
    },
    [navigate, pathname]
  );
}
