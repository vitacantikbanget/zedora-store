import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: [
    "*.ngrok-free.dev",
    "**.ngrok-free.dev",
    "*.ngrok-free.app",
    "**.ngrok-free.app",
    "*.ngrok.app",
    "**.ngrok.app",
    "*.ngrok.io",
    "**.ngrok.io",
    "*.ngrok.dev",
    "**.ngrok.dev",
    "*.trycloudflare.com",
    "**.trycloudflare.com",
    "127.0.0.1",
  ],
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
