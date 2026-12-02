import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "js", "jsx"],
  serverExternalPackages: ["node-html-parser", "undici"],
  // The brand-voice file (BRAND_VOICE_FILE) is read at runtime, so bundle the
  // brand/ folder into the route's serverless function on Vercel.
  outputFileTracingIncludes: {
    "/api/generate-meta": ["./brand/**/*"],
  },
  // The app renders no next/image, so switch the image optimizer off: the
  // /_next/image route then serves nothing, and optimizer advisories
  // (e.g. the SVG/AVIF ones fixed in next 15.5.24–15.5.29) don't reach it.
  images: { unoptimized: true },
  // No CORS headers on /api: only the app's own pages call the routes, and
  // each route refuses other origins (src/lib/server/same-origin.ts).
};

export default nextConfig;
