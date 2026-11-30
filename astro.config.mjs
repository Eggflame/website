// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { SITE } from "./src/config/site.mjs";

// https://astro.build/config
export default defineConfig({
  site: SITE.url,
  integrations: [
    react(),
    icon(),
    sitemap({
      filter: (page) =>
        new URL(page).pathname.replace(/\/$/, "") !== "/use-cases",
      changefreq: "weekly",
      priority: 0.7,
      lastmod: new Date(),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: "lightningcss",
    },
  },
  // Build pages as faq.html, which Cloudflare Pages serves at /faq. With
  // faq/index.html it redirects /faq to /faq/, away from the canonical URL.
  trailingSlash: "never",
  build: {
    assets: "_assets",
    format: "file",
  },
  // The media kit page was replaced by /creators; keep old links working.
  redirects: {
    "/mediakit": "/creators",
  },
  compressHTML: true,
});
