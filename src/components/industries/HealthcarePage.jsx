import React from "react";
import { useParams } from "react-router-dom";
import { api } from "../../api/client";
import {
  Cpu,
  FlaskConical,
  Hospital,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  ClipboardList,
  Layers,
  RefreshCw,
  ShieldAlert,
  FileSpreadsheet,
  Sparkles,
  LayoutDashboard,
  Video,
  Database,
  Activity,
  BrainCircuit,
  CalendarCheck,
  Server,
  HeartPulse,
  Pill,
  Network,
} from "lucide-react";
import IndustryHeroSection from "./IndustryHeroSection";
import ChallengesWeSolveSection from "./ChallengesWeSolveSection";
import WhoWeServeSection from "./WhoWeServeSection";
import RegulationsSection from "./RegulationsSection";
import WhatWeBuildSection from "./WhatWeBuildSection";
import CaseStudiesSection from "./CaseStudiesSection";
import FaqSection from "../home/FaqSection";
import ClosingCtaSection from "./ClosingCtaSection";
import ExploreMoreProjectsSection from "./ExploreMoreProjectsSection";

const UNSPLASH = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

// Placeholder photo (hands at a laptop beside a stethoscope, no identifiable
// people). Replace with your own imagery when you have it.
const HEALTHCARE_HERO = {
  id: "industry-hero",
  image:
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=2000&q=80",
  breadcrumb: [
    { label: "Home", page: "home" },
    { label: "Industries", page: "industries" },
    { label: "Healthcare" },
  ],
  badge: "22 healthcare platforms shipped since 2020",
  title: "Healthcare Software",
  titleAccent: "Development",
  description:
    "Software built for the workflows, data rules and regulations that healthcare actually operates under. HIPAA aware, HL7/FHIR native, and shipped by engineers who know the difference between an EHR integration that passes an audit and one that just passes QA.",
  primaryCta: { label: "Talk to our healthcare team", page: "contact" },
  secondaryCta: { label: "See healthcare work", page: "work" },
  intro: {
    eyebrow: "How software is changing healthcare",
    title: "The 2026",
    titleAccent: "landscape",
    paragraphs: [
      "Healthcare software in 2026 is being reshaped by three forces at once: FHIR-mandated interoperability, AI-assisted clinical decision support, and patient-controlled data. Systems built before 2022 rarely handle any of them well.",
      "The organizations that got ahead built for interoperability first — API-native EHRs, FHIR endpoints for every data touchpoint, and clinical AI that can be audited. Everyone else is retrofitting.",
    ],
  },
};

const HEALTHCARE_CHALLENGES = {
  id: "challenges-we-solve",
  eyebrow: "Challenges we solve",
  title: "The healthcare problems we're",
  titleAccent: "asked to fix",
  image: UNSPLASH("photo-1576091160399-112ba8d25d1d"),
  badge: {
    label: "Audit-ready, not audit-scrambling",
    sub: "Every integration ships with the trail a HIPAA review actually asks for.",
  },
  items: [
    {
      id: "ehr-integrations",
      title: "EHR integrations that break every quarter",
      desc: "Epic, Cerner, Athena, Meditech via FHIR + HL7 v2 fallback.",
      icon: RefreshCw,
    },
    {
      id: "patient-intake",
      title: "Patient intake taking 40+ minutes",
      desc: "Multi-step digital intake with pre-visit form logic.",
      icon: ClipboardList,
    },
    {
      id: "telemedicine-hipaa",
      title: "Telemedicine platforms failing HIPAA audits",
      desc: "HIPAA-aware video, recording, and PHI handling.",
      icon: ShieldAlert,
    },
    {
      id: "fragmented-systems",
      title: "Clinical staff on 3 different systems for one patient",
      desc: "Unified clinical workspace on top of legacy systems.",
      icon: Layers,
    },
    {
      id: "manual-reporting",
      title: "Regulatory reporting done manually every month",
      desc: "Automated MIPS/HEDIS/state health reporting pipelines.",
      icon: FileSpreadsheet,
    },
    {
      id: "stalled-ai-pilots",
      title: "AI pilots that never leave the innovation team",
      desc: "Clinical AI with audit trail, human-in-loop, and provider workflow integration.",
      icon: Sparkles,
    },
  ],
};

