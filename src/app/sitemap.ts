import type { MetadataRoute } from "next";

import { address, allPages } from "@/lib/pages";

// The legal pages come last and matter least: the landing page and the download pages are what people search for.
const priority = (path: string) => (path === "/" ? 1 : path.startsWith("/download") ? 0.8 : path === "/changelog" || path === "/support" ? 0.6 : 0.3);

// Written once, when the site is built.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages.map(({ path }) => ({
    url: address(path),
    changeFrequency: path === "/" || path === "/changelog" ? "weekly" : "monthly",
    priority: priority(path),
  }));
}
