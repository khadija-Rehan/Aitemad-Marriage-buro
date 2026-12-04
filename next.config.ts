import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // Allow local high-res PNG assets without external optimization network dependencies
    unoptimized: true,
  },
};

export default nextConfig;
