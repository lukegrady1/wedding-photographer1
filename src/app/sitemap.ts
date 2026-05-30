import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.primaryDomain.replace(/\/$/, "");
  const routes = [
    "",
    "/portfolio",
    "/portfolio/elena-theo",
    "/about",
    "/investment",
    "/journal",
    "/inquire",
    "/privacy",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : route === "/privacy" ? 0.2 : 0.8,
  }));
}
