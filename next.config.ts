import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      // Supabase Storage public bucket URLs (guest photo uploads)
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
};

export default nextConfig;
