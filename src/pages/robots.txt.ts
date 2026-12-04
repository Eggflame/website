import type { APIRoute } from "astro";
import { INDEXABLE } from "../config/site.mjs";

// Built from the site URL in astro.config.mjs (SITE.url), so the sitemap
// link stays right if the domain changes. The development site and previews
// turn every crawler away.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL("sitemap-index.xml", site).href;
  const body = INDEXABLE
    ? `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`
    : "User-agent: *\nDisallow: /\n";
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
