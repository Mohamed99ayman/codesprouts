import type { NextConfig } from "next";

// The production site (codesprouts.ie) serves from the root, so basePath is
// empty by default. For hosting a fork under a GitHub project sub-path
// (e.g. /codesprouts), set BASE_PATH at build time:
//   BASE_PATH=/codesprouts npm run build
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: 'export',
  basePath,
  // Expose the base path to the client so the image loader can prefix it.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: basePath
    ? // On a sub-path host, prefix public image paths via a custom loader.
      { loader: "custom", loaderFile: "./src/imageLoader.ts" }
    : // Root domain (production): no prefix needed.
      { unoptimized: true },
};

export default nextConfig;
