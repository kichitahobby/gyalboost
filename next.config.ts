import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/gyalboost",
  images: {
    unoptimized: true, // GitHub PagesではNext.jsの画像最適化が動かないため無効化
  },
};

export default nextConfig;
