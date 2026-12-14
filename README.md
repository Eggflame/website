# Eggflame website

A static Astro website for Eggflame's creator-marketing services. It uses
Tailwind CSS and shadcn/ui, with React islands for interactive components.

## Development

Requires Node.js 22.23.4 or newer (`.nvmrc` pins Node 26).

```sh
npm ci
npm run dev
```

The development site runs at `http://localhost:4321`.

```sh
npm test                 # Validation and contact-form regression checks
npm run check            # Type-check, ESLint, and Prettier format check
npm run type-check       # Astro and TypeScript diagnostics
npm run lint:fix         # Fix ESLint issues where possible
npm run format           # Format all files with Prettier (also sorts Tailwind classes)
npm run build            # Static production output in dist/
npm run preview          # Preview the production build
```

CI (`.github/workflows/ci.yml`) runs `npm run check`, `npm test`, and
`npm run build` on every push to `main` and on pull requests. Dependabot opens
weekly update pull requests for npm packages and GitHub Actions.

## Deployment

The site is hosted on Cloudflare Pages (project `website`, at
`website-qy0.pages.dev`), which builds it from this repository
itself: no GitHub Actions, no tokens.

- **Pull requests** get a preview, linked in a comment on the pull request
  (the address is the branch name with `/` turned into `-`, cut to 28
  characters, then `.website-qy0.pages.dev`). Previews can't be crawled or indexed: their
  `robots.txt` disallows everything, every page has
  `<meta name="robots" content="noindex, nofollow">`, and every response has
  an `X-Robots-Tag: noindex, nofollow` header.
- **A merge to `main`** deploys `https://www.eggflame.com`.
- **A rollback:** revert the change on `main`, or, faster, roll back to an
  earlier deployment under the Pages project's Deployments in Cloudflare.

Only a build of `main` may be indexed: `INDEXABLE` in `src/config/site.mjs`
tells by `CF_PAGES_BRANCH`, which Cloudflare sets when it builds. A local
build counts as production.

### Setting up Cloudflare Pages (once)

The old Pages project, `eggflame-website`, took uploads from GitHub Actions.
Cloudflare can't connect an upload project to Git, so the site moves to a new
project:

1. **Workers & Pages › Create › Pages › Connect to Git**, pick
   `Eggflame/website`, production branch `main`, framework preset Astro
   (build command `npm run build`, output directory `dist`). Pages reads the
   Node version from `.nvmrc`. The project name can't be `eggflame-website`
   while the old project exists.
2. Leave preview deployments on for all branches: the Cloudflare app then
   comments on every pull request with its preview's address.
3. Check the first build at `<project>.pages.dev`.
4. Move the custom domains: remove `www.eggflame.com` (and any other domain
   on it, like `eggflame.com`) from the old project, then add them under the
   new project's **Custom domains**. As the DNS is on Cloudflare, it updates
   the records and certificates itself. Remove `www-dev.eggflame.com` and its
   DNS record: there's no development site any more.
5. Delete the old `eggflame-website` project, and the repository secrets
   `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

Instructions for coding agents are skills in `.agents/skills/` (`AGENTS.md`
points to them; `.claude/skills` is a symlink to that folder). The shared ones
(`guidelines`, `housekeeping`, `ui-consistency`, `architecture`, `site-audit`,
`unattended-work`) come from
[agent-baseline](https://github.com/ArjanCodes/agent-baseline) and are changed
there: `.github/workflows/shared-skills.yml` opens a PR when they change.
Everything about this site (commands, content about creators, deploys,
gotchas) is in `.agents/skills/project/SKILL.md`.

## Structure

- `src/pages/`: Home, Creators, About, FAQ, Contact, and Use Cases, plus
  `404.astro` (Cloudflare Pages serves it, with status 404, for unknown URLs)
  and `robots.txt.ts`, which builds `robots.txt` from the site URL.
- `src/layouts/Layout.astro`: HTML document, metadata, fonts, and theme setup.
- `src/layouts/SiteLayout.astro`: Shared header, main-content landmark, and footer.
  Pages pass `title`, `description`, and optionally `noindex`; the canonical URL
  is derived from the page path.
- `src/components/`: Page sections and shared UI.
- `src/components/ui/`: Locally owned shadcn/ui components.
- `src/data/navigation.ts`: Links shared by the header, mobile menu, and footer.
- `src/data/faq.ts`: FAQ categories, question order, and stable answer IDs.
- `src/data/faq/<question-id>.md`: FAQ answers, including links, lists, and tables.
- `src/data/creators.ts`: Creators and their reach, shared by the home page hero
  and the Creators page.
- `src/data/brands.ts`: Client logos shown on the home and contact pages.
- `src/data/use-cases.json`: Structured page content.
- `src/config/site.mjs`: Site metadata, contact email, and the Web3Forms access key.
- `src/styles/global.css`: Tailwind setup, theme tokens, and interaction styles.
- `src/utils/validation.ts`: Shared contact-field validators.
- `src/utils/structured-data.ts`: schema.org JSON-LD (Organization on the home
  page, FAQPage on the FAQ), built from the site config and FAQ data.
- `src/icons/`: Custom SVG icons for astro-icon (`<Icon name="file-name" />`);
  built-in icons come from the Tabler set (`tabler:*`).
- `src/assets/`: Creator photos and raster logos, served through Astro's
  `<Image />` as WebP in the sizes each page needs.
- `public/_headers`: Security headers served by Cloudflare Pages. The Content
  Security Policy is built per page by Astro (`security.csp` in
  `astro.config.mjs`).

## Contact form

The form posts directly to Web3Forms; there is no local contact API. Configure
`SITE.web3formsAccessKey` in `src/config/site.mjs`. A missing key prevents client
submissions and displays an error message.

Blur and submit events share the same validation rules: a name of 2–100
characters, a valid email address, and a message of 10–5000 characters. Validation
ignores surrounding whitespace. Required-field errors are announced and an
invalid submission focuses its first invalid field. Regression tests mock network
requests and never send real messages.

## UI components and motion

`components.json` configures shadcn's registry and the `@/*` import alias. Add a
component with `npx shadcn@latest add <component>`. Component licenses are in
`THIRD_PARTY_NOTICES.md`.

- Campaign links use Button variants; cards use Card and Badge with static styling.
- Mobile navigation uses Sheet for focus management and dismissal.
- Contact controls use Input, Textarea, Label, and Button.
- FAQ accordions enhance native details with reversible transitions and retain
  keyboard activation, direct links, and copy-link controls.
- ScrollReveal (an Astro component with a small script, no React) fades content
  in when it scrolls into view. It leaves content that's already on screen when
  the page loads alone (a page's intro uses the CSS `hero-enter` class instead),
  keeps content visible without JavaScript, and respects reduced motion.

Theme tokens follow the existing `data-theme` preference. Interaction motion and
scroll reveals respect reduced-motion settings. Only interactive React islands
hydrate in the browser; other React components render on the server.
