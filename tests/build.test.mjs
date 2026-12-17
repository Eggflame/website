import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "astro";

// Tests of the built pages share one build: two builds of the same site at
// once (one per test file) hang.
let outDir;
before(async () => {
  outDir = await mkdtemp(join(tmpdir(), "eggflame-build-"));
  await build({
    root: fileURLToPath(new URL("..", import.meta.url)),
    outDir,
    logLevel: "error",
  });
});
after(() => rm(outDir, { recursive: true, force: true }));

const read = (file) => readFile(join(outDir, file), "utf8");
const images = (html) => html.match(/<img\b[^>]*>/g) ?? [];

// Cloudflare Pages serves 404.html with status 404 for unknown URLs; without
// it, it treats the site as a single-page app and answers with the home page.
test("the build has a noindex 404 page that the sitemap leaves out", async () => {
  const page = await read("404.html");
  assert.match(page, /<h1[^>]*>\s*Page not found\s*<\/h1>/);
  assert.match(page, /<meta name="robots" content="noindex[^"]*"/);
  assert.match(page, /href="\/creators"/);

  const sitemap = await read("sitemap-0.xml");
  assert.doesNotMatch(sitemap, /404/);
});

// Without a size, the layout shifts when a logo loads.
test("brand logos have a width and height", async () => {
  for (const page of ["index", "contact", "use-cases"]) {
    const logos = images(await read(`${page}.html`)).filter((img) =>
      img.includes('src="/logos/'),
    );
    assert.ok(logos.length > 0, `${page} shows brand logos`);
    for (const logo of logos) {
      assert.match(logo, /\bwidth="\d+"/, `${page}: ${logo}`);
      assert.match(logo, /\bheight="\d+"/, `${page}: ${logo}`);
    }
  }
});

// The first creator photo is the creators page's largest element: a lazy one
// delays its largest paint.
test("the first row of creator photos loads right away", async () => {
  const photos = images(await read("creators.html")).filter((img) =>
    img.includes('src="/_assets/'),
  );
  for (const photo of photos.slice(0, 3)) {
    assert.doesNotMatch(photo, /loading="lazy"/, photo);
  }
  assert.match(photos[0], /fetchpriority="high"/);
  assert.match(photos[3], /loading="lazy"/);
});

// Arjan's photo in the hero is the largest thing on screen when the home
// page loads, so it downloads first (#98); only that one gets the hint.
test("only the hero's front photo has a high fetch priority", async () => {
  const urgent = images(await read("index.html")).filter((img) =>
    img.includes('fetchpriority="high"'),
  );
  assert.equal(urgent.length, 1, urgent.join("\n"));
  assert.match(urgent[0], /arjan/);
});

// The eyebrow labels and page titles share one style each (#76); copies
// written out per page drifted apart in size, weight and colour.
test("page titles and eyebrow labels use the shared styles", async () => {
  for (const page of [
    "about",
    "contact",
    "creators",
    "faq",
    "use-cases",
    "404",
  ]) {
    const html = await read(`${page}.html`);
    const h1 = html.match(/<h1\b[^>]*>/)?.[0];
    assert.match(h1, /class="[^"]*\bpage-title\b/, `${page}: ${h1}`);
    assert.match(html, /class="[^"]*\beyebrow\b/, `${page} has an eyebrow`);
  }
  for (const page of [
    "index",
    "about",
    "contact",
    "creators",
    "faq",
    "use-cases",
    "404",
  ]) {
    const html = await read(`${page}.html`);
    assert.doesNotMatch(html, /tracking-\[0\.18em\]/, page);
  }
});

// ScrollReveal is a plain script (#99): as a React island it made the home and
// about pages download React on desktop, where the mobile menu doesn't load.
test("scroll reveals don't load React", async () => {
  for (const page of ["index", "about"]) {
    const html = await read(`${page}.html`);
    assert.match(html, /data-scroll-reveal/, page);
    const islands = html.match(/component-url="[^"]*"/g) ?? [];
    for (const island of islands) {
      assert.match(island, /MobileNavigation/, `${page}: ${island}`);
    }
  }
});
