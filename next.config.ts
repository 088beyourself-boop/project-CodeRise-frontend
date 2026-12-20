import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [new URL('https://ftp.goit.study/img/harmoniq/users/*')],
  },
};

export default nextConfig;
