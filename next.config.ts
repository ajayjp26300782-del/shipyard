// Next.js config: static export for GitHub Pages (basePath, trailingSlash, unoptimized images).
import type { NextConfig } from "next";

// GitHub Pages serves project sites from /<repo-name>/, so production builds
// need a basePath. The deploy workflow sets GITHUB_ACTIONS automatically; to
// test the Pages build locally run: BASE_PATH=/shipyard npm run build
// Local dev and plain builds stay at "/".
const basePath =
  process.env.BASE_PATH ?? (process.env.GITHUB_ACTIONS ? "/shipyard" : "");

const nextConfig: NextConfig = {
  output: "export", // `next build` writes a static site to out/
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath }, // for imageSrc() in app/data/products.ts
  trailingSlash: true, // /products/wave-runner/index.html, which Pages serves
  images: { unoptimized: true }, // no image server on static hosting
};

export default nextConfig;
