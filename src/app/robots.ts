import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// 不在這裡寫出後台路徑：robots.txt 任何人都看得到，後台已由 middleware 擋下並設 noindex。
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
