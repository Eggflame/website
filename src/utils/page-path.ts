/**
 * A page's public path, e.g. "/faq" or "/". Pages are built as faq.html
 * (build.format "file"), so during the build Astro.url ends in ".html";
 * Cloudflare Pages serves that file at /faq.
 */
export function pagePath(url: URL) {
  const path = url.pathname.replace(/(index)?\.html$/, "").replace(/\/$/, "");
  return path || "/";
}
