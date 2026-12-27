import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/tours";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/tours", "/destinations", "/gallery", "/about", "/book"];
  return routes.map((path, index) => ({
    url: `${BUSINESS.domain}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: index === 0 ? 1 : 0.8,
  }));
}
