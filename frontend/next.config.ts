import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  basePath: "/pronto-solution",

  trailingSlash: true,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;