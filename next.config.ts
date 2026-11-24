import { createRequire } from "node:module";

import type { NextConfig } from "next";

const requireFromProject = createRequire(`${process.cwd()}/`);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The shared host that builds the site (cPanel) limits the processes of an account: build with one worker.
  experimental: { cpus: 1 },
  // `next dev` runs on Turbopack, which refuses to start when there is a `webpack` config (below) and no `turbopack` one: this empty one says
  // that nothing of the `webpack` config is meant for it.
  turbopack: {},
  // The host has no native SWC (its glibc is too old), so Next compiles with its WebAssembly build, which writes a helper of Cache Components
  // as an `import` in CommonJS files such as `next/og`: webpack then stops on "Cannot get final name for export 'ImageResponse'". This loader
  // writes it as a `require`, like the native SWC does (see the file). It does nothing where the native SWC runs.
  webpack(config) {
    config.module.rules.push({
      test: /[\\/]node_modules[\\/]next[\\/]dist[\\/].+\.js$/,
      enforce: "post",
      loader: requireFromProject.resolve("./scripts/wasm-swc-require-loader.cjs"),
    });
    return config;
  },
};

export default nextConfig;
