import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

// Where "Sign up" and "Log in" send people: the patient app.
// Vercel sets NEXT_PUBLIC_APP_URL, or VITE_APP_URL, the name the old Vite
// site used, so the existing Vercel settings keep working. Without either,
// `npm run dev` points at the patient app's dev server and a build points at
// the live app. The value is baked into the pages at build time.
function appUrl(phase: string) {
  const fromEnv = process.env.NEXT_PUBLIC_APP_URL || process.env.VITE_APP_URL;
  const fallback =
    phase === PHASE_DEVELOPMENT_SERVER ? "http://localhost:5174" : "https://app.karevo.id";
  return (fromEnv || fallback).trim().replace(/\/+$/, "");
}

export default function config(phase: string): NextConfig {
  return {
    env: { KAREVO_APP_URL: appUrl(phase) },
    // This folder is the website: keep Turbopack from treating the repo
    // root, or a stray lockfile above it, as the project.
    turbopack: { root: __dirname },
    // The 3D art is already small WebP, so it is served as is.
    images: { unoptimized: true },
    poweredByHeader: false,
    async redirects() {
      return [
        // The old site showed the about page at /about-us; this site called
        // it Why Karevo, and called the K-ID page Features.
        { source: "/about-us", destination: "/about", permanent: true },
        { source: "/why-karevo", destination: "/about", permanent: true },
        { source: "/features", destination: "/k-id", permanent: true },
      ];
    },
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "X-Frame-Options", value: "DENY" },
          ],
        },
      ];
    },
  };
}
