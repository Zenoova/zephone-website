import type { MetadataRoute } from "next";

import { allPages } from "@/lib/pages";
import { site } from "@/lib/site";

// The legal pages come last and matter least: the landing page and the download pages are what people search for.
const priority = (path: string) => (path === "/" ? 1 : path.startsWith("/download") ? 0.8 : path === "/changelog" || path === "/support" ? 0.6 : 0.3);

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages.map(({ path }) => ({
    url: new URL(path, site.url).toString(),
    changeFrequency: path === "/" || path === "/changelog" ? "weekly" : "monthly",
    priority: priority(path),
  }));
}
