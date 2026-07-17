import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "talkiepedia.forgealumnus.com",
        pathname: "/image/**",
      },
    ],
  },
};

export default nextConfig;
