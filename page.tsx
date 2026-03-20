"use client";

// ─── Homepage Structured Data Component ──────────────────────────────────────
// Add this component inside your homepage (page.tsx) to help Google understand
// that LocalFind is a local business directory serving Delhi NCR.
//
// Usage:  <HomepageStructuredData />  — place before closing </body>

export function HomepageStructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LocalFind",
    url: "https://localfind.in",
    description:
      "Find trusted local businesses in Delhi NCR — plumbers, gyms, dentists, electricians and more.",
    potentialAction: {
      // This enables Google Sitelinks Search Box — a search bar appears
      // directly in Google results for your site!
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://localfind.in/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
    publisher: {
      "@type": "Organization",
      name: "LocalFind",
      url: "https://localfind.in",
      logo: {
        "@type": "ImageObject",
        url: "https://localfind.in/logo.png",
        width: 200,
        height: 60,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support@localfind.in",
        availableLanguage: ["English", "Hindi"],
      },
    },
    // BreadcrumbList for the homepage (optional but helpful)
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://localfind.in",
        },
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── Category + City Page ─────────────────────────────────────────────────────
// Route: /app/[category]/[city]/page.tsx
// Example URLs this covers:
//   /plumbers/new-delhi      → "Plumbers in New Delhi"
//   /dentists/noida          → "Dentists in Noida"
//   /gyms/gurugram           → "Gyms in Gurugram"
//
// These are the HIGHEST VALUE SEO pages — very specific search intent.

import type { Metadata } from "next";

// Map of URL slugs to display names
const CATEGORY_MAP: Record<string, string> = {
  plumbers: "Plumbers",
  dentists: "Dentists",
  gyms: "Gyms & Fitness Centers",
  electricians: "Electricians",
  restaurants: "Restaurants",
  tutors: "Tutors & Coaching Centers",
  doctors: "Doctors",
  salons: "Salons & Beauty Parlours",
  mechanics: "Car Mechanics",
  carpenters: "Carpenters",
};

const CITY_MAP: Record<string, string> = {
  "new-delhi": "New Delhi",
  noida: "Noida",
  gurugram: "Gurugram",
  faridabad: "Faridabad",
  ghaziabad: "Ghaziabad",
};

// Generates unique metadata for every category+city combination
export async function generateMetadata({
  params,
}: {
  params: { category: string; city: string };
}): Promise<Metadata> {
  const categoryName = CATEGORY_MAP[params.category] ?? params.category;
  const cityName = CITY_MAP[params.city] ?? params.city;

  const title = `${categoryName} in ${cityName}`;
  const description = `Find the best ${categoryName.toLowerCase()} in ${cityName}. Verified listings, customer ratings, instant call & WhatsApp. Updated daily.`;
  const url = `https://localfind.in/${params.category}/${params.city}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — LocalFind`,
      description,
      url,
    },
  };
}

// Static paths — pre-renders all combinations at build time for max SEO speed
export async function generateStaticParams() {
  const categories = Object.keys(CATEGORY_MAP);
  const cities = Object.keys(CITY_MAP);

  // Creates 10 categories × 5 cities = 50 pre-rendered pages
  return categories.flatMap((category) =>
    cities.map((city) => ({ category, city }))
  );
}

export default function CategoryCityPage({
  params,
}: {
  params: { category: string; city: string };
}) {
  const categoryName = CATEGORY_MAP[params.category] ?? params.category;
  const cityName = CITY_MAP[params.city] ?? params.city;

  // ── Structured Data for category page ──────────────────────────────────────
  // ItemList schema tells Google this page contains a list of businesses
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${categoryName} in ${cityName}`,
    description: `Top verified ${categoryName.toLowerCase()} in ${cityName} with ratings and contact details.`,
    url: `https://localfind.in/${params.category}/${params.city}`,
    // You can populate itemListElement dynamically from your database
    itemListElement: [
      // Example — replace with real data from Supabase
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "LocalBusiness",
          name: "Sharma Plumbing Works",
          url: "https://localfind.in/business/sharma-plumbing-works-lajpat-nagar",
        },
      },
    ],
  };

  // ── Breadcrumb Structured Data ──────────────────────────────────────────────
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://localfind.in" },
      { "@type": "ListItem", position: 2, name: categoryName, item: `https://localfind.in/${params.category}` },
      { "@type": "ListItem", position: 3, name: cityName, item: `https://localfind.in/${params.category}/${params.city}` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />

      <main>
        <h1>{categoryName} in {cityName}</h1>
        {/* Your business cards list goes here */}
      </main>
    </>
  );
}
