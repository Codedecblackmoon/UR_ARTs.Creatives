import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/og-image.png",
        destination: "/r2.webp",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
