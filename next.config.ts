import type { NextConfig } from "next";

// Generic food-bank articles from the old WordPress blog that were not carried over.
const RETIRED_POSTS = [
  "the-challenges-food-banks-face-and-how-you-can-help",
  "how-to-start-a-food-bank-in-your-community-a-comprehensive-guide",
  "how-schools-and-food-banks-partner-to-feed-hungry-children",
  "the-importance-of-monetary-donatons-to-food-banks",
  "corporate-social-responsibility-that-counts-how-giving-back-through-ark-food-bank-benefits-your-business-and-the-community",
  "the-role-of-food-banks-during-economic-downturns",
  "innovative-programs-food-banks-are-using-to-combat-hunger",
  "food-bank-donations-what-items-are-most-needed",
  "volunteering-at-food-banks-what-to-expect-and-how-to-get-involved",
  "the-impact-of-food-banks-on-reducing-hunger-in-communities",
  "10-ways-to-support-your-local-food-bank-today",
  "how-food-banks-operate-in-lagos",
];

// Old WordPress URLs -> new pages, so existing search results and shared links keep working.
const OLD_URLS: Record<string, string> = {
  "/about-prophet-isaiah-macwealth": "/prophet",
  "/ark-food-bank/isaiah-macwealth-profile": "/prophet",
  "/ark-food-bank": "/food-bank",
  "/emergency-response-centre": "/emergency-response",
  "/contact-us": "/contact",
  "/contact-us-2": "/contact",
  "/march": "/give",
  "/the-ark-food-bank-thousands-benefit-from-feeding-medical-outreach-in-benin-city": "/blog/benin-outreach",
  "/ark-food-bank-impacting-3000-families-through-its-open-pantry-day": "/blog/open-pantry-3000",
  "/ark-of-light-food-and-emergency-bank-brings-relief-to-over-1500-families": "/blog/relief-1500-families",
  "/ark-of-light-food-and-emergency-bank-opens-its-doors": "/blog/opens-its-doors",
  "/food-bank-open-pantry-day-2": "/blog/open-pantry-day-dec-2023",
  ...Object.fromEntries(RETIRED_POSTS.map((slug) => [`/${slug}`, "/blog"])),
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  redirects() {
    return [
      ...Object.entries(OLD_URLS).map(([source, destination]) => ({ source, destination, permanent: true })),
      // routes from the previous version of this app
      { source: "/pillars/:slug", destination: "/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
