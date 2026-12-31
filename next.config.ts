import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ["127.0.0.1"],
  agentRules: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.deepakenterprise.in" }],
        destination: "https://deepakenterprise.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
