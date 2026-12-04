import type { NextConfig } from "next";

// Exportação estática: o site é uma página só, sem servidor. A verificação
// final roda sobre a pasta `out` gerada pelo build.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
