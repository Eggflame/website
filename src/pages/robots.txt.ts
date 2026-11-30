import type { APIRoute } from "astro";

// Built from the site URL in astro.config.mjs (SITE.url), so the sitemap
// link stays right if the domain changes.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL("sitemap-index.xml", site).href;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
