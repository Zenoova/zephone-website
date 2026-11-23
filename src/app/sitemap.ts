import type { MetadataRoute } from "next";

import { platforms } from "@/lib/device";
import { site } from "@/lib/site";

const pages = ["", "/download", "/changelog", "/support", "/privacy", "/terms", "/legal", "/licenses"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pages, ...platforms.map((p) => `/download/${p}`)].map((path) => ({ url: `${site.url}${path}`, changeFrequency: path === "" || path === "/changelog" ? "weekly" : "monthly", priority: path === "" ? 1 : path.startsWith("/download") ? 0.8 : 0.4 }));
}
