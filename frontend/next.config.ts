import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  basePath: "/pronto-solutions",

  trailingSlash: true,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;