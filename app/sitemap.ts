import type { MetadataRoute } from "next";

import { buildRoutes } from "@/lib/site-core/routes";
import { absolute, site } from "@/lib/site-core/site";

export const dynamic = "force-dynamic";

/** Every page of the site at its own address (the custom domain once it is set). */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return buildRoutes(site().config).map((p) => ({
    url: absolute(p.path),
    lastModified: now,
    changeFrequency: p.kind === "legal" ? "yearly" : "monthly",
    priority: p.kind === "home" ? 1 : p.kind === "service" ? 0.8 : p.kind === "legal" ? 0.2 : 0.6,
  }));
}
