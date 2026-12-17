---
name: project
description: What the Eggflame website is and how it's built — its commands (install, checks, run, updates, audit), its security questions, how it deploys, its architecture, content about real creators, and its gotchas. Read it with the guidelines skill before any work in this repo; the other skills point here for the project's own details.
---

# Eggflame website

<!-- This file belongs to the project: the other skills are the same in
     every repo and point here for what differs. Where this file says
     something different from another skill, this file wins. -->

The static website for Eggflame's creator-marketing services: brands
reach tech audiences through creators. Astro with React islands, Tailwind CSS 4 and shadcn/ui, hosted on
Cloudflare Pages. Pages are in `src/pages/`, shared layouts in
`src/layouts/`, sections and UI in `src/components/`, content in
`src/data/`, site settings in `src/config/site.mjs`, theme tokens in
`src/styles/global.css`. The README has the full map.

## Setup

- Install the dependencies (also in a new worktree): `npm install` (CI uses
  `npm ci`).
- The dependency manifest: `package.json`. Node's version is in `.nvmrc`.
- **Worktrees in T3 Code** (its `t3_*` tools are there): move the thread
  into one with `t3_worktree_handoff` (`startFromOrigin: true`), so T3's
  own run command starts the site from the same folder. `t3_worktree_status`
  says whether the thread has one and where. Clean up the worktree and
  branch **before** settling or organizing the thread. An unattended run
  that handles several issues makes its worktrees with
  `sh .agents/skills/guidelines/worktree.sh new <branch>` instead: the
  handoff moves the whole thread.

## Checks

Run the ones for the parts you touched. CI runs them too, then the
`site-audit` skill's SEO check (`seo-check.mjs`) and a broken-link check
of the site's own links on the build.

- `npm run check`: Astro and TypeScript diagnostics, ESLint, Prettier.
  `npm run format` and `npm run lint:fix` fix most of what it finds.
- `npm test </dev/null` (`tests/`)
- `npm run build`

## Run

- Start the site: `npm run dev`, on `http://localhost:4321` (or the next
  free port: see Gotchas). Every page is reachable from the header; there's
  no sign-in or seed data.
- The CSP and the built HTML only exist in a build: for those, use
  `npm run build` and `npx astro preview` ("Website", below).
- The contact form posts to Web3Forms for real: try its validation, but
  don't send it unless the maintainer wants a test message.

## Upkeep

- What has a newer version: `npm outdated`. Known vulnerabilities:
  `npm audit`.
- **Dependabot stays on here** (`.github/dependabot.yml`): weekly PRs for
  npm (patch and minor grouped as `minor-and-patch`) and for GitHub
  Actions. When a PR of ours covers one, close it with a comment naming the
  PR that replaces it. Leave blocked major updates open: they're still to
  do.
- Updates within the current major go together with `npm install
<pkg>@^<version>`, so `package.json` moves too (`npm update` only changes
  the lockfile). An update is a PR of its own, never mixed into other work.
- Before a major update, check the peer dependencies of what builds on it
  (`npm view <pkg>@latest peerDependencies`). An `ERESOLVE` from `npm
install` names the package that's holding it back.
- **Every full housekeeping pass rechecks the LinkedIn groups' member
  counts** ("Content about real people"). Unlike the rest of a full pass,
  it changes them rather than filing an issue. When a count has changed,
  update it and the "checked" date in `src/data/communities.ts`, and open a
  PR of its own that waits for the maintainer's review. If the preview
  browser isn't signed in to LinkedIn, say so in the report and leave the
  counts as they are.

## Code

What the `housekeeping` and `ui-consistency` questions mean on this site:

