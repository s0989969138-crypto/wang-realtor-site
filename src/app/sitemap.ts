import type { MetadataRoute } from "next";
import { ARTICLES } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/articles`, lastModified: ARTICLES[0]?.updated },
    ...ARTICLES.map((a) => ({ url: `${SITE_URL}/articles/${a.slug}`, lastModified: a.updated }))
  ];
}