const HEALTHCARE_REGULATIONS = {
  id: "regulations",
  eyebrow: "Regulations we build to",
  title: "Named standards.",
  titleAccent: "Documented",
  titleAccent2: "practices.",
  columns: [
    {
      label: "Data protection",
      items: ["HIPAA (US)", "GDPR (EU/UK)", "PIPEDA (Canada)", "APPI (Japan)", "UAE PDPL", "India DPDP Act"],
      image: UNSPLASH("photo-1555066931-4365d14bab8c"),
    },
    {
      label: "Interoperability",
      items: ["HL7 v2", "FHIR R4/R5", "DICOM", "IHE profiles", "SMART on FHIR", "X12 EDI", "CDA"],
      image: UNSPLASH("photo-1558494949-ef010cbdcc31"),
    },
    {
      label: "Sector-specific",
      items: ["FDA 21 CFR Part 11", "MDR (EU)", "IEC 62304", "ISO 13485", "ISO 14971", "IHE"],
      image: UNSPLASH("photo-1576091160550-2173dba999ef"),
    },
    {
      label: "Security",
      items: ["SOC 2 Type II aware", "ISO 27001 aligned", "HITRUST", "NIST 800-53", "OWASP MASVS"],
      image: UNSPLASH("photo-1563986768609-322da13575f3"),
    },
  ],
  note:
    "Note: we align to these frameworks and follow their practices. Where our own certification is in progress, that status is transparent on our Trust Center. Named client-facing certifications on request.",
};

const HEALTHCARE_WHAT_WE_BUILD = {
  id: "what-we-build",
  eyebrow: "What we build",
  title: "Healthcare systems and platforms",
  titleAccent: "we ship",
  items: [
    { label: "Patient portals", icon: LayoutDashboard },
    { label: "Telemedicine platforms", icon: Video },
    { label: "EHR/EMR integrations", icon: Database },
    { label: "Remote patient monitoring", icon: Activity },
    { label: "Clinical decision support", icon: BrainCircuit },
    { label: "Practice management", icon: CalendarCheck },
    { label: "Medical device companion apps", icon: Smartphone },
    { label: "Clinical trial platforms", icon: FlaskConical },
  ],
};

const HEALTHCARE_CASE_STUDIES = {
  id: "case-studies",
  eyebrow: "Case studies",
  title: "Healthcare projects.",
  titleAccent: "Outcomes",
  caseStudies: [
    {
      tag: "UK · Clinic group · 4 months",
      title: "60% faster patient intake for MedFlow.",
      desc: "Digital intake flow + FHIR-integrated EHR sync. Rolled out across 14 clinics.",
      image: UNSPLASH("photo-1629909613654-28e377c37b09"),
    },
    {
      tag: "India · Telehealth · 12 weeks",
      title: "12,000 consults a month at 99.97% uptime.",
      desc: "HIPAA-aware video + prescription delivery + multilingual UI for Halo Health.",
      image: UNSPLASH("photo-1512941937669-90a1b58e7e9c"),
    },
  ],
  eyebrow2: "Systems we integrate",
  title2: "EHRs, labs,",
  titleAccent2: "pharmacies",
  systems: [
    { label: "Epic (via App Orchard)", icon: Database },
    { label: "Cerner / Oracle Health", icon: Server },
    { label: "Athenahealth", icon: Activity },
    { label: "Meditech", icon: HeartPulse },
    { label: "Allscripts", icon: ClipboardList },
    { label: "Change Healthcare", icon: RefreshCw },
    { label: "Surescripts", icon: Pill },
    { label: "Redox / Health Gorilla", icon: Network },
  ],
};

