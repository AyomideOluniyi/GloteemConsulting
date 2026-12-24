import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The first version of the site is retired, so its links go to the current pages.
  async redirects() {
    return [
      { source: '/v1', destination: '/', permanent: false },
      { source: '/v1/:path+', destination: '/:path+', permanent: false },
    ];
  },
};

export default nextConfig;
