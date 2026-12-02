// Core services are the flagship offers; supporting capabilities complement them.
export const CORE_SERVICES = [
  {
    idx: "01",
    to: "/services/document-control",
    title: "Managed Document Control",
    tag: "Process control",
    summary:
      "RFI and submittal administration, drawing and specification control, and a clear, organized document trail from project start through records turnover.",
    points: [
      "RFI and submittal administration, transmittals, registers, and correspondence",
      "Drawing and specification control with document tracking",
      "Controlled project records and correspondence trail",
      "Document tracking from project start through records turnover",
    ],
  },
  {
    idx: "02",
    to: "/services/project-closeout",
    title: "Managed Project Closeout",
    tag: "Closeout and turnover",
    summary:
      "Organized closeout from punch through records turnover: O&M, warranty, and as-built documentation compiled and handed over complete.",
    points: [
      "Closeout, O&M, and warranty compilation",
      "As-built coordination and records turnover",
      "Punch and closeout support",
      "Closeout tracking through final turnover",
    ],
  },
  {
    idx: "03",
    to: "/services/structural-drafting",
    title: "Structural Drafting Services",
    tag: "Production support",
    summary:
      "Structural drafting and 3D modeling support, including drawing and model revisions, schedules, and data extraction.",
    points: [
      "Structural drafting and 3D modeling",
      "Drawing and model revisions",
      "Schedules and layouts",
      "Material and data extraction and related production support",
    ],
  },
];

export const SUPPORTING_CAPABILITIES = [
  {
    idx: "04",
    to: "/services/structural-drafting",
    title: "BIM & CAD Support",
    tag: "Production support",
    summary:
      "BIM production and model coordination, including support with identifying model clashes.",
    points: [
      "BIM production support",
      "Drawing and model coordination",
      "Support with identifying model clashes",
      "Layouts and related production support",
    ],
  },
  {
    idx: "05",
    title: "Remote Project Coordination Support",
    tag: "Execution support",
    summary:
      "Remote project coordination support across startup, tracking, documentation, and closeout.",
    points: [
      "Project startup, schedule and deliverable tracking",
      "Meeting administration and action tracking",
      "Procurement and change documentation",
      "Reporting, coordination, punch, and closeout support",
    ],
  },
  {
    idx: "06",
    title: "Project Controls, Reporting & Data Management",
    tag: "Controls and reporting",
    summary:
      "Milestone and schedule tracking, deliverable registers, project logs, and dashboards for clear status reporting.",
    points: [
      "Milestone tracking and schedule coordination",
      "Deliverable registers with aging and overdue tracking",
      "Action, decision, and change logs",
      "Project dashboards, status reporting, and performance tracking",
    ],
  },
  {
    idx: "07",
    title: "Construction Technology Support",
    tag: "Platform support",
    summary:
      "Setup and configuration, plus day-to-day support for the construction technology platforms your team uses.",
    points: [
      "Platform setup, permissions, and templates",
      "Workflow configuration and platform governance",
      "Management and data organization",
      "Reporting and construction-technology support",
    ],
  },
  {
    idx: "08",
    title: "Workflow & Process Improvement",
    tag: "Process efficiency",
    summary:
      "Workflow assessment, process mapping, and SOP development, with standardized reporting and controlled automation.",
    points: [
      "Workflow assessment and process mapping",
      "SOP development and information-routing improvement",
      "Standardized reporting and controlled automation",
      "Task and process optimization, exception handling, and continuous improvement",
    ],
  },
];

export const SERVICES = [...CORE_SERVICES, ...SUPPORTING_CAPABILITIES];

const STEPS = [
  { n: "01", title: "Assess", text: "Review your project records" },
  { n: "02", title: "Organize", text: "Structure and control documents" },
  { n: "03", title: "Hand over", text: "Deliver a complete closeout package" },
];

const CLIENT_NEEDS = [
  "Access to the project documents, drawings, and specifications",
  "A named contact for questions and approvals",
  "The project's document and closeout requirements",
];

// Detail pages. Each is a route under /services/. SEO title/description live in
// src/lib/seo.js (ROUTE_META) under the same path.
export const SERVICE_PAGES = [
  {
    path: "/services/document-control",
    eyebrow: "Core service",
    title: "Managed Document Control",
    intro: CORE_SERVICES[0].summary,
    includes: CORE_SERVICES[0].points,
    steps: STEPS,
    needs: CLIENT_NEEDS,
  },
  {
    path: "/services/project-closeout",
    eyebrow: "Core service",
    title: "Managed Project Closeout",
    intro: CORE_SERVICES[1].summary,
    includes: CORE_SERVICES[1].points,
    steps: STEPS,
    needs: CLIENT_NEEDS,
  },
  {
    path: "/services/structural-drafting",
    eyebrow: "Core service",
    title: "Structural Drafting & BIM/CAD",
    intro:
      "Structural drafting and 3D modeling support, with BIM production and model coordination, including drawing and model revisions, schedules, and data extraction.",
    includes: [
      ...CORE_SERVICES[2].points,
      "BIM production support and drawing and model coordination",
      "Support with identifying model clashes",
    ],
    needs: [
      "The drawings, models, and design information to work from",
      "A named contact for questions and approvals",
      "Drafting standards and deliverable requirements",
    ],
  },
];
