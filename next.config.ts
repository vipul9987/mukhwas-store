import type { NextConfig } from "next";

const config: NextConfig = {
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/collections/:collection/products/:slug/", destination: "/products/:slug/", permanent: true }
    ];
  }
};
export default config;
