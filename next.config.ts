import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Firebase Hosting — the site has no server-side
  // features, so there's no optimization server to run next/image through.
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
