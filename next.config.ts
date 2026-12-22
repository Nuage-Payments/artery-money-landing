import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes the whole site to out/, ready for Netlify.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
