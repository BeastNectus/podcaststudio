import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '500mb', // Increase limit to 500MB for large podcast files
    },
  },
  // External packages for server components
  serverExternalPackages: ['sharp'],
};

export default nextConfig;
