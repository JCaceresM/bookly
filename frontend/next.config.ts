import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  // Optimizations for Docker
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
