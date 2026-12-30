import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/properties/**": ["./data/video-base64/**"],
  },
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
      {
        source: "/line",
        destination:
          "https://line.me/ti/g2/1wz1YCPodR-QaNfAgJmnG9AcN33FRB76XAJ1vQ",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
