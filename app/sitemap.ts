import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";

const BASE = "https://akashnallagonda.online";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/projects",
    "/writing",
    "/proof",
    "/about",
    "/resume",
    "/contact",
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: now,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${BASE}/projects/${p.slug}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...projectRoutes];
}
