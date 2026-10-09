import React from 'react';
import { Route, Routes, useOutletContext, Navigate, useParams } from 'react-router-dom';

import Layout from './components/common/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import IndustriesPage from './pages/IndustriesPage';
import WorkPage from './pages/WorkPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import CrmProjectDetailPage from './pages/CrmProjectDetailPage';
import MobileAppsProjectDetailPage from './pages/MobileAppsProjectDetailPage';
import BrandStrategyProjectDetailPage from './pages/BrandStrategyProjectDetailPage';
import BlogPage from './pages/BlogPage';
import BlogDetailPage from './pages/BlogDetailPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import PlaceholderPage from './pages/PlaceholderPage';
import NotFoundPage from './pages/NotFoundPage';

// ── Solution Pages ──
import FoodDeliveryPage from './components/solutions/FoodDeliveryPage';
import SolutionDetailPage from './components/solutions/SolutionDetailPage';

// ── Industry Pages ──
import HealthcarePage from './components/industries/HealthcarePage';
// ── Hire Developer Pages ──
import HireDeveloperDetailPage from './components/hire/HireDeveloperDetailPage';

// ── Service Detail Pages ──
import ServiceDetailPage from './components/services/ServiceDetailPage';

import './App.css';
import './index.css';

function ServiceDetailRouteWrapper() {
  const { onNavigate } = useOutletContext() || {};
  return <ServiceDetailPage onNavigate={onNavigate} />;
}

function SolutionDetailRouteWrapper() {
  const { onNavigate } = useOutletContext() || {};
  const { slug } = useParams();
  return <FoodDeliveryPage onNavigate={onNavigate} slug={slug || "food-delivery"} />;
}

function FoodDeliveryRouteWrapper() {
  const { onNavigate } = useOutletContext() || {};
  const { slug } = useParams();
  return <FoodDeliveryPage onNavigate={onNavigate} slug={slug || "food-delivery"} />;
}

function IndustryDetailRouteWrapper() {
  const { onNavigate } = useOutletContext() || {};
  const { slug } = useParams();
  return <HealthcarePage onNavigate={onNavigate} slug={slug} />;
}

function HireDeveloperRouteWrapper() {
  const { onNavigate } = useOutletContext() || {};
  const params = useParams();
  let rawSlug = params.slug;

  if (!rawSlug) {
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
    const match = pathname.match(/\/hire-(?:developers\/)?([^/]+)/);
    if (match) {
      rawSlug = match[1];
    }
  }

  let cleanSlug = rawSlug ? rawSlug.replace(/^hire-/, '').replace(/-developers$/, '').replace(/-devs$/, '') : 'react-js';
  if (!cleanSlug || cleanSlug === 'developers') {
    cleanSlug = 'react-js';
  }

  return <HireDeveloperDetailPage key={cleanSlug} onNavigate={onNavigate} slug={cleanSlug} />;
}

function ProjectDetailRouteWrapper() {
  const { onNavigate } = useOutletContext() || {};
  const { slug } = useParams();

  // Determine which themed page to render based on the project slug/category
  // CRM slugs
  const crmSlugs = ["onedash-saas", "kuro-wealth", "lumina-cloud", "indusprompt-legal"];
  // Mobile App slugs
  const mobileSlugs = ["pacex-sports", "velocita-ev"];
  // Brand & Strategy slugs
  const brandSlugs = ["vanguard-mobility", "gary-neville", "aura-health", "veritas-health"];

  if (crmSlugs.includes(slug)) return <CrmProjectDetailPage key={slug} onNavigate={onNavigate} />;
  if (mobileSlugs.includes(slug)) return <MobileAppsProjectDetailPage key={slug} onNavigate={onNavigate} />;
  if (brandSlugs.includes(slug)) return <BrandStrategyProjectDetailPage key={slug} onNavigate={onNavigate} />;

  // Default: E-commerce & others
  return <ProjectDetailPage key={slug} onNavigate={onNavigate} />;
}

/**
 * Every route renders inside <Layout />, which supplies the navbar, the footer
 * and scroll restoration. Add a page by dropping a component in src/pages and
 * listing it here — if it needs to be reachable from `onNavigate("<key>")`, add
 * the key to PAGE_PATHS in src/navigation.js as well.
 */
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<Navigate to="/services/ai-agent-development" replace />} />
        <Route path="/services/ai-agent-development" element={<ServiceDetailRouteWrapper />} />
        <Route path="/services/:slug" element={<ServiceDetailRouteWrapper />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/work/:slug" element={<ProjectDetailRouteWrapper />} />
        <Route path="/blogs" element={<BlogPage />} />
        <Route path="/blogs/:slug" element={<BlogDetailPage />} />
        <Route path="/blog" element={<Navigate to="/blogs" replace />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* ── Solution Routes ── */}
        <Route path="/solutions/on-demand-apps" element={<FoodDeliveryRouteWrapper />} />
        <Route path="/solutions/food-delivery" element={<FoodDeliveryRouteWrapper />} />
        <Route path="/solutions/:categorySlug/:slug" element={<SolutionDetailRouteWrapper />} />
        <Route path="/solutions/:slug" element={<SolutionDetailRouteWrapper />} />
        <Route path="/solutions" element={<SolutionDetailRouteWrapper />} />

        {/* ── Industry Routes ── */}
        <Route path="/industries/healthcare" element={<IndustryDetailRouteWrapper />} />
        <Route path="/industries/:categorySlug/:slug" element={<IndustryDetailRouteWrapper />} />
        <Route path="/industries/:slug" element={<IndustryDetailRouteWrapper />} />

                        {/* ── Hire Developer Routes ── */}
        <Route path="/hire-developers/on-demand-apps" element={<HireDeveloperRouteWrapper />} />
        <Route path="/hire-developers/:categorySlug/:slug" element={<HireDeveloperRouteWrapper />} />
        <Route path="/hire-developers/:slug" element={<HireDeveloperRouteWrapper />} />
        <Route path="/hire-developers" element={<HireDeveloperRouteWrapper />} />
        <Route path="/hire-react-js-developers" element={<Navigate to="/hire-developers/react-js-developers" replace />} />
        <Route path="/hire-:slug" element={<HireDeveloperRouteWrapper />} />





        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
