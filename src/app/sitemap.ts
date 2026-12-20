import type { MetadataRoute } from "next";
import { getStore } from "@/lib/data/store";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.daacdataconsult.com.ng";
  const store = getStore();
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/industries",
    "/projects",
    "/team",
    "/insights",
    "/book-consultation",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const serviceRoutes = store.services
    .filter((s) => s.status === "published")
    .map((s) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: new Date(s.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const articleRoutes = store.articles
    .filter((a) => a.status === "published")
    .map((a) => ({
      url: `${baseUrl}/insights/${a.slug}`,
      lastModified: new Date(a.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  const projectRoutes = store.projects
    .filter((p) => p.status === "published" && p.verified)
    .map((p) => ({
      url: `${baseUrl}/projects/${p.slug}`,
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes, ...projectRoutes];
}
