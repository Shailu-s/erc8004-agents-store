import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mark native modules as external for server-side only
  serverExternalPackages: ['better-sqlite3'],
};

export default nextConfig;
