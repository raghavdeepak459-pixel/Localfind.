import type { Metadata } from "next";

// ─── Site-wide default metadata ───────────────────────────────────────────────
// Every page inherits these. Individual pages can override via their own
// `export const metadata` or `generateMetadata()`.

const SITE_URL = "https://localfind.in";
const SITE_NAME = "LocalFind";
const DEFAULT_TITLE = "LocalFind — Find Trusted Local Businesses in Delhi NCR";
const DEFAULT_DESCRIPTION =
  "Search plumbers, gyms, dentists, electricians and more near you in Delhi, Noida, Gurugram & NCR. Verified listings, ratings, instant call & WhatsApp.";

export const metadata: Metadata = {
  // ── Title template ──────────────────────────────────────────────────────────
  // Child pages use: title: "Plumbers in Lajpat Nagar" → renders as
  // "Plumbers in Lajpat Nagar | LocalFind"
  title: {
    default: DEFAULT_TITLE,
    template: "%s | LocalFind",
  },

  description: DEFAULT_DESCRIPTION,

  // ── Canonical & alternates ──────────────────────────────────────────────────
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },

  // ── Open Graph (Facebook, WhatsApp previews) ────────────────────────────────
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    images: [
      {
        url: "/og-default.png", // 1200×630 px image in /public folder
        width: 1200,
        height: 630,
        alt: "LocalFind — Local Business Directory Delhi NCR",
      },
    ],
    locale: "en_IN",
  },

  // ── Twitter / X card ────────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/og-default.png"],
    site: "@LocalFindIN", // your Twitter handle
  },

  // ── Robots ──────────────────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Verification tags ────────────────────────────────────────────────────────
  // Paste the tokens from Google Search Console & Bing Webmaster Tools here
  verification: {
    google: "PASTE_GOOGLE_SEARCH_CONSOLE_TOKEN_HERE",
    other: {
      "msvalidate.01": "PASTE_BING_WEBMASTER_TOKEN_HERE",
    },
  },

  // ── App metadata ─────────────────────────────────────────────────────────────
  applicationName: SITE_NAME,
  keywords: [
    "local business directory Delhi",
    "plumber near me Delhi",
    "dentist in Delhi NCR",
    "gym near me Noida",
    "electrician Gurugram",
    "verified businesses Delhi",
    "home services near me",
  ],
  authors: [{ name: "LocalFind", url: SITE_URL }],
  creator: "LocalFind",
  publisher: "LocalFind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
