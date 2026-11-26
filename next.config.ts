import type { NextConfig } from "next";

// Static export so GitHub Pages can serve the site as plain files.
const nextConfig: NextConfig = {
  output: "export",
  // Served from satish627.github.io/retro/ (a GitHub Pages project site).
  basePath: "/retro",
  images: { unoptimized: true },
};

export default nextConfig;