const HEALTHCARE_FAQ = {
  eyebrow: "FAQ",
  titlePrefix: "Healthcare — ",
  titleHighlight: "questions we get",
  titleSuffix: ".",
  items: [
    {
      q: "How do you ensure HIPAA compliance?",
      a: "HIPAA-aware development from day one: BAA signed before we touch PHI, encryption at rest and in transit, RBAC, audit logging on every PHI access, minimum necessary principle in queries, session timeouts, breach notification runbook. Annual training for the delivery team. Signed BAA available on request.",
    },
    {
      q: "Can you integrate with Epic or Cerner?",
      a: "Yes — via FHIR R4/R5 APIs, HL7 v2 interfaces, or vendor gateways like Epic's App Orchard and Cerner/Oracle Health's Ignite APIs, depending on the access your organization already has in place.",
    },
    {
      q: "How long does a healthcare project take?",
      a: "Most engagements run 8-16 weeks for an initial platform or integration, longer for multi-clinic EHR rollouts. Our 5-day discovery sprint gives you a fixed timeline and quote before any code is written.",
    },
    {
      q: "Where is patient data stored?",
      a: "In HIPAA-eligible infrastructure (AWS, GCP or Azure, each under a signed BAA) in the region you require, with encryption at rest, strict role-based access, and full audit trails — never in general-purpose, non-compliant environments.",
    },
    {
      q: "Do you have healthcare experience?",
      a: "Yes — 22 healthcare platforms shipped since 2020, spanning EHR integrations, telemedicine, patient portals and remote monitoring for hospitals, clinics and digital health startups, with HIPAA and HL7/FHIR expertise built in-house.",
    },
  ],
  support: {
    title: "Still have questions? We're here to help.",
    body: "Speak with our healthcare team to find the right approach for your organization.",
    cta: "Talk to our healthcare team",
    href: "#contact",
  },
};

const HEALTHCARE_CLOSING_CTA = {
  id: "closing-cta",
  eyebrow: "Get started",
  title: "Build healthcare software that meets",
  titleAccent: "the standard",
  subtitle: "Free consultation with an engineer who knows healthcare · NDA on request",
  cta: { label: "Talk to our healthcare team", page: "contact" },
  image:
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1600&q=80",
  leftImage: UNSPLASH("photo-1551076805-e1869033e561"),
  rightImage: UNSPLASH("photo-1563986768609-322da13575f3"),
};

// Card photos are placeholders chosen to show places and equipment rather than
// identifiable people. Replace with your own imagery when you have it.
const HEALTHCARE_WHO_WE_SERVE = {
  id: "who-we-serve",
  eyebrow: "Who we serve",
  title: "Healthcare organizations we",
  titleAccent: "work with",
  items: [
    {
      id: "hospitals",
      title: "Hospitals & health systems",
      desc: "EHR integration, patient portals, staff scheduling, clinical decision support.",
      icon: Hospital,
      hoverImage: UNSPLASH("photo-1586773860418-d37222d8fce3"),
    },
    {
      id: "clinics",
      title: "Clinics & specialty practices",
      desc: "Practice management, patient intake, telemedicine, prescription management.",
      icon: Stethoscope,
      hoverImage: UNSPLASH("photo-1629909613654-28e377c37b09"),
    },
    {
      id: "digital-health",
      title: "Digital health startups",
      desc: "Consumer health apps, remote patient monitoring, HIPAA-native SaaS.",
      icon: Smartphone,
      hoverImage: UNSPLASH("photo-1576091160399-112ba8d25d1d"),
    },
    {
      id: "payers",
      title: "Payers & insurers",
      desc: "Claims processing, member portals, care management, provider directories.",
      icon: ShieldCheck,
      hoverImage: UNSPLASH("photo-1450101499163-c8848c66ca85"),
    },
    {
      id: "pharma",
      title: "Pharma & life sciences",
      desc: "Clinical trial platforms, patient recruitment, real-world evidence, regulatory reporting.",
      icon: FlaskConical,
      hoverImage: UNSPLASH("photo-1532187863486-abf9dbad1b69"),
    },
    {
      id: "devices",
      title: "Medical device makers",
      desc: "Companion apps, embedded software, IEC 62304, FDA submission support.",
      icon: Cpu,
      hoverImage: UNSPLASH("photo-1551076805-e1869033e561"),
    },
  ],
};

