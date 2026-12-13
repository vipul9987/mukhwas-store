import type { MetadataRoute } from "next";
import { absolute, previewDeployment } from "@/lib/utils/seo";

export default function robots(): MetadataRoute.Robots {
  if (previewDeployment) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin/", "/api/"] }, sitemap: absolute("/sitemap.xml") };
}
