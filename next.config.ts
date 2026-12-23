import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      new URL('https://ftp.goit.study/img/harmoniq/users/*'),
      new URL('https://ftp.goit.study/img/habits/**'),
      new URL('https://res.cloudinary.com/**'),
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
    ],
  },
};

export default nextConfig;
