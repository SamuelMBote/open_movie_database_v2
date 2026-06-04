import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {

    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'm.media-amazon.com',
      },
      {
        protocol: 'https',
        hostname: 'm.media-amazon.com',

      },
    ]

  },
};

export default nextConfig;
