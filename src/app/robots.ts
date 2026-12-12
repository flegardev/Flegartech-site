import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: siteConfig.isPreview ? { userAgent: "*", disallow: "/" } : { userAgent: "*", allow: "/" },
    ...(siteConfig.isPreview ? {} : { sitemap: `${siteConfig.url}/sitemap.xml` }),
  };
}
