import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/tours";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${BUSINESS.domain}/sitemap.xml`,
  };
}
