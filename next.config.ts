import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  compress: true,
  images: {
    qualities: [75, 80, 90, 100],
  },
};

export default nextConfig;