- **Existing pieces first:** the shadcn/ui components in
  `src/components/ui/` (add one with `npx shadcn@latest add <component>`
  rather than another UI library, and list its license in
  `THIRD_PARTY_NOTICES.md`); icons from Tabler through astro-icon
  (`<Icon name="tabler:…" />`) in Astro files, `lucide-react` in React
  islands, custom SVGs in `src/icons/`; `cn()` (clsx + tailwind-merge) and
  `class-variance-authority` for class names and variants; a Tailwind
  utility or plain CSS.
- **Astro before React:** a React island only when it needs JavaScript in
  the browser, and `client:visible` over `client:load` where it can wait.
- **Where knowledge lives:** navigation, site metadata, FAQ answers, use
  cases, creators and other content that changes on its own go in
  `src/data/` or `src/config/site.mjs`, not in page markup; colours in the
  theme tokens. Unused things include images in `public/` and
  `src/assets/`, icons in `src/icons/` and entries in `src/data/`.
- **One look:** no arbitrary values (`text-[#…]`, `mt-[13px]`) where a
  token or a standard step exists; buttons, cards and links use the variant
  used elsewhere; curly quotes and `–` where the copy uses them.
- **Works for everyone:** light and dark mode, phone width, reduced motion
  and no JavaScript.

## Security

- **The Content Security Policy** (`security.csp` in `astro.config.mjs`):
  anything new from another domain (a script, font, embed, analytics, a
  form service) has to be added there, and widening it is a choice for the
  maintainer. Other headers are in `public/_headers`.
- **The contact form** posts to Web3Forms with a public access key and a
  `botcheck` honeypot: nothing from it is shown back on the site. Keep it
  that way, and don't add fields that collect more than a campaign enquiry
  needs.
- **Real people's details:** nothing private about creators or clients goes
  on a page, in an issue or in a PR without their agreement (below).

## Release

No versions, so there is no `release` skill and no `CHANGELOG.md`. The
`v1.0.0` tag is left from an earlier setup that deployed tags to
production; nothing uses tags now. Cloudflare Pages builds every branch
itself: a PR gets a preview (never indexed), and a merge to `main` goes
straight to production, `https://www.eggflame.com`.
There's no development site.

- Merging is shipping: look at visible changes on the PR's preview before
  merging, and run the `site-audit` skill there for larger ones.
- Never deploy by hand with `wrangler`. To roll back, revert on `main` or
  roll back to an earlier deployment in the Pages project.
- What was deployed works when the live page answers and shows the change.

## Issues and PRs

- Issues are on `Eggflame/website`. There's no `docs/roadmap.md` or
  `docs/decisions.md`: the open issues are the plan, and the reasons for a
  choice go in its issue or PR. Link an issue to the thread
  (`link_issue`) when that tool is there.
