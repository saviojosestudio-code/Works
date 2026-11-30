import type { MetadataRoute } from "next";

/**
 * Generates robots.txt allowing search engines and Googlebot-Image
 * full access to crawl pages and favicon assets.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    host: "https://raphrev.com",
  };
}
