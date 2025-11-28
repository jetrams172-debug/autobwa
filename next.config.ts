import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",          // 👈 important: static export
  images: {
    unoptimized: true,       // 👈 needed for GitHub Pages
    remotePatterns: [
      {
        protocol: "https",
        hostname: "store.storeimages.cdn-apple.com",
      },
      {
        protocol: "https",
        hostname: "www.nikon.co.in",
      },
      {
        protocol: "https",
        hostname: "png.pngtree.com",
      },
      {
        protocol: "https",
        hostname: "in.jbl.com",
      },
    ],
  },
};

export default nextConfig;
