import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The whole app runs in the browser, so plain files are all we need to host
  output: 'export',
};

export default nextConfig;
