import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/keystatic/"],
      },
    ],
    host: "https://profile.kuromanga.id",
    sitemap: "https://profile.kuromanga.id/sitemap.xml",
  };
}
