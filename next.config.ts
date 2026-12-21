import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      new URL('https://ftp.goit.study/img/harmoniq/users/*'),
    ],
  },
};

export default nextConfig;