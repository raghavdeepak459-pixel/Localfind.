import type { MetadataRoute } from "next";

// ─── Robots.txt ───────────────────────────────────────────────────────────────
// Next.js automatically serves this at /robots.txt
// Tells Google which pages to crawl and which to skip.

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Block pages that should NOT appear in Google search results
        disallow: [
          "/admin/",        // your admin dashboard
          "/api/",          // API routes — not for users
          "/dashboard/",    // business owner dashboard
          "/_next/",        // Next.js internal files
          "/private/",
        ],
      },
    ],
    sitemap: "https://localfind.in/sitemap.xml",
    host: "https://localfind.in",
  };
}
