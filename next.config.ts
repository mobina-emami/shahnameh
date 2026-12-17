import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=1 builds the GitHub Pages version (see .github/workflows/pages.yml):
 * a plain static site under BASE_PATH whose search talks to the laptop's
 * semantic_media_rag API (src/lib/backend.ts). Cache Components and Partial
 * Prefetching are not supported with `output: "export"`, so they are off there.
 */
const isStatic = process.env.STATIC_EXPORT === "1";
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isStatic
    ? {
        output: "export",
        basePath: basePath || undefined,
        trailingSlash: true,
        images: { unoptimized: true },
        env: { NEXT_PUBLIC_STATIC_EXPORT: "1", NEXT_PUBLIC_BASE_PATH: basePath },
      }
    : { cacheComponents: true, partialPrefetching: true }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