export default function HealthcarePage({ onNavigate, slug }) {
  const params = useParams();
  const currentSlug = slug || params.slug || "healthcare";
  const [dbIndustry, setDbIndustry] = React.useState(null);

  React.useEffect(() => {
    let isMounted = true;
    api.getIndustryBySlug(currentSlug)
      .then((data) => {
        if (isMounted && data) setDbIndustry(data?.data || data);
      })
      .catch((err) => {
        console.warn("Failed to fetch industry page by slug:", err);
      });
    return () => { isMounted = false; };
  }, [currentSlug]);

  // Dynamic SEO metadata injection
  React.useEffect(() => {
    if (!dbIndustry) return;
    window.scrollTo({ top: 0, behavior: "smooth" });

    const metaTitle = dbIndustry?.seo?.metaTitle || `${dbIndustry?.title || "Industry"} | Probey Services`;
    const metaDesc = dbIndustry?.seo?.metaDescription || dbIndustry?.description || "";
    document.title = metaTitle;

    let descMeta = document.querySelector('meta[name="description"]');
    if (!descMeta) {
      descMeta = document.createElement("meta");
      descMeta.name = "description";
      document.head.appendChild(descMeta);
    }
    descMeta.content = metaDesc;
  }, [currentSlug, dbIndustry]);

  const heroProps = dbIndustry?.hero ? { ...HEALTHCARE_HERO, ...dbIndustry.hero } : HEALTHCARE_HERO;
  const whoWeServeProps = dbIndustry?.whoWeServe ? { ...HEALTHCARE_WHO_WE_SERVE, ...dbIndustry.whoWeServe } : HEALTHCARE_WHO_WE_SERVE;
  const challengesProps = dbIndustry?.challenges ? { ...HEALTHCARE_CHALLENGES, ...dbIndustry.challenges } : HEALTHCARE_CHALLENGES;
  const regulationsProps = dbIndustry?.regulations ? { ...HEALTHCARE_REGULATIONS, ...dbIndustry.regulations } : HEALTHCARE_REGULATIONS;
  const whatWeBuildProps = dbIndustry?.whatWeBuild ? { ...HEALTHCARE_WHAT_WE_BUILD, ...dbIndustry.whatWeBuild } : HEALTHCARE_WHAT_WE_BUILD;
  const caseStudiesProps = dbIndustry?.caseStudies ? { ...HEALTHCARE_CASE_STUDIES, ...dbIndustry.caseStudies } : HEALTHCARE_CASE_STUDIES;
  const closingCtaProps = dbIndustry?.closingCta ? { ...HEALTHCARE_CLOSING_CTA, ...dbIndustry.closingCta } : HEALTHCARE_CLOSING_CTA;
  const exploreProjectsProps = dbIndustry?.exploreProjects || {};
  const faqData = dbIndustry?.faqs?.items && dbIndustry.faqs.items.length > 0 ? { items: dbIndustry.faqs.items } : HEALTHCARE_FAQ;

  return (
    <>
      <IndustryHeroSection {...heroProps} onNavigate={onNavigate} />
      <WhoWeServeSection {...whoWeServeProps} onNavigate={onNavigate} />
      <ChallengesWeSolveSection {...challengesProps} />
      <RegulationsSection {...regulationsProps} />
      <WhatWeBuildSection {...whatWeBuildProps} />
      <CaseStudiesSection {...caseStudiesProps} />
      <ClosingCtaSection {...closingCtaProps} onNavigate={onNavigate} />
      <ExploreMoreProjectsSection {...exploreProjectsProps} currentSlug={currentSlug} onNavigate={onNavigate} />
      <FaqSection data={faqData} onNavigate={onNavigate} topCutoutColor="none" />
    </>
  );
}
