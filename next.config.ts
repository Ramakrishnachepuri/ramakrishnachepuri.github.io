import type { NextConfig } from "next";

// GitHub Pages user site (Ramakrishnachepuri.github.io) is served from the domain root,
// so basePath stays empty. For a project site you would set basePath: "/<repo-name>".
const nextConfig: NextConfig = {
  output: "export",
  basePath: "",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
