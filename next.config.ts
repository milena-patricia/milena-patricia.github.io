import type { NextConfig } from "next";

const config: NextConfig = {
  output: "export", // site 100 % statique : fonctionne sur GitHub Pages et sur Vercel
  trailingSlash: true,
  images: { unoptimized: true }, // les images sont préparées par scripts/images.mjs
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
};
export default config;
