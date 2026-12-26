import type { NextConfig } from "next";

// The design-system site: every page renders the real primitives from @tallwatch/ui (source-consumed).
const nextConfig: NextConfig = {
  // Static export: Caddy serves out/ at ui.tallwatch.com (Dockerfile here).
  output: "export",
  transpilePackages: ["@tallwatch/ui"],
};

export default nextConfig;
