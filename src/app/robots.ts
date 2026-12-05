import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo/routes";
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: ["/", "/api/studio-media/", "/_next/image"], disallow: ["/studio", "/admin", "/dashboard/", "/api/", "/private/"] }], sitemap: SITE_URL + "/sitemap.xml" };
}
