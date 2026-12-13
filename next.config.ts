import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  // Um root layout por idioma: a 404 precisa do global-not-found
  experimental: { globalNotFound: true },
};

export default nextConfig;
