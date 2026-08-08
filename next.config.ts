import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/syahid-qa-portfolio",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
