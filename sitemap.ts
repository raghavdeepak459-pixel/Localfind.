import type { MetadataRoute } from "next";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Business {
  slug: string;
  updatedAt: string; // ISO date string
}

interface Category {
  slug: string; // e.g. "plumbers"
}

interface City {
  slug: string; // e.g. "new-delhi"
}

// ─── Data fetchers (replace with real Supabase queries) ───────────────────────

async function getAllBusinesses(): Promise<Business[]> {
  // TODO: const { data } = await supabase.from("businesses").select("slug, updated_at");
  return [
    { slug: "sharma-plumbing-works-lajpat-nagar", updatedAt: "2025-01-15" },
    { slug: "anytime-fitness-studio-rajouri-garden", updatedAt: "2025-01-10" },
    { slug: "dr-kapoor-dental-clinic-lajpat-nagar-2", updatedAt: "2025-01-12" },
    { slug: "spice-route-restaurant-connaught-place", updatedAt: "2025-01-08" },
    { slug: "bright-minds-academy-dwarka", updatedAt: "2025-01-05" },
    { slug: "quickfix-electricians-vasant-kunj", updatedAt: "2025-01-14" },
  ];
}

async function getAllCategories(): Promise<Category[]> {
  return [
    { slug: "plumbers" },
    { slug: "dentists" },
    { slug: "gyms" },
    { slug: "electricians" },
    { slug: "restaurants" },
    { slug: "tutors" },
    { slug: "doctors" },
    { slug: "salons" },
    { slug: "mechanics" },
    { slug: "carpenters" },
  ];
}

async function getAllCities(): Promise<City[]> {
  return [
    { slug: "new-delhi" },
    { slug: "noida" },
    { slug: "gurugram" },
    { slug: "faridabad" },
    { slug: "ghaziabad" },
  ];
}

// ─── Sitemap ──────────────────────────────────────────────────────────────────
// Next.js automatically serves this at /sitemap.xml
// Submit this URL in Google Search Console to get all pages indexed faster.

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const BASE = "https://localfind.in";

  const [businesses, categories, cities] = await Promise.all([
    getAllBusinesses(),
    getAllCategories(),
    getAllCities(),
  ]);

  // ── Static pages ─────────────────────────────────────────────────────────────
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE,
      lastModified: new Date(),
      changeFrequency: "daily",   // homepage changes every day (new listings)
      priority: 1.0,              // highest priority
    },
    {
      url: `${BASE}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE}/add-business`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${BASE}/emergency-contacts`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // ── Category pages ("/plumbers", "/dentists", etc.) ──────────────────────────
  // These pages get HIGH priority — "plumbers in delhi" is a top search term
  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${BASE}/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  // ── Category + City pages ("/plumbers/new-delhi", etc.) ──────────────────────
  // These are the MOST VALUABLE SEO pages — very specific, high intent searches
  // "plumbers in new delhi" → your page ranks
  const categoryByCityPages: MetadataRoute.Sitemap = categories.flatMap((cat) =>
    cities.map((city) => ({
      url: `${BASE}/${cat.slug}/${city.slug}`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.95, // highest after homepage — these rank best
    }))
  );

  // ── Individual business pages ─────────────────────────────────────────────────
  const businessPages: MetadataRoute.Sitemap = businesses.map((b) => ({
    url: `${BASE}/business/${b.slug}`,
    lastModified: new Date(b.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [
    ...staticPages,
    ...categoryPages,
    ...categoryByCityPages,
    ...businessPages,
  ];
}
