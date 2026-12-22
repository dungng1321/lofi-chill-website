import type { NextConfig } from 'next';

const API = 'http://localhost:8787';

const nextConfig: NextConfig = {
  transpilePackages: ['@lofi/db'],
  ...(process.env.NODE_ENV === 'production'
    ? // The whole app runs in the browser: plain files are all we need to host
      { output: 'export' }
    : {
        // "yarn dev:api" serves these. Without it, the bundled songs are used.
        rewrites: async () => [
          { source: '/api/:path*', destination: `${API}/api/:path*` },
          { source: '/audio/:path*', destination: `${API}/audio/:path*` },
        ],
      }),
};

export default nextConfig;
