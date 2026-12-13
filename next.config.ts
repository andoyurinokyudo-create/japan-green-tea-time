import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    '/*': ['./content/lessons/**/*.md']
  }
};

export default nextConfig;
