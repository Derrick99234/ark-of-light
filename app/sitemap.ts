import type { MetadataRoute } from "next";

const SITE = "https://arkoflightforallnations.com";

const PAGES = [
  "/",
  "/about",
  "/services",
  "/sanctuary-of-refuge",
  "/food-bank",
  "/emergency-response",
  "/prophet",
  "/volunteer",
  "/give",
  "/contact",
  "/blog",
  "/blog/benin-outreach",
  "/blog/open-pantry-3000",
  "/blog/relief-1500-families",
  "/blog/opens-its-doors",
  "/blog/open-pantry-day-dec-2023",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({
    url: SITE + path,
    changeFrequency: path.startsWith("/blog/") ? "yearly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/blog/") ? 0.6 : 0.8,
  }));
}
