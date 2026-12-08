import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "astro";

// Cloudflare Pages serves 404.html with status 404 for unknown URLs; without
// it, it treats the site as a single-page app and answers with the home page.
test("the build has a noindex 404 page that the sitemap leaves out", async (t) => {
  const outDir = await mkdtemp(join(tmpdir(), "eggflame-build-"));
  t.after(() => rm(outDir, { recursive: true, force: true }));
  await build({
    root: fileURLToPath(new URL("..", import.meta.url)),
    outDir,
    logLevel: "error",
  });

  const page = await readFile(join(outDir, "404.html"), "utf8");
  assert.match(page, /<h1[^>]*>\s*Page not found\s*<\/h1>/);
  assert.match(page, /<meta name="robots" content="noindex[^"]*"/);
  assert.match(page, /href="\/creators"/);

  const sitemap = await readFile(join(outDir, "sitemap-0.xml"), "utf8");
  assert.doesNotMatch(sitemap, /404/);
});
