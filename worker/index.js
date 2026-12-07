import { handleInquiry } from "./inquiry.js";
import { PORTFOLIO_ITEMS } from "../src/components/portfolio/portfolioData.js";

/**
 * Entry Worker. Serves the API routes; everything else falls through to the
 * static assets in ./dist (with SPA fallback configured in wrangler.jsonc).
 *
 * Two additions on top of the original routing:
 *
 * 1. Dynamic rendering for crawlers: this is a client-rendered SPA (the
 *    shipped dist/index.html is an empty <div id="root">). Search engines
 *    that execute JS (Googlebot) can usually still see the content, but most
 *    AI browsing tools and simpler crawlers (GPTBot, ClaudeBot,
 *    PerplexityBot, link-preview unfurlers, etc.) do not run JavaScript at
 *    all and would otherwise see a blank page. Known bot user agents get
 *    served a pre-rendered static HTML snapshot (built from the real page
 *    components at build time — see scripts/prerender.mjs) instead. Human
 *    visitors are completely unaffected; they always get the normal SPA.
 *    This is the standard "dynamic rendering" pattern and is not cloaking:
 *    bots see the same real content a human eventually sees, just rendered
 *    ahead of time instead of client-side.
 *
 * 2. Security headers are applied to every response, for every visitor.
 */

// Routes that have a prerendered snapshot, and the slug used for its file
// name under dist/bot-snapshots/ (must match scripts/prerender.mjs).
const PRERENDERED_ROUTES = {
  "/": "home",
  "/services": "services",
  "/services/document-control": "services-document-control",
  "/services/project-closeout": "services-project-closeout",
  "/services/structural-drafting": "services-structural-drafting",
  "/portfolio": "portfolio",
  "/about": "about",
  "/contact": "contact",
  "/privacy": "privacy",
  "/terms": "terms",
  ...Object.fromEntries(
    PORTFOLIO_ITEMS.map(({ slug }) => [`/portfolio/${slug}`, `portfolio-${slug}`])
  ),
};

// Every path the SPA actually renders. Anything else gets the SPA shell with a
// real HTTP 404 (so search engines drop it) — the in-app "not found" screen
// renders as usual. Keep in sync with <Routes> in src/App.jsx.
const KNOWN_ROUTES = new Set(Object.keys(PRERENDERED_ROUTES));
const PORTFOLIO_SLUGS = new Set(PORTFOLIO_ITEMS.map((p) => p.slug));

function isKnownRoute(pathname) {
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (KNOWN_ROUTES.has(p)) return true;
  const m = /^\/portfolio\/([^/]+)$/.exec(p);
  return !!m && PORTFOLIO_SLUGS.has(decodeURIComponent(m[1]));
}

// Production hostnames that must always be served over HTTPS.
const PRODUCTION_HOST_RE = /^(www\.)?lconnectiq\.com$/i;

// Known search engine and AI-assistant crawlers/browsing tools. Conservative
// allow-list approach: only recognized bots get the prerendered snapshot;
// everyone else (all real browsers) gets the standard SPA.
const BOT_UA_RE =
  /Googlebot|Bingbot|Slurp|DuckDuckBot|Baiduspider|YandexBot|Sogou|Exabot|facebookexternalhit|Twitterbot|LinkedInBot|Slackbot|Discordbot|TelegramBot|WhatsApp|Applebot|GPTBot|ChatGPT-User|OAI-SearchBot|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|PerplexityBot|Perplexity-User|CCBot|Google-Extended|Bytespider|Amazonbot|SemrushBot|AhrefsBot|MJ12bot/i;

// Security headers applied to every response, for every visitor.
// CSP notes:
//  - script-src allows the one inline analytics snippet the base44 build
//    plugin injects into index.html, pinned by hash rather than
//    'unsafe-inline'. If a future rebuild changes that snippet's exact
//    content, this hash must be regenerated — run:
//      node scripts/print-csp-hash.mjs
//  - style-src allows 'unsafe-inline' because the UI (Tailwind + Framer
//    Motion) relies heavily on inline style="" attributes; this is a much
//    lower-severity relaxation than allowing inline scripts.
const SECURITY_HEADERS = {
  "Content-Security-Policy": [
    "default-src 'self'",
    "script-src 'self' https://static.cloudflareinsights.com https://challenges.cloudflare.com 'sha256-LAIceAChXOudW58wuh+bo1yGHkS+iQDP+13YZkC8HMA='",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "img-src 'self' data: blob: https://static.wixstatic.com",
    "media-src 'self'",
    "font-src 'self' https://fonts.gstatic.com",
    "connect-src 'self' https://static.cloudflareinsights.com https://challenges.cloudflare.com",
    "frame-src https://challenges.cloudflare.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
    "upgrade-insecure-requests",
  ].join("; "),
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
  "Strict-Transport-Security": "max-age=63072000; includeSubDomains; preload",
};

