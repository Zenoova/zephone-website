import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The shared host that builds the site (cPanel) limits the processes of an account: build with one worker.
  experimental: { cpus: 1 },
};

export default nextConfig;
