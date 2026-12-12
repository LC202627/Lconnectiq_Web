// Generates static HTML snapshots of every public marketing route, using the
// site's real React components (via SSR), for crawlers that don't execute
// JavaScript (most AI assistants' web-browsing tools, many bot crawlers, and
// link-preview unfurlers). Human visitors are unaffected — they still get the
// normal client-rendered SPA from dist/index.html.
//
// Run via `npm run build:prerender` (chains: client build -> ssr build -> this script).
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { PORTFOLIO_ITEMS } from "../src/components/portfolio/portfolioData.js";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const SITE_URL = "https://lconnectiq.com";

async function main() {
  const { ROUTES, render, renderProject, LINKEDIN_URL } = await import(
    pathToFileURL(path.join(ROOT, "dist-server", "entry-server.js")).href
  );

  const shell = await readFile(path.join(ROOT, "dist", "index.html"), "utf8");
  const outDir = path.join(ROOT, "dist", "bot-snapshots");
  await mkdir(outDir, { recursive: true });

  const slugFor = (route) => (route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "-"));

  const routes = [
    ...Object.keys(ROUTES).map((route) => [route, () => render(route)]),
    ...PORTFOLIO_ITEMS.map((item) => [
      `/portfolio/${item.slug}`,
      () => renderProject(item.slug, item),
    ]),
  ];

  for (const [route, renderPage] of routes) {
    const { html, title, description } = renderPage();
    const canonical = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}`;

    const jsonLd =
      route === "/"
        ? `<script type="application/ld+json">${JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: "LConnectiQ",
                alternateName: ["LConnectiQ Construction Support", "LConnectIQ", "L Connect IQ"],
                url: `${SITE_URL}/`,
              },
              {
            "@type": "ProfessionalService",
            "@id": `${SITE_URL}/#organization`,
            name: "LConnectiQ",
            legalName: "Lymnea Group LLC",
            ...(LINKEDIN_URL ? { sameAs: [LINKEDIN_URL] } : {}),
            url: SITE_URL,
            description,
            email: "info@lconnectiq.com",
            telephone: "+1-850-721-1804",
            foundingDate: "2025",
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
              email: "info@lconnectiq.com",
              telephone: "+1-850-721-1804",
              availableLanguage: "English",
            },
            areaServed: "United States",
            slogan: "Leadership. Intelligence. Connection.",
            makesOffer: [
              "Managed Document Control",
              "Managed Project Closeout",
              "Structural Drafting Services",
              "BIM & CAD Support",
              "Remote Project Coordination Support",
              "Project Controls, Reporting & Data Management",
              "Construction Technology Support",
              "Workflow & Process Improvement",
            ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
              },
            ],
          })}</script>`
        : route.startsWith("/services/")
          ? `<script type="application/ld+json">${JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: title.split(" | ")[0],
              description,
              url: canonical,
              provider: { "@id": `${SITE_URL}/#organization` },
            })}</script>`
          : "";

    let page = shell
      .replace(/<title>.*<\/title>/, `<title>${escapeHtml(title)}</title>`)
      .replace(/\s*<meta\s[^>]*name="description"[^>]*\/?>\n?/, "")
      .replace(/\s*<link\s[^>]*rel="canonical"[^>]*\/?>\n?/, "")
      .replace(/\s*<meta\s[^>]*property="og:[^"]*"[^>]*\/?>\n?/g, "")
      .replace(/\s*<meta\s[^>]*name="twitter:[^"]*"[^>]*\/?>\n?/g, "")
      .replace(
        "</head>",
        `  <meta name="description" content="${escapeHtml(description)}" />\n` +
          `  <link rel="canonical" href="${canonical}" />\n` +
          `  <meta property="og:site_name" content="LConnectiQ" />\n` +
          `  <meta property="og:title" content="${escapeHtml(title)}" />\n` +
          `  <meta property="og:description" content="${escapeHtml(description)}" />\n` +
          `  <meta property="og:url" content="${canonical}" />\n` +
          `  <meta property="og:type" content="website" />\n` +
          `  <meta property="og:image" content="${SITE_URL}/og-image.png" />\n` +
          `  <meta property="og:image:width" content="1200" />\n` +
          `  <meta property="og:image:height" content="630" />\n` +
          `  <meta name="twitter:card" content="summary_large_image" />\n` +
          `  <meta name="twitter:image" content="${SITE_URL}/og-image.png" />\n` +
          `  ${jsonLd}\n` +
          `</head>`
      )
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    const slug = slugFor(route);
    await writeFile(path.join(outDir, `${slug}.html`), page, "utf8");
    console.log(`Prerendered ${route} -> bot-snapshots/${slug}.html (${page.length} bytes)`);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