- Labels: dependency work uses `dependencies` (Dependabot's label) rather
  than `chore`.
- One change per PR: a content update and a dependency update are two PRs.
  The description says what changed and why, how you checked it, and what
  someone still has to confirm. Merge with
  `sh .agents/skills/guidelines/merge.sh <n>`: it squash-merges
  (`merge-method: squash` in `.agents/settings.yml`, as there's no
  `release` skill that needs merge commits).
- Branch protection isn't available on this plan, so auto-merge doesn't
  work: `merge.sh` waits for CI and the "Cloudflare Pages" check and
  merges once both pass.
- **The preview's address:** copy it from the Cloudflare app's comment on
  the PR (`gh pr view <n> --comments`; it comes once the "Cloudflare Pages"
  check passes) and always give that `*.pages.dev` URL. Never build it from
  the branch name: Cloudflare turns `/` into `-` and cuts the branch part to
  28 characters (`t3/update-creators-page-number` became
  `t3-update-creators-page-numb.website-qy0.pages.dev`), and a wrong
  address answers 404 for every page.

## Content about real people

- The site names real creators and shows their reach. Only show a creator
  who has agreed to appear; a creator who declines is removed everywhere
  (pages, hero, use cases, alt text). Creators and their reach live in
  `src/data/creators.ts` (used by the hero and the creators page); use
  cases list theirs in `src/data/use-cases.json`.
- Reach numbers are rounded down to a multiple of 5K (83,171 → `80K+`,
  346,618 → `345K+`). When a number comes from a public tracker rather
  than from the creator, say so in the PR so someone confirms it.
- To recheck reach: LinkedIn followers are on each profile (needs a
  sign-in in the preview browser; find a profile with LinkedIn's people
  search); newsletter counts are on the Substack homepage ("Over N
  subscribers"); YouTube shows a cookie consent page in the preview
  browser, so ask Arjan for his count. Arjan's newsletter count isn't
  public either. Profiles: `linkedin.com/in/` `damienbenveniste`,
  `lanchuhuong`, `nk-systemdesign-one`, `maria-vechtomova`,
  `robbert-van-vlijmen`; newsletters `newsletter.theaiedge.io`,
  `newsletter.systemdesign.one`, `marvelousmlops.substack.com`.
- Creator photos are 500×500 JPEGs in `src/assets/images/`, shown as
  circles: crop out any frame or ring baked into a profile picture. Import
  a new one in `src/data/creators.ts`; pages get it with `photo(name)` and
  show it with Astro's `<Image />` (WebP, sized to how it's shown), never a
  plain `<img src="/…">`. When a photo comes from a public profile rather
  than from the creator, say so in the PR so someone confirms the creator
  is fine with it.
- Keep the totals consistent: the hero's "30+ creators" and the creators
  page's "…and N+ more" have to add up.
- The LinkedIn groups (name, link, members) are in
  `src/data/communities.ts`, with the exact member counts; the pages show
  them and their total (creators page and hero) rounded down with
  `millions()`. To recheck the counts, open the group links in the preview
  browser after the maintainer signs in to LinkedIn there: group pages need
  a sign-in. The group's own count is the first "N members" in the page's
  text; the later ones are suggested groups.

## Unattended work

- **Also pick up** open Dependabot PRs. Its grouped `minor-and-patch` npm PR
  merges without review under the `dependencies` category; its GitHub
  Actions updates always go to review.
- **Always for review, here:**
  - anything about real people or companies: creators, their reach numbers
    and photos (`src/data/creators.ts`, `src/assets/images/`), use cases
    (`src/data/use-cases.json`), LinkedIn groups (`src/data/communities.ts`),
    brand logos (`src/data/brands.ts`, `public/logos/`), and the totals
    shown for them;
  - the privacy page, the contact form and Web3Forms, analytics and
    third-party scripts, the CSP, `public/_headers`, `robots.txt`,
    `src/config/`, and anything else that changes SEO, indexing, tracking
    or privacy;
  - the build and deploy configuration: `astro.config.mjs`, `.nvmrc`,
    `package.json` scripts and engines, `.github/`, and the Cloudflare
    Pages project.
- The `automerge` label doesn't cover content about real people or
  companies, or the privacy page.
- **Merging** waits for CI and the "Cloudflare Pages" check (merging
  deploys to production). Run the `site-audit` skill on the preview when the
  change touches the layout, head, images or fonts. The report gives each
  open PR's preview URL.
- **If it breaks production** (`www.eggflame.com`), revert on `main` right
  away.

## Architecture

- A static site: Astro builds every page to HTML at build time, and there's
  no server of our own. The only outside services are Cloudflare Pages
  (hosting, previews, `public/_headers`) and Web3Forms (the contact form).
- The parts and where they live: pages in `src/pages/`, the document and
  the header-and-footer frame in `src/layouts/` (`Layout.astro`,
  `SiteLayout.astro`), sections in `src/components/`, shadcn/ui controls in
  `src/components/ui/`, content in `src/data/`, settings in
  `src/config/site.mjs`, theme tokens in `src/styles/global.css`. The
  README's "Structure" lists them file by file.
- Entry points and boundaries: `astro.config.mjs` (integrations, CSP,
  fonts, redirects, sitemap); the only React island that hydrates,
  `MobileNavigation.tsx` (other React components render on the server,
  and `ScrollReveal.astro` is a plain script); the contact form's post to Web3Forms
  (`ContactForm.astro`, `src/utils/validation.ts`); `INDEXABLE` in `src/config/site.mjs`, which
  keeps previews out of search engines.
- The concepts, in the site's words: creator (and their reach), LinkedIn
  group, brand, use case, FAQ question, campaign.
- The flows that matter most: content in `src/data/` becoming a page; a
  contact enquiry from the form to Web3Forms; the theme toggle
  (`data-theme`); a PR's preview and a merge to `main` deploying to
  production.
- Link `docs/architecture.md` from the README, under "Structure".

## Website

- Build: `npm run build`, into `dist/`. Pages are built as `faq.html` and
  served at `/faq`; `mediakit.html` is a redirect stub (the SEO check skips
  it).
- Serve the build: `npx astro preview`, which runs detached on
  `http://localhost:4321` (see Gotchas for the port); stop it with `npx
astro preview stop`.
- The live site: `https://www.eggflame.com/`. `http://` and the bare
  domain redirect to it.
- Headers come from Cloudflare Pages and `public/_headers`, so check them on
  the live site or a PR preview. The rest of the CSP is a `<meta>` tag
  Astro builds into each page. To check nothing is blocked, open every page
  of `astro preview` with the browser console open, use the theme toggle,
  mobile menu, FAQ and contact form, and look for "Content Security Policy"
  errors.
- Structured data: JSON-LD `Organization` on the home page, `FAQPage` on
  the FAQ. `robots.txt` (built by `src/pages/robots.txt.ts`) points to
  `sitemap-index.xml`. The share image is `og.jpg`. Redirects in
  `astro.config.mjs` must still point at live pages.
- For accessibility, the manual pass also covers the skip link and the
  mobile menu (opens and closes with the keyboard, Escape too).

## Gotchas

### Building and pages

- Astro skips files in `src/pages/` whose name starts with `_`: that's how
  a page is kept as an unpublished draft. Publishing or unpublishing one
  also means the nav link (`src/data/navigation.ts`, shared by header,
  mobile menu and footer), links in FAQ answers (`src/data/faq/*.md`) and
  on pages (`faq.astro`), redirects in `astro.config.mjs` and the README's
  page list. `grep -rn "/<page>" src README.md astro.config.mjs` finds them.
- Pages are built as `faq.html`, not `faq/index.html` (`build.format:
"file"` in `astro.config.mjs`), so Cloudflare Pages serves them at `/faq`
  without redirecting to `/faq/`. During the build `Astro.url.pathname` is
  `/faq.html`: use `pagePath(Astro.url)` from `src/utils/page-path.ts` for
  the page's path. Links and URLs never end in `/` (except the home page).
- The CSP (`security.csp` in `astro.config.mjs`) allows only Astro's own
  scripts, the site's styles and fonts, and requests and form posts to
  Web3Forms. Anything new from another domain is blocked with only a
  console error to show it. Inline `<script>`s are fine: Astro hashes them.
  The CSP isn't active in `npm run dev`: test with `npm run build` and
  `npx astro preview`.
- Keep `src/pages/404.astro`: without a `404.html` in the build, Cloudflare
  Pages answers every unknown URL with the home page and status 200.
  `tests/build.test.mjs` builds the site to check it.
- Tests of the built pages go in `tests/build.test.mjs`, which builds the
  site once for all of them: two test files that each build the site run
  their builds at the same time, and those hang.
- Astro's `build()` takes `outDir` as a plain path: a `file:` URL string
  is read as a relative folder and builds into `./file:/…` in the repo.
- `npm run build` in a worktree inside another checkout (such as
  `.worktrees/<name>`) fails with "Tsconfig not found
  astro/tsconfigs/strict" when that outer checkout has no `node_modules`:
  run `npm install` in the outer checkout too.

### Styles

- Dark mode is `data-theme="dark"` on the root, not the OS setting: use
  Tailwind's `dark:` variant, and `:global([data-theme="dark"]) .x` inside
  an Astro `<style>` block (those styles are scoped). Check every change in
  both themes.
- The brand accent is `#c53b12` in light mode and `orange-300` in dark
  mode: use `text-brand` (the `--brand` token), not the raw colours.
  `text-primary` isn't the same: primary is yellow in dark mode. Tinted
  surfaces are `bg-secondary` (`#ffedd5` / `#38251d`), with
  `text-secondary-foreground` on top. Reuse the theme tokens in
  `src/styles/global.css` rather than new colours. Oranges that stay the
  same in both themes (glows, rings, lines) are `--ember-200` … `--ember-900`
  (`text-ember-300` etc.), the dark-mode yellow is `--sun`, and the tinted
  page background is the `.surface-glow` class (move its glows with
  `--glow-at` and `--glow-at-2`).
- Keyboard focus has one style for the whole site: a 2px `--ring` outline
  with a 2px offset, set on `:focus-visible` in `src/styles/global.css`.
  Don't add `focus-visible:ring-*`/`outline-*` classes or `outline-none` to
  links, buttons or fields (also strip them from new shadcn components):
  they override or hide it.
- Prettier sorts Tailwind classes (`prettier-plugin-tailwindcss`, listed
  last in `.prettierrc`), including inside `cn()` and `cva()`. Until a
  release fixes it (#40), it doesn't sort `.astro` files:
  prettier-plugin-astro 1.x changed its AST. Keep classes there in the
  plugin's order by hand when convenient; `npm run format` won't flag them.
- Fonts are self-hosted with Astro's Fonts API: `fonts` in
  `astro.config.mjs` downloads them from Google Fonts at build time, and
  `<Font />` in `Layout.astro` adds them with a preload for the weights
  above the fold. Use them through `--font-inter` / `--font-heading`, never
  a font name. A new weight or family goes there (and its license in
  `THIRD_PARTY_NOTICES.md`), not in a `<link>` to Google.
- Animations go inside `@media (prefers-reduced-motion: no-preference)` or
  use `motion-safe:`; content must stay visible without JavaScript.

### Git and npm

- Before a `git checkout <file>` or `git restore` to undo a failed
  experiment, check `git diff` for other changes in that file: it throws
  them away too. A failed `npm install` (ERESOLVE) changes nothing, so
  there's nothing to undo.

### Auditing the site

- **Port 4321 may be another worktree's site:** when another checkout's
  preview or dev server already holds 4321, `astro preview` quietly takes
  the next free port, and checks against `localhost:4321` audit the wrong
  code. Read the port `astro preview` prints (or check `lsof -iTCP:4321
-sTCP:LISTEN` and that process's folder) and use that.
- **pa11y needs `--wait 2000` here:** with less, it checks while the
  entrance animations are still running. `audit.sh pages` waits only
  1000 ms, so recheck each page it flags by hand before fixing anything:
  `npx -y pa11y@9 --runner axe --runner htmlcs --wait 2000 <url>`.
- **False contrast errors:** axe can't measure text over the gradients and
  images on the home, creators and contact pages, which gives dozens of
  "needs review" results; the filter in `site-audit` drops them.
- **The contact form honeypot:** HTML_CodeSniffer flags the hidden
  `botcheck` checkbox as an unlabelled field. It's `display: none`, so
  screen readers never see it. Leave it as it is.
- **A broken cached Puppeteer browser** also breaks pa11y:
  `PUPPETEER_EXECUTABLE_PATH` pointing at the installed Chrome avoids it.
- **Outbound links:** creator channels and partner sites move, but some
  sites block automated requests. Open anything linkinator reports as
  broken before changing it.
