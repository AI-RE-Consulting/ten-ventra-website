import type { MetadataRoute } from "next";
import { CONTENT_UPDATED } from "@/data/content";
import { ALL_PATHS, absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PATHS.map((path) => ({
    url: absoluteUrl(path),
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
