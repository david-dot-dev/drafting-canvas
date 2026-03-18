import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    optimizePackageImports: ['redux', 'react-redux', '@reduxjs/toolkit', 'redux-undo'],
  },
};

export default nextConfig;
