import React from "react";
import { motion } from "framer-motion";

export default function SolutionHero({
  bgImage = "/images/goodbelly_hero_bg.png",
}) {
  const getResolvedSrc = (url) => {
    if (!url) return "/images/goodbelly_hero_bg.png";
    if (url.startsWith("http://") || url.startsWith("https://")) return url;
    if (url.startsWith("/uploads")) {
      const apiBase = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1";
      const origin = apiBase.replace(/\/api\/v1\/?$/, "");
      return `${origin}${url}`;
    }
    return url;
  };

  const imageSrc = getResolvedSrc(bgImage);

  return (
    <section className="w-full min-h-screen h-screen relative bg-[#efebe4] overflow-hidden p-0 m-0 leading-none border-0">
      <div className="w-full h-full relative flex items-center justify-center p-0 m-0">
            <motion.img
              key={imageSrc}
              src={imageSrc}
          alt="Food Delivery App Platform Showcase"
              onError={(e) => {
                e.currentTarget.src = "/images/goodbelly_hero_bg.png";
              }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover object-center block p-0 m-0 border-0 outline-none pointer-events-none"
        />
        </div>
      </section>
  );
}
