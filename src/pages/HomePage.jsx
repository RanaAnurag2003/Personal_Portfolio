import React, { useState, useEffect } from "react";
import HeroSection from "../components/home/HeroSection";
import StatsSection from "../components/home/StatsSection";
import TrustedSection from "../components/home/TrustedSection";
import ProjectsSection from "../components/home/ProjectsSection";
import WhatWeDoSection from "../components/home/WhatWeDoSection";
import IndustriesSection from "../components/home/IndustriesSection";
import AiServicesSection from "../components/home/AiServicesSection";
import WhyUsSection from "../components/home/WhyUsSection";
import ProcessSection from "../components/home/ProcessSection";
import TechnologiesSection from "../components/home/TechnologiesSection";
import CustomerReviewSection from "../components/home/CustomerReviewSection";
import BlogSection from "../components/home/BlogSection";
import FaqSection from "../components/home/FaqSection";
import ContractSection from "../components/home/ContractSection";
import ContactSection from "../components/home/ContactSection";
import { useAppNavigate } from "../navigation";
import { api } from "../api/client";

export default function HomePage() {
  const onNavigate = useAppNavigate();

  // Read cached homepage section data instantly on mount to eliminate mock text flashing on reload
  const [sections, setSections] = useState(() => {
    try {
      const cached = localStorage.getItem("probey_homepage_sections");
      return cached ? JSON.parse(cached) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    let isMounted = true;
    api
      .getHomepageData()
      .then((res) => {
        if (!isMounted) return;
        const secMap = res?.data?.sections || res?.sections || {};
        if (secMap && Object.keys(secMap).length > 0) {
          setSections(secMap);
          try {
            localStorage.setItem("probey_homepage_sections", JSON.stringify(secMap));
          } catch (e) {
            // ignore storage quota errors
          }
        }

        // Apply hero SEO to document head
        const heroSeo = secMap.hero?.seo;
        if (heroSeo?.metaTitle) document.title = heroSeo.metaTitle;

        const setMeta = (name, content, attr = 'name') => {
          if (!content) return;
          let el = document.querySelector(`meta[${attr}="${name}"]`);
          if (!el) {
            el = document.createElement('meta');
            el.setAttribute(attr, name);
            document.head.appendChild(el);
          }
          el.setAttribute('content', content);
        };

        if (heroSeo) {
          setMeta('description', heroSeo.metaDescription);
          setMeta('robots', heroSeo.robots);
          setMeta('og:title', heroSeo.ogTitle || heroSeo.metaTitle, 'property');
          setMeta('og:description', heroSeo.ogDescription || heroSeo.metaDescription, 'property');
          setMeta('og:image', heroSeo.ogImage, 'property');
          setMeta('og:url', heroSeo.canonicalUrl || window.location.href, 'property');
          if (heroSeo.canonicalUrl) {
            let canonical = document.querySelector('link[rel="canonical"]');
            if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
            canonical.href = heroSeo.canonicalUrl;
          }
        }
      })
      .catch((err) => {
        console.warn("[HomePage] Could not load backend homepage sections, falling back to static props:", err.message);
      });

    return () => { isMounted = false; };
  }, []);

  return (
    <>
      {sections.hero?.isEnabled !== false && <HeroSection onNavigate={onNavigate} sectionData={sections.hero} />}
      {sections.trusted?.isEnabled !== false && <TrustedSection sectionData={sections.trusted} />}
      {sections.stats?.isEnabled !== false && <StatsSection sectionData={sections.stats} />}
      {sections.what_we_do?.isEnabled !== false && <WhatWeDoSection onNavigate={onNavigate} sectionData={sections.what_we_do} />}
      {sections.projects?.isEnabled !== false && <ProjectsSection sectionData={sections.projects} />}
      {sections.ai_services?.isEnabled !== false && <AiServicesSection onNavigate={onNavigate} sectionData={sections.ai_services} />}
      {sections.industries?.isEnabled !== false && <IndustriesSection onNavigate={onNavigate} sectionData={sections.industries} />}
      {sections.process?.isEnabled !== false && <ProcessSection onNavigate={onNavigate} sectionData={sections.process} />}
      {sections.why_us?.isEnabled !== false && <WhyUsSection onNavigate={onNavigate} sectionData={sections.why_us} />}
      {sections.technologies?.isEnabled !== false && <TechnologiesSection onNavigate={onNavigate} sectionData={sections.technologies} />}
      {sections.contract?.isEnabled !== false && <ContractSection onNavigate={onNavigate} sectionData={sections.contract} />}
      {sections.blog?.isEnabled !== false && <BlogSection onNavigate={onNavigate} sectionData={sections.blog} />}
      {sections.testimonials?.isEnabled !== false && <CustomerReviewSection sectionData={sections.testimonials} />}
      {sections.contact?.isEnabled !== false && <ContactSection onNavigate={onNavigate} sectionData={sections.contact} />}
      {sections.faq?.isEnabled !== false && <FaqSection onNavigate={onNavigate} category="General" sectionData={sections.faq} />}
    </>
  );
}
