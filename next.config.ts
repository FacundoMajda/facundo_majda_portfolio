import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export removed: now using SSR with Node.js server
  // (required for /api routes, Better Auth, and proxy.ts).
  // Deploy to Vercel, Railway, Fly.io, or any Node.js host.
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async rewrites() {
    return [
      // The sitemap is generated so lastmod is real and localized pages are
      // listed with their hreflang alternates.
      { source: "/sitemap.xml", destination: "/api/sitemap" },
      // Markdown mirrors: /<path>.md serves the page's markdown version.
      { source: "/:path*.md", destination: "/api/md/:path*" },
      // The llms files are generated from the database, so they cannot drift
      // from the pages they describe.
      { source: "/llms.txt", destination: "/api/llms" },
      { source: "/llms-full.txt", destination: "/api/llms-full" },
    ];
  },
  async redirects() {
    return [
      {
        // The apex is canonical; send the www duplicate there (301).
        source: "/:path*",
        has: [{ type: "host", value: "www.faqmajda.xyz" }],
        destination: "https://faqmajda.xyz/:path*",
        permanent: true,
      },
      {
        // The site is Spanish first: the root lands on the Spanish home.
        // The English home lives at /en, so both keep a canonical URL.
        source: "/",
        destination: "/es",
        permanent: true,
      },
    ];
  },
  webpack(config, { dev }) {
    config.module.rules.push({
      test: /\.wgsl$/,
      loader: "@vgpu/wgsl/loader-webpack",
    });
    if (dev) {
      // OneDrive keeps touching file metadata while it syncs, which makes
      // webpack's watcher think files changed and reload forever.
      config.watchOptions = {
        ...config.watchOptions,
        poll: 1000,
        aggregateTimeout: 300,
        ignored: ["**/node_modules", "**/.git", "**/.next"],
      };
      // OneDrive also locks webpack's on-disk pack cache mid-write (ENOENT on
      // rename), corrupting the dev build. Memory cache sidesteps the writes.
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
