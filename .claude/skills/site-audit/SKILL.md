---
name: site-audit
description: Audit the built Eggflame website the way visitors and search engines see it — page speed (Lighthouse, Core Web Vitals), accessibility (axe, keyboard, zoom), SEO and social sharing tags, broken links, and security headers. Run before merging a larger change, after changes to the layout, head, images or fonts, as part of a full housekeeping pass over the whole site, or when asked for an audit.
---

# Site audit

Housekeeping reviews the code; this audit measures the built site. It's
slower (build, serve, run tools on every page), so it isn't part of every
change. Run it:

- before merging a larger visible change (it goes live on merge),
- after changes to `Layout.astro`, `SiteLayout.astro`, images, fonts or
  scripts loaded on every page,
- in a full housekeeping pass over the whole site,
- when asked for an audit.

Fix what's small and clearly better. Anything bigger becomes an issue (see
"Tracking work in GitHub issues" in website-guidelines), one per problem.

## Setup

Build and serve the site, and keep tool output outside the repo (a temp
folder):

```sh
npm run build
npx astro preview          # runs detached on http://localhost:4321
# … run the checks …
npx astro preview stop
```

The pages are the `.html` files in `dist/` (`faq.html` is served at
`/faq`). `mediakit.html` is a redirect, so skip it.

## The checks

### 1. Speed and overall scores: Lighthouse

Run it on every page, for mobile (the default; it's what Google ranks on)
and desktop:

```sh
npx -y lighthouse@12 http://localhost:4321/creators --quiet \
  --chrome-flags="--headless=new" --output=json --output-path=creators.json
# add --preset=desktop for the desktop run
```

Aim for 90+ in performance and best practices, and 100 in accessibility
and SEO. Read the failing audits, not just the scores. On this site they
point at:

- **Images:** modern formats (WebP/AVIF), sizes that match how they're
  shown, `width`/`height` set, `loading="lazy"` below the fold. Astro's
  `<Image />` from `astro:assets` handles the first three.
- **Render-blocking CSS and fonts:** font files loaded on pages that don't
  use them, missing `font-display: swap`, a late-discovered LCP image (it
  should be in the HTML, not added by JavaScript).
- **JavaScript:** React islands that could be plain Astro, `client:load`
  that could be `client:visible`.

Local scores run against `astro preview`, without Cloudflare's compression
and CDN. For real-world numbers, run Lighthouse on the Cloudflare Pages
preview of the PR or on https://www.eggflame.com.

### 2. Accessibility: axe and by hand

Lighthouse runs only some of axe's rules. Run all of them, plus
HTML_CodeSniffer, with pa11y on every page:

```sh
PUPPETEER_EXECUTABLE_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  npx -y pa11y@9 --runner axe --runner htmlcs --wait 2000 \
  --reporter json http://localhost:4321/contact > contact.json
node -e 'for (const i of require("./contact.json"))
  if (!i.runnerExtras?.needsFurtherReview)
    console.log(i.runner, i.code, i.selector)'
```

pa11y reports axe's "needs review" results as errors (see Gotchas); the
filter above leaves only real failures.

Tools catch about a third of the problems, so also check by hand:

- **Keyboard only:** Tab through each page. Every link, button and form
  field is reachable in a sensible order, focus is visible, the skip link
  works, the mobile menu opens and closes with the keyboard (Escape too).
- **Zoom to 200% and 320px width:** nothing is cut off or overlaps, no
  horizontal scrolling.
- **Both themes, reduced motion, no JavaScript:** contrast holds in dark
  mode; content is visible with reduced motion and with JavaScript off.
- **Meaning:** one `<h1>` per page and headings in order; link text that
  makes sense on its own ("See all creators", not "click here"); `alt`
  that says what an image shows, empty when it's decorative; form errors
  that say what to fix.

### 3. SEO and sharing

```sh
node .claude/skills/site-audit/seo-check.mjs
```

CI runs it on every PR. It checks every built page for a title, a description of 50–160
characters, unique titles and descriptions, a canonical URL, Open Graph
tags, exactly one `<h1>`, `lang` on `<html>`, and that the sitemap
includes every indexed page and leaves out `noindex` ones. Then check by
hand:

- `robots.txt` exists and points to `sitemap-index.xml`.
- Titles and descriptions read well and say what the page offers. They're
  what people see in search results.
- Structured data (JSON-LD `Organization` on the home page, `FAQPage` on
  the FAQ) passes https://validator.schema.org.
- The share preview looks right: `og.jpg` is 1200×630 and readable when
  small. Paste a URL into https://www.opengraph.xyz to see it.
- Redirects (`astro.config.mjs`) still point at live pages.

### 4. Broken links

```sh
npx -y linkinator@6 http://localhost:4321/ --recurse \
  --skip "^(?!http://localhost)"
```

CI runs this internal check on every PR. Then run it once without
`--skip` to check outbound links too. Creator channels
and partner sites move, but some sites block automated requests. Open
anything reported as broken before changing it.

### 5. Security headers and HTTPS

Headers come from Cloudflare Pages and `public/_headers`, so check the live
site or a PR preview, not `astro preview`:

```sh
curl -sI https://www.eggflame.com/
```

Look for `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`,
`Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` and
`Content-Security-Policy: frame-ancestors 'none'`. The rest of the CSP is a
`<meta>` tag in each page, which Astro builds (`security.csp` in
`astro.config.mjs`). http:// and the bare domain should redirect to
https://www.eggflame.com. https://securityheaders.com gives a quick grade.

The CSP only applies to a build (`astro preview`), not to `npm run dev`. To
check that nothing is blocked, open every page in the preview with the
browser console open, use the theme toggle, mobile menu, FAQ and contact
form, and look for "Content Security Policy" errors.

## Gotchas

- **Port 4321 may be another worktree's site:** when another checkout's
  preview or dev server already holds 4321, `astro preview` quietly takes
  the next free port, and checks against `localhost:4321` audit the wrong
  code. Read the port `astro preview` prints (or check
  `lsof -iTCP:4321 -sTCP:LISTEN` and that process's folder) and use that.
- **pa11y and "needs review":** pa11y lists axe's _incomplete_ results
  (`needsFurtherReview: true`) as errors: mostly colour contrast on text
  over gradients or images that axe can't measure. On the home, creators
  and contact pages that's dozens of false "contrast errors". Filter them
  out as above. If one looks doubtful, check its contrast by hand.
- **The contact form honeypot:** HTML_CodeSniffer flags the hidden
  `botcheck` checkbox as an unlabelled field. It's `display: none`, so
  screen readers never see it. Leave it as it is.
- **axe's own CLI** (`@axe-core/cli`) fails when its ChromeDriver doesn't
  match the installed Chrome. pa11y with `PUPPETEER_EXECUTABLE_PATH`
  avoids that, and so does a broken cached Puppeteer browser.
- **Wait for the page:** without `--wait`, pa11y can check while the
  entrance animations are still running.

## Report

Give a short table of Lighthouse scores per page (mobile and desktop),
then the findings grouped by check, each with the page, what's wrong and
why it matters. Say what you fixed, which issues you opened, and what
needs a decision from someone.
