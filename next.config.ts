import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages serves static files only, so the site is exported to `out/`.
  output: "export",
  // The default image loader needs a running Next server, which a static
  // export doesn't have. Images in `public/` are served as-is instead.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
