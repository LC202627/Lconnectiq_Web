// Single source of truth for per-route SEO metadata. Used by the prerender
// step (entry-server.jsx / scripts/prerender.mjs) and by the client-side
// <RouteMeta /> component, so humans, Googlebot and link unfurlers all see the
// same title / description / canonical for a given URL.

export const SITE_URL = "https://lconnectiq.com";
// Public LinkedIn company page (shown in the footer and in the structured data).
export const LINKEDIN_URL = "https://www.linkedin.com/company/lconnectiq/";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

export const ROUTE_META = {
  "/": {
    title: "LConnectiQ | Construction Document Control & Closeout",
    description:
      "LConnectiQ provides managed document control, managed project closeout, and structural drafting for U.S. construction teams.",
  },
  "/services": {
    title: "Document Control, Closeout & Drafting Services | LConnectiQ",
    description:
      "Managed Document Control, Managed Project Closeout, and Structural Drafting Services, supported by BIM & CAD, project coordination, project controls, construction technology, and workflow support.",
  },
  "/services/document-control": {
    title: "Managed Document Control | LConnectiQ",
    description:
      "RFI and submittal administration, drawing and specification control, logs, and a controlled document trail for construction projects.",
  },
  "/services/project-closeout": {
    title: "Managed Project Closeout | LConnectiQ",
    description:
      "Closeout, O&M, and warranty compilation, as-built coordination, and records turnover for construction projects.",
  },
  "/services/structural-drafting": {
    title: "Structural Drafting & BIM/CAD Services | LConnectiQ",
    description:
      "Structural drafting, 3D modeling, BIM production, and drawing and model coordination support for construction teams.",
  },
  "/portfolio": {
    title: "Portfolio | LConnectiQ",
    description:
      "Examples of BIM, CAD, construction documentation and project coordination support from LConnectiQ.",
  },
  "/about": {
    title: "About LConnectiQ | Construction Document Control",
    description:
      "LConnectiQ keeps construction project records controlled, traceable, and ready for turnover. Our mission, values, and how we use technology.",
  },
  "/contact": {
    title: "Contact LConnectiQ | Construction Document Support",
    description: "Send a project inquiry to LConnectiQ. We respond within one business day.",
  },
  "/privacy": {
    title: "Privacy Policy | LConnectiQ",
    description: "How LConnectiQ collects and uses the information you send through this website.",
  },
  "/terms": {
    title: "Terms of Service | LConnectiQ",
    description: "The terms for using the LConnectiQ website and services.",
  },
};

export const NOT_FOUND_META = {
  title: "Page not found | LConnectiQ",
  description: "This page doesn't exist. Head back to the LConnectiQ home page or start a project.",
};

export const normalizePath = (pathname) => {
  const p = pathname.replace(/\/+$/, "");
  return p === "" ? "/" : p;
};

export const canonicalFor = (pathname) => {
  const p = normalizePath(pathname);
  return p === "/" ? `${SITE_URL}/` : `${SITE_URL}${p}`;
};
