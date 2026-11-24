import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The shared host that builds the site (cPanel) limits the processes of an account: build with one worker.
  experimental: { cpus: 1 },
  turbopack: {
    rules: {
      // Tailwind processes the global stylesheet, not the CSS modules of the Arc UI components (they are plain CSS modules).
      "*.css": {
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
