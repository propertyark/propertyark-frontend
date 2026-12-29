import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

function backendImagePattern() {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!apiBaseUrl) return [];

  try {
    const backend = new URL(apiBaseUrl);
    if (!["http:", "https:"].includes(backend.protocol)) return [];
    return [
      {
        protocol: backend.protocol.slice(0, -1) as "http" | "https",
        hostname: backend.hostname,
        port: backend.port,
        pathname: "/uploads/**",
      },
    ];
  } catch {
    return [];
  }
}

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/auth/callback",
        headers: [
          { key: "Cache-Control", value: "private, no-store" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "propertyark.ng" }],
        destination: "https://www.propertyark.ng/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    // Property uploads use unique, timestamped filenames. Keep their generated
    // responsive variants cached so repeat visits do not wake the media origin.
    minimumCacheTTL: 2_678_400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
      { protocol: "https", hostname: "flagcdn.com" },
      {
        protocol: "https",
        hostname: "img.magnific.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
      {
        protocol: "https",
        hostname: "propertyark-media-prod.s3.eu-west-1.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "propertyark-backend.onrender.com",
        pathname: "/uploads/**",
      },
      ...backendImagePattern(),
    ],
  },
  /* config options here */
};

export default withSentryConfig(nextConfig, {
  org: "property-ark",
  project: "propertyark-frontend",
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,
});
