import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async redirects() {
    return [
      {
        source: "/life/taiwanese-buying-property-chiang-mai",
        destination: "/life/chiang-mai-property-guide",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
