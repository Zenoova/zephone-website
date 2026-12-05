import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

// Written once, when the site is built.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#0b0b0b",
    theme_color: "#0b0b0b",
    icons: [
      { src: "/icon.png", type: "image/png" },
      { src: "/apple-icon.png", type: "image/png" },
    ],
  };
}
