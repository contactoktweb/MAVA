import type { NextConfig } from "next";
import { projectId } from "./src/sanity/env";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // La web y el panel /admin tienen cada uno su propio layout raíz.
  experimental: { globalNotFound: true },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    // Fotos subidas desde el panel /admin
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: `/images/${projectId}/**` }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Redirecciones 301 desde las URLs del sitio anterior (WordPress) para conservar el SEO.
  async redirects() {
    return [
      { source: "/diseno-de-sonrisa", destination: "/servicios/diseno-de-sonrisa", permanent: true },
      { source: "/implantes-dentales", destination: "/servicios/implantes-dentales", permanent: true },
      { source: "/rehabilitacion-oral", destination: "/servicios/rehabilitacion-oral", permanent: true },
      { source: "/ortodoncia-digital", destination: "/servicios/ortodoncia-digital", permanent: true },
      { source: "/en/:path*", destination: "/", permanent: true },
      { source: "/feed", destination: "/", permanent: true },
      { source: "/comments/feed", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
