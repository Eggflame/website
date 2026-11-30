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
      // Match the canonical URLs, which omit the trailing slash (except "/").
      serialize: (item) => ({
        ...item,
        url: item.url.replace(/(?<=[^/])\/$/, ""),
      }),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: "lightningcss",
    },
  },
  build: {
    assets: "_assets",
  },
  // The media kit page was replaced by /creators; keep old links working.
  redirects: {
    "/mediakit": "/creators",
  },
  compressHTML: true,
});
