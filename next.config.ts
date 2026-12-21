import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/phm.html", destination: "/phm", permanent: false }];
  },
  async rewrites() {
    return [{ source: "/phm", destination: "/phm.html" }];
  },
};

export default nextConfig;
