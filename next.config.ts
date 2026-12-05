import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A static site: GitHub Pages serves the files of `out/`, with no server behind them.
  output: "export",
  // `/download/` is the folder `download/index.html`, which leaves no doubt between that page and the pages under it.
  trailingSlash: true,
  // There is no server to resize the pictures: they are served as they are.
  images: { unoptimized: true },
};

export default nextConfig;
