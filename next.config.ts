import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "localhost:3000",
    "192.168.182.167",
    "192.168.182.167:3000",
    "192.168.182.167:3001",
    "*.local",
  ],
};

export default nextConfig;
