/**
 * Reusable HTTP API Client for ProbeySoft Frontend
 */
const BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api/v1";

/**
 * Core fetch wrapper with error handling and response normalization
 */
export async function fetchApi(endpoint, options = {}) {
  const cleanBase = BASE_URL.replace(/\/$/, "");
  const cleanEndpoint = endpoint.replace(/^\//, "");
  const url = `${cleanBase}/${cleanEndpoint}`;

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const body = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMsg =
      body?.message || `HTTP ${response.status} ${response.statusText}`;
    const err = new Error(errorMsg);
    err.status = response.status;
    err.data = body;
    throw err;
  }

  // Return standardApiResponse.data if present, otherwise whole body
  return body?.data !== undefined ? body.data : body;
}

/**
 * Dedicated Public API Endpoints
 */
export const api = {
  // GET /api/v1/blogs/homepage (3 exact cards)
  getHomepageBlogs: () => fetchApi("/blogs/homepage"),

  // GET /api/v1/blogs (Main blog listing with filters, search & pagination)
  getBlogs: (params = {}) => {
    const query = new URLSearchParams();

    if (params.category && params.category !== "ALL" && params.category !== "All") {
      query.append("category", params.category);
    }

    if (params.industry) {
      if (Array.isArray(params.industry)) {
        params.industry.forEach((ind) => query.append("industry", ind));
      } else if (params.industry.trim()) {
        query.append("industry", params.industry);
      }
    }

    if (params.search && params.search.trim()) {
      query.append("search", params.search.trim());
    }

    if (params.page) query.append("page", params.page);
    if (params.limit) query.append("limit", params.limit);

    const queryString = query.toString();
    return fetchApi(`/blogs${queryString ? `?${queryString}` : ""}`);
  },

  // GET /api/v1/blogs/:slug (Blog detail lookup, returns 404 for unmapped slugs)
  getBlogBySlug: (slug) => fetchApi(`/blogs/${slug}`),

  // GET /api/v1/blogs/categories (Get category counts dynamically)
  getBlogCategories: () => fetchApi("/blogs/categories"),

  // GET /api/v1/testimonials (5 customer reviews)
  getTestimonials: () => fetchApi("/testimonials"),

  // GET /api/v1/faqs (FAQs + section metadata, supports topic/category filter & limit)
  getFaqs: (params = {}) => {
    const query = new URLSearchParams();
    if (typeof params === "string") {
      if (params && params !== "All" && params !== "ALL") {
        query.append("topic", params);
      }
    } else if (params && typeof params === "object") {
      const topicVal = params.topic || params.category;
      if (topicVal && topicVal !== "All" && topicVal !== "ALL") {
        query.append("topic", topicVal);
      }
      if (params.limit) query.append("limit", params.limit);
    }
    const queryString = query.toString();
    return fetchApi(`/faqs${queryString ? `?${queryString}` : ""}`);
  },

  // GET /api/v1/homepage (Full homepage dynamic sections)
  getHomepageData: () => fetchApi("/homepage"),

  // POST /api/v1/inquiries (Submit contact consultation inquiry)
  submitInquiry: (data) =>
    fetchApi("/inquiries", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // ── PROJECTS & WORK ENDPOINTS ──
  // GET /api/v1/projects/work-page (Work hero config)
  getWorkPageConfig: () => fetchApi("/projects/work-page"),

  // GET /api/v1/projects (Projects listing with filters, search & pagination)
  getProjects: (params = {}) => {
    const query = new URLSearchParams();

    if (params.search && params.search.trim()) {
      query.append("search", params.search.trim());
    }

    if (params.category && params.category !== "Choose Work Industry" && params.category !== "ALL" && params.category !== "All") {
      query.append("category", params.category);
    }

    if (params.industry && params.industry !== "Choose Work Industry") {
      query.append("industry", params.industry);
    }

    if (params.service && params.service !== "Choose Work Service") {
      query.append("service", params.service);
    }

    if (params.workType && params.workType !== "Choose Work Type") {
      query.append("workType", params.workType);
    }

    if (params.country && params.country !== "Choose Work Country") {
      query.append("country", params.country);
    }

    if (params.tag && params.tag.trim()) {
      query.append("tag", params.tag.trim());
    }

    if (params.featured !== undefined) {
      query.append("featured", params.featured);
    }

    if (params.page) query.append("page", params.page);
    if (params.limit) query.append("limit", params.limit);

    const queryString = query.toString();
    return fetchApi(`/projects${queryString ? `?${queryString}` : ""}`);
  },

  // GET /api/v1/projects/:slug (Project detail lookup)
  getProjectBySlug: (slug) => fetchApi(`/projects/${slug}`),

  // GET /api/v1/projects/categories
  getProjectCategories: (type) => {
    const query = type ? `?type=${type}` : "";
    return fetchApi(`/projects/categories${query}`);
  },

  // ── ABOUT PAGE ENDPOINT ──
  // GET /api/v1/about (Full about page config & dynamic sections)
  getAbout: () => fetchApi("/about"),

  // ── SERVICES ENDPOINTS ──
  // GET /api/v1/services/categories
  getServiceCategories: () => fetchApi("/services/categories"),

  // GET /api/v1/services/:slug
  getServiceBySlug: (slug) => fetchApi(`/services/${slug}`),

  // GET /api/v1/hire-developers/categories
  getDeveloperCategories: () => fetchApi("/hire-developers/categories"),

  // GET /api/v1/hire-developers/:slug
  getDeveloperPageBySlug: (slug) => fetchApi(`/hire-developers/${slug}`),

  // ── SOLUTIONS ENDPOINTS ──
  // GET /api/v1/solutions/categories
  getSolutionCategories: () => fetchApi("/solutions/categories"),

  // GET /api/v1/solutions/:slug
  getSolutionBySlug: (slug) => fetchApi(`/solutions/${slug}`),

  // GET /api/v1/solutions (All solutions)
  getSolutions: (params = {}) => {
    const query = new URLSearchParams();
    if (params.category) query.append("category", params.category);
    if (params.page) query.append("page", params.page);
    if (params.limit) query.append("limit", params.limit);
    const queryString = query.toString();
    return fetchApi(`/solutions${queryString ? `?${queryString}` : ""}`);
  },

  // ── INDUSTRIES ENDPOINTS ──
  // GET /api/v1/industries/categories
  getIndustryCategories: () => fetchApi("/industries/categories"),

  // GET /api/v1/industries/:slug
  getIndustryBySlug: (slug) => fetchApi(`/industries/${slug}`),

  // GET /api/v1/industries (All industries)
  getIndustries: (params = {}) => {
    const query = new URLSearchParams();
    if (params.category) query.append("category", params.category);
    if (params.page) query.append("page", params.page);
    if (params.limit) query.append("limit", params.limit);
    const queryString = query.toString();
    return fetchApi(`/industries${queryString ? `?${queryString}` : ""}`);
  },

  // ── HIRE DEVELOPERS ENDPOINT ──
  // GET /api/v1/hire-developers/:slug
  getHireDeveloperBySlug: (slug) => fetchApi(`/hire-developers/${slug}`),

  // ── GALLERY ENDPOINT ──
  // GET /api/v1/gallery
  getGalleryItems: () => fetchApi("/gallery"),
};
