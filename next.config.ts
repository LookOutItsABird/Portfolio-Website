import type { NextConfig } from "next";

// On GitHub Pages the site lives at /Portfolio-Website. The deploy workflow sets
// NEXT_PUBLIC_BASE_PATH; locally it's empty so the site runs at http://localhost:3000/.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",      // build to plain HTML/CSS/JS in out/ (GitHub Pages can't run a server)
  trailingSlash: true,   // emit section/index.html so URLs end in "/"
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
