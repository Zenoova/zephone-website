import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // The CommonJS entry point of Passenger (cPanel).
    "server.js",
  ]),
  {
    // The Open Graph images are rendered by Satori, which only paints a plain <img>.
    files: ["src/components/og/**"],
    rules: { "@next/next/no-img-element": "off" },
  },
]);

export default eslintConfig;
