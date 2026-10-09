import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import AboutHeroSection from "../components/about/AboutHeroSection";
import OurStorySection from "../components/about/OurStorySection";
import ValuesSection from "../components/about/ValuesSection";
import NumbersSection from "../components/about/NumbersSection";
import LeadershipSection from "../components/about/LeadershipSection";
import OfficesSection from "../components/about/OfficesSection";

import { useAppNavigate } from "../navigation";
import { api } from "../api/client";

export default function AboutPage() {
  const onNavigate = useAppNavigate();
  const { hash } = useLocation();
  const [aboutData, setAboutData] = useState(null);

  // ── 1. Fetch Dynamic About Data from Centralized Backend API Client ──
  useEffect(() => {
    let isMounted = true;
    api
      .getAbout()
      .then((res) => {
        if (isMounted && res) {
          setAboutData(res);
        }
      })
      .catch((err) => {
        console.warn("AboutPage API offline/unreachable, falling back to static mock data:", err);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // ── 2. Hash Scroll Listener for Direct Section Navigation (e.g. #our-story / #how-we-work, #our-values / #trust-center) ──
  useEffect(() => {
    if (hash) {
      const cleanHash = hash.replace("#", "");
      const targetId = cleanHash === "how-we-work" ? "our-story" : cleanHash === "trust-center" ? "our-values" : cleanHash;

      const scrollToTarget = () => {
        const el = document.getElementById(targetId) || document.getElementById(cleanHash) || document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };

      scrollToTarget();
      const timer1 = setTimeout(scrollToTarget, 300);
      const timer2 = setTimeout(scrollToTarget, 700);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [hash, aboutData]);

  // ── 2. Dynamic SEO Head Management (Title, Meta, OG, Twitter & JSON-LD Schema) ──
  useEffect(() => {
    const seo = aboutData?.seo || {};
    const metaTitle = seo.metaTitle || "About Us | Probey Services - Custom Software Development Agency";
    const metaDescription =
      seo.metaDescription ||
      "Learn about Probey Services, our journey from Noida in 2019 to a global software engineering team with 320+ specialists across 6 offices worldwide.";
    const canonicalUrl = seo.canonicalUrl || "https://probesoft.com/about";
    const ogTitle = seo.ogTitle || metaTitle;
    const ogDescription = seo.ogDescription || metaDescription;
    const ogImage =
      seo.ogImage || "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80";
    const robots = seo.robots || "index, follow";
    const keywords = seo.keywords || "Probey Services about, software engineering company, tech founders, Noida software house";

    // Set page title
    document.title = metaTitle;

    // Meta helpers
    const setMeta = (attr, attrValue, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attr}="${attrValue}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    const setLink = (rel, href) => {
      if (!href) return;
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
    };

    // Meta tags
    setMeta("name", "description", metaDescription);
    setMeta("name", "robots", robots);
    if (keywords) setMeta("name", "keywords", keywords);
    setLink("canonical", canonicalUrl);

    // Open Graph
    setMeta("property", "og:title", ogTitle);
    setMeta("property", "og:description", ogDescription);
    setMeta("property", "og:image", ogImage);
    setMeta("property", "og:url", canonicalUrl);
    setMeta("property", "og:type", "website");

    // Twitter
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", ogTitle);
    setMeta("name", "twitter:description", ogDescription);
    setMeta("name", "twitter:image", ogImage);

    // Dynamic JSON-LD Organization + BreadcrumbList Schema
    let scriptEl = document.querySelector("#about-jsonld-schema");
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = "about-jsonld-schema";
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }

    const schemaGraph = {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "name": "Probey Services",
          "url": "https://probesoft.com",
          "logo": "https://probesoft.com/logo.png",
          "description": metaDescription,
          "foundingDate": "2019",
          "founders": [{ "@type": "Person", "name": "Shreshtha Gupta" }],
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://probesoft.com",
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "About Us",
              "item": canonicalUrl,
            },
          ],
        },
      ],
    };

    scriptEl.textContent = JSON.stringify(schemaGraph);
  }, [aboutData]);

  return (
    <div className="min-h-screen bg-white text-[#000000] font-montserrat relative selection:bg-[#ff9d31] selection:text-white">
      <AboutHeroSection onNavigate={onNavigate} data={aboutData?.hero} />

      {/* ── All subsequent sections wrapped in relative z-20 bg-white so they continuously cover the fixed hero card without any bleeding or overlap ── */}
      <div className="relative z-20 bg-white">
        <OurStorySection data={aboutData?.ourStory} />
        <ValuesSection data={aboutData?.values} />
        <NumbersSection data={aboutData?.numbers} />
        <LeadershipSection data={aboutData?.leadership} />
        <OfficesSection data={aboutData?.offices} />
      </div>
    </div>
  );
}
