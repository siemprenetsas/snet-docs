import { createMDX } from 'fumadocs-mdx/next';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    dangerouslyAllowSVG: true,
    minimumCacheTTL: 0,
  },
  async rewrites() {
    return [
      { source: '/chamilo', destination: '/docs/chamilo' },
      { source: '/chamilo/:path*', destination: '/docs/chamilo/:path*' },
      { source: '/sistema-electoral', destination: '/docs/sistema-electoral' },
      { source: '/sistema-electoral/:path*', destination: '/docs/sistema-electoral/:path*' },
      { source: '/morce', destination: '/docs/morce' },
      { source: '/morce/:path*', destination: '/docs/morce/:path*' },
      { source: '/recalh', destination: '/docs/recalh' },
      { source: '/recalh/:path*', destination: '/docs/recalh/:path*' },
      { source: '/paginas-web', destination: '/docs/paginas-web' },
      { source: '/paginas-web/:path*', destination: '/docs/paginas-web/:path*' },
      {
        source: '/google-workspace-for-education',
        destination: '/docs/google-workspace',
      },
      {
        source: '/google-workspace-for-education/:path*',
        destination: '/docs/google-workspace/:path*',
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/docs/sinai',
        destination: 'https://ayudasinai.siempre.net.co/',
        permanent: false,
      },
      {
        source: '/docs/sinai/:path*',
        destination: 'https://ayudasinai.siempre.net.co/',
        permanent: false,
      },
    ];
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
