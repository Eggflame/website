// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { appendFile } from "node:fs/promises";
import { INDEXABLE, SITE } from "./src/config/site.mjs";

// Outside production, also tell crawlers by header not to index anything:
// it covers files without a robots <meta>, like images and the sitemap.
/** @type {import("astro").AstroIntegration} */
const noindexHeader = {
  name: "noindex-header",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      if (INDEXABLE) return;
      await appendFile(
        new URL("_headers", dir),
        "\n/*\n  X-Robots-Tag: noindex, nofollow\n",
      );
    },
  },
};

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
    noindexHeader,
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
  // No code in the FAQ answers; Shiki's inline styles don't work with the CSP.
  markdown: { syntaxHighlight: false },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' https://fonts.gstatic.com",
        "connect-src 'self' https://api.web3forms.com",
        "form-action 'self' https://api.web3forms.com",
        "base-uri 'self'",
        "object-src 'none'",
      ],
      // Scripts are limited to Astro's hashes. Inline styles are allowed:
      // style="…" attributes and the <style> the mobile menu adds to lock
      // scrolling can't be hashed, and styles can't run code.
      styleDirective: {
        resources: [
          "'self'",
          "https://fonts.googleapis.com",
          "'unsafe-inline'",
        ],
      },
    },
  },
});
