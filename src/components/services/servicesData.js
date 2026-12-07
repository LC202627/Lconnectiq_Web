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
      "RFI and submittal administration, transmittals, logs, and correspondence",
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
      "We request items from the responsible parties and follow up on what is missing. We assemble and index the O&M manuals, warranties, and records into the turnover package.",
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
      "Milestone and schedule tracking, deliverable and project logs, and dashboards for clear status reporting.",
    points: [
      "Milestone tracking and schedule coordination",
      "Deliverable logs with aging and overdue tracking",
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

// Detail pages. Each is a route under /services/. SEO title/description live in
// src/lib/seo.js (ROUTE_META) under the same path.
export const SERVICE_PAGES = [
  {
    path: "/services/document-control",
    eyebrow: "Core service",
    title: "Managed Document Control",
    intro: CORE_SERVICES[0].summary,
    how: "We set up and run your project's document control remotely. Drawings, specifications, RFIs, submittals, and transmittals go through one controlled process. Every item is logged, routed, tracked to a status, and kept at its current revision, so your team always knows what is current and what is outstanding.",
    includes: CORE_SERVICES[0].points,
    process: [
      { title: "Inquiry", text: "You tell us about the project, the team, and the platform you use.", who: "You" },
      { title: "Scope", text: "We confirm in writing what we will cover and how we will report.", who: "Both" },
      { title: "Kickoff", text: "You give us access to project documents and name a contact for questions and approvals.", who: "You" },
      { title: "Set-up", text: "We prepare a document control plan: folder structure, naming, revision rules, and logs.", who: "LConnectiQ" },
      { title: "Run", text: "We log, route, and track RFIs, submittals, transmittals, and revisions, and send regular status reports.", who: "LConnectiQ" },
      { title: "Hand over", text: "We turn the controlled records over to the project team, or into closeout.", who: "LConnectiQ" },
    ],
    expectUs: [
      "Every document logged and tracked, with a named owner and a status",
      "Current revisions identified, and superseded ones marked",
      "A regular status report listing open and overdue items",
      "Confidential handling of your project documents",
    ],
    expectYou: [
      "Timely access to documents and to the platform",
      "A named person who answers questions and makes decisions",
      "Documents sent through the agreed channel",
      "Review and approval by the professionals responsible for the project",
    ],
    notIncluded: "Design review, technical approval, engineering judgment, or managing construction.",
  },
  {
    path: "/services/project-closeout",
    eyebrow: "Core service",
    title: "Managed Project Closeout",
    intro:
      "Closeout items identified early, tracked to the end, and delivered as an organized turnover package.",
    how: "We plan closeout early rather than at the end. We list every closeout item the contract and specifications require, track who owes what, follow up on missing items, check what arrives against the requirements, and compile an indexed turnover package.",
    includes: CORE_SERVICES[1].points,
    process: [
      { title: "Inquiry", text: "You tell us the project stage and the expected completion date.", who: "You" },
      { title: "Requirements review", text: "We read the contract and specification closeout requirements.", who: "LConnectiQ" },
      { title: "Closeout matrix", text: "We build a list of every required item (O&M manuals, warranties, as-builts, and others), with who is responsible and when it is due.", who: "LConnectiQ" },
      { title: "Collection", text: "We request items from the responsible parties and follow up on what is missing.", who: "LConnectiQ, with your introductions" },
      { title: "Completeness check", text: "We compare what arrived against the matrix and report gaps.", who: "LConnectiQ" },
      { title: "Compile", text: "We assemble and index the O&M manuals, warranties, and records into the turnover package.", who: "LConnectiQ" },
      { title: "Turnover", text: "We deliver the package in the agreed format and support punch and final closeout.", who: "LConnectiQ" },
    ],
    expectUs: [
      "A closeout matrix you can see at any time",
      "Regular updates listing what is complete and what is outstanding",
      "An indexed, organized turnover package",
      "Support through punch and final turnover",
    ],
    expectYou: [
      "The contract and specification requirements",
      "Contact details for subcontractors and suppliers, and your help when someone does not respond",
      "Prompt answers about which items apply",
      "Final acceptance by the owner and the responsible professionals",
    ],
    notIncluded:
      "Performing or inspecting the work, or deciding whether work is accepted. We check completeness against the listed requirements. Acceptance stays with the owner and the design team.",
  },
  {
    path: "/services/structural-drafting",
    eyebrow: "Core service",
    title: "Structural Drafting & BIM/CAD",
    intro:
      "Structural drafting and 3D modeling support, with BIM production and model coordination, including drawing and model revisions, schedules, and data extraction.",
    how: "We provide structural drafting and 3D modeling support from information supplied by the responsible professional. We also support BIM production and model coordination, including help identifying clashes, drawing and model revisions, schedules, and data extraction.",
    includes: [
      ...CORE_SERVICES[2].points,
      "BIM production support and drawing and model coordination",
      "Support with identifying model clashes",
    ],
    process: [
      { title: "Inquiry", text: "You describe the project and what you need drafted or modeled.", who: "You" },
      { title: "Inputs", text: "You send sketches, markups, models, standards, and any reference drawings.", who: "You" },
      { title: "Deliverables", text: "We confirm sheets or model content, format, and due dates in writing.", who: "Both" },
      { title: "Production", text: "We draft or model from your information and send it for review.", who: "LConnectiQ" },
      { title: "Review", text: "Your engineer or designer reviews and sends consolidated comments.", who: "You" },
      { title: "Revisions", text: "We make the revisions and track each one.", who: "LConnectiQ" },
      { title: "Issue", text: "We deliver the final files in the agreed format.", who: "LConnectiQ" },
    ],
    expectUs: [
      "Drafting and modeling that follow your supplied information and standards",
      "Revisions tracked and identified on each issue",
      "Files in the agreed format by the agreed date",
      "Questions raised early when information is missing or unclear",
    ],
    expectYou: [
      "Complete, current design information to work from",
      "One consolidated set of review comments per round",
      "Review and approval of the work by the responsible professional",
    ],
    notIncluded:
      "Engineering design, calculations, or stamping and sealing. The design, and responsibility for it, remain with the engineer or designer of record.",
  },
];
