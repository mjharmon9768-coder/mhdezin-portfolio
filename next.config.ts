import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This project lives on an external drive where native file watchers fail
  // (EMFILE / phantom change events), so poll for changes instead.
  webpack: (config) => {
    config.watchOptions = {
      poll: 1000,
      aggregateTimeout: 300,
      ignored: ["**/node_modules/**", "**/.next/**", "**/.git/**"],
    };
    return config;
  },
};

export default nextConfig;
