import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ftp.goit.study',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'placehold.co',
        pathname: '/**',
      },
      new URL('https://ftp.goit.study/img/harmoniq/users/*'),
      new URL('https://ftp.goit.study/img/habits/**'),
      new URL('https://res.cloudinary.com/**'),
    ],
  },
};

export default nextConfig;