// Safari (iPhone, iPad, Mac) refuses to play an MP4 unless the server answers
// byte-range requests with 206 Partial Content. Serve /media/*.mp4 range
// requests here so the hero video plays on every browser.
const RANGE_RE = /^bytes=(\d*)-(\d*)$/;

async function serveVideoRange(request, env, url) {
  const full = await env.ASSETS.fetch(new Request(url.href, { method: "GET" }));
  if (!full.ok) return full;
  const buf = await full.arrayBuffer();
  const size = buf.byteLength;
  const m = RANGE_RE.exec(request.headers.get("range") || "");
  const type = full.headers.get("content-type") || "video/mp4";
  const etag = full.headers.get("etag");
  const base = { "Content-Type": type, "Accept-Ranges": "bytes" };
  if (etag) base.ETag = etag;
  if (!m || (m[1] === "" && m[2] === "")) {
    return new Response(buf, { status: 200, headers: { ...base, "Content-Length": String(size) } });
  }
  let start;
  let end;
  if (m[1] === "") {
    start = Math.max(size - Number(m[2]), 0);
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Math.min(Number(m[2]), size - 1);
  }
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  }
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      ...base,
      "Content-Length": String(end - start + 1),
      "Content-Range": `bytes ${start}-${end}/${size}`,
    },
  });
}

function isVideoPath(pathname) {
  return pathname.startsWith("/media/") && pathname.endsWith(".mp4");
}

function withSecurityHeaders(response) {
  const res = new Response(response.body, response);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    res.headers.set(key, value);
  }
  return res;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Plain-HTTP requests to the production hostnames get a permanent redirect
    // to HTTPS before anything else is served. HSTS alone does not protect a
    // first visit, so the redirect has to exist. (Local dev on localhost is
    // untouched.) Cloudflare's "Always Use HTTPS" setting does the same at the
    // edge; this keeps the behaviour in code too.
    if (url.protocol === "http:" && PRODUCTION_HOST_RE.test(url.hostname)) {
      url.protocol = "https:";
      return withSecurityHeaders(Response.redirect(url.toString(), 301));
    }

    if (url.pathname === "/api/inquiry") {
      if (request.method !== "POST") {
        return withSecurityHeaders(new Response("Method Not Allowed", { status: 405 }));
      }
      return withSecurityHeaders(await handleInquiry(request, env));
    }

    const ua = request.headers.get("user-agent") || "";
    const pathname = url.pathname.replace(/\/+$/, "") || "/";
    const slug = PRERENDERED_ROUTES[pathname];
    if (slug && BOT_UA_RE.test(ua)) {
      // A clean, header-free GET — deliberately not cloning the inbound
      // request, so no conditional (If-None-Match / If-Modified-Since) or
      // Range headers from the original request can make the ASSETS binding
      // return a non-200 (e.g. 304/206) for what must always be a full,
      // fresh snapshot body.
      const snapshotUrl = new URL(`/bot-snapshots/${slug}.html`, url);
      const snapshot = await env.ASSETS.fetch(new Request(snapshotUrl.href, { method: "GET" }));
      if (snapshot.ok) {
        return withSecurityHeaders(
          new Response(snapshot.body, {
            status: 200,
            headers: { "content-type": "text/html; charset=utf-8" },
          })
        );
      }
      console.error("bot-prerender: snapshot fetch failed", {
        pathname: url.pathname,
        slug,
        status: snapshot.status,
      });
      // Fall through to the normal SPA if the snapshot is ever missing.
    }

    if (isVideoPath(url.pathname) && request.method === "GET" && request.headers.has("range")) {
      return withSecurityHeaders(await serveVideoRange(request, env, url));
    }

    const res = await env.ASSETS.fetch(request);

    // Unknown path that fell through to the SPA shell (including missing
    // files): same page, but with a real 404 status.
    const isHtml = (res.headers.get("content-type") || "").includes("text/html");
    if (
      res.ok &&
      isHtml &&
      (request.method === "GET" || request.method === "HEAD") &&
      !isKnownRoute(url.pathname)
    ) {
      return withSecurityHeaders(new Response(res.body, { status: 404, headers: res.headers }));
    }

    const out = withSecurityHeaders(res);
    if (isVideoPath(url.pathname)) out.headers.set("Accept-Ranges", "bytes");
    return out;
  },
};
