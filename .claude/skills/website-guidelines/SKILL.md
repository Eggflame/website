---
name: website-guidelines
description: Standard working guidelines for the Eggflame website. Use for any development work in this repo — writing or changing pages, components, content or styles, adding or updating dependencies, and opening or merging PRs.
---

# Eggflame website working guidelines

Follow these whenever you work in this repo. The README has the setup, the
commands and where things live.

## Work in a worktree

Several development jobs can run at the same time, so each one gets its own
git worktree; nobody edits the main checkout directly.

- **Before changing any file**, get a worktree on a new branch from the
  latest `origin/main`, and do all the work there. Questions that only read
  the code need none.
  - **In T3 Code** (its `t3_*` tools are there): move the thread into one
    with `t3_worktree_handoff` (`startFromOrigin: true`), so T3's own run
    command starts the site from the same folder. A worktree made with
    `git worktree add` is unknown to T3: its run command then starts the
    main checkout, without the change. `t3_worktree_status` says whether
    the thread has one.
  - **Elsewhere:** `git fetch origin && git worktree add
.claude/worktrees/<name> -b <branch> origin/main` (or `EnterWorktree`).
- A new worktree has no `node_modules`: run `npm install` there before
  building, testing or starting the dev server.
- **When the PR is merged**, clean up: leave the worktree, remove it (`git
worktree remove <path>`, the path `t3_worktree_status` or `git worktree
list` gives), delete the branch locally and on GitHub (`git branch -D
<branch>`, `git push origin --delete <branch>` if the merge didn't),
  `git worktree prune`, and `git pull` on `main` in the main checkout. The
  main checkout's `npm install` may be behind after a pull that added or
  updated packages: run it there too.
- Do this cleanup **before** settling or organizing the thread.

## Code quality: the housekeeping skill

- The rules for simple, well-designed code (shortest solution, KISS, YAGNI,
  DRY, cohesion, coupling, unused code and dependencies) are in the
  `housekeeping` skill. Write code with them in mind from the start.
- **Before finishing any development work** (saying it's done, committing,
  opening a PR), run the housekeeping skill's short pass.

## Prefer existing dependencies

- Before adding a dependency, check `package.json` and what's already in
  the repo:
  - UI pieces: the shadcn/ui components in `src/components/ui/`. Add a new
    one with `npx shadcn@latest add <component>` rather than another UI
    library, and list its license in `THIRD_PARTY_NOTICES.md`.
  - Icons: Tabler through astro-icon (`<Icon name="tabler:…" />`) in Astro
    files, `lucide-react` in React islands, custom SVGs in `src/icons/`.
  - Class names: `cn()` (clsx + tailwind-merge) and
    `class-variance-authority` for variants.
- Use an existing dependency (or the platform: CSS, plain Astro) when it
  can do the job reasonably. Only add a new one when nothing in place fits,
  and say why in your summary.
- Prefer Astro components; make it a React island only when it needs
  JavaScript in the browser.

## Updating dependencies

- `npm outdated` lists what can move. Updates within the current major go
  together in one PR with `npm install <pkg>@^<version>` so `package.json`
  moves too (`npm update` only changes the lockfile).
- Before a major update, check the peer dependencies of what builds on it
  (`npm view <pkg>@latest peerDependencies`). An `ERESOLVE` error from
  `npm install` names the package that's holding it back.
- Run `npm run check`, `npm test` and `npm run build` after updating.
- Dependabot opens weekly PRs (`.github/dependabot.yml`). When a PR of ours
  covers one, close it with a comment naming the PR that replaces it. Leave
  blocked major updates open: they're still to do.

## Content about real people

- The site names real creators and shows their reach. Only show a creator
  who has agreed to appear; a creator who declines is removed everywhere
  (pages, hero, use cases, alt text). Creators and their reach live in
  `src/data/creators.ts` (used by the hero and the creators page); use cases
  list theirs in `src/data/use-cases.json`.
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
- The LinkedIn groups (name, link, members) are in `src/data/communities.ts`.
  Their total is shown as "8M+" on the creators page and in the hero. To
  recheck the member counts, open the group links in the preview browser
  after the user signs in to LinkedIn there: group pages need a sign-in.

## Capture lessons as skills

- When you learn something during development that would make the work go
  better next time (a gotcha, a working command, a pattern that fits this
  codebase, a mistake to avoid), record it as a skill in `.claude/skills/`.
- Add it to an existing skill when it fits one (including this file);
  otherwise create a new skill with a focused name and a clear
  `description` saying when to use it.
- Keep entries short and concrete. Update or remove ones that turn out to
  be wrong.

## Gotchas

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
- The Content Security Policy (`security.csp` in `astro.config.mjs`)
  allows only Astro's own scripts and the site's styles and fonts, and
  requests and form posts to Web3Forms. Anything new from another
  domain (a script, font, embed, analytics, form service) has to be added
  there or it's blocked, with only a console error to show it. Inline
  `<script>`s are fine: Astro hashes them. The CSP isn't active in
  `npm run dev`; test with `npm run build` and `npx astro preview`. Other
  security headers are in `public/_headers`.
- Dark mode is `data-theme="dark"` on the root, not the OS setting: use
  Tailwind's `dark:` variant, and `:global([data-theme="dark"]) .x` inside
  an Astro `<style>` block (those styles are scoped). Check every change in
  both themes.
- The brand accent is `#c53b12` in light mode and `orange-300` in dark
  mode: use `text-brand` (the `--brand` token), not the raw colours.
  `text-primary` isn't the same: primary is yellow in dark mode. Tinted
  surfaces are `bg-secondary` (`#ffedd5` / `#38251d`), with
  `text-secondary-foreground` on top. Reuse the theme tokens in
  `src/styles/global.css` rather than new colours.
- Keyboard focus has one style for the whole site: a 2px `--ring` outline
  with a 2px offset, set on `:focus-visible` in `src/styles/global.css`.
  Don't add `focus-visible:ring-*`/`outline-*` classes or `outline-none` to
  links, buttons or fields (also strip them from new shadcn components):
  they override or hide it.
- Prettier sorts Tailwind classes (`prettier-plugin-tailwindcss`, listed
  last in `.prettierrc`), including inside `cn()` and `cva()`. Until a
  release fixes it (#40), it doesn't sort `.astro` files: prettier-plugin-astro
  1.x changed its AST. Keep classes there in the plugin's order by hand when
  convenient; `npm run format` won't flag them.
- Fonts are self-hosted with Astro's Fonts API: `fonts` in
  `astro.config.mjs` downloads them from Google Fonts at build time, and
  `<Font />` in `Layout.astro` adds them with a preload for the weights
  above the fold. Use them through `--font-inter` / `--font-heading`, never
  a font name. A new weight or family goes there (and its license in
  `THIRD_PARTY_NOTICES.md`), not in a `<link>` to Google.
- Animations go inside `@media (prefers-reduced-motion: no-preference)` or
  use `motion-safe:`; content must stay visible without JavaScript.
- Before a `git checkout <file>` or `git restore` to undo a failed
  experiment, check `git diff` for other changes in that file: it throws
  them away too. A failed `npm install` (ERESOLVE) changes nothing, so
  there's nothing to undo.
- `npm run build` in a worktree inside another checkout (such as
  `.claude/worktrees/<name>`) fails with "Tsconfig not found
  astro/tsconfigs/strict" when that outer checkout has no `node_modules`:
  run `npm install` in the outer checkout too.

## Tracking work in GitHub issues

Bugs, features and chores are tracked as issues on `Eggflame/website`.

- **Before starting larger work**, look for its issue (`gh issue list
--search "<words>" --state all`). Open one if there is none, unless the
  change is small (copy, a one-line fix, a routine update). Link the issue
  to the thread (`link_issue`) when that tool is available.
- **One label per issue for its kind:** `bug`, `enhancement` or
  `documentation`; dependency work uses `dependencies`.
- **Keep issues short:** what and why in a few lines, then "Done when"
  with what has to be true. For a bug: the steps, what happens, what
  should happen.
- **Found something you won't fix now?** Open an issue for it instead of
  leaving it only in a PR description, and mention its number in the PR.
- **PRs close their issue:** put `Closes #N` in the PR description (one
  line per issue) so merging closes it.
- The repository is private, but the site isn't: nothing private about
  creators or clients goes on a page without their agreement.

## PRs and merging

- Work on a branch in a worktree, never directly on `main` (see "Work in
  a worktree"). One change per PR: a content
  update and a dependency update are two PRs.
- In the PR description, say what changed and why, how you checked it, and
  anything someone still has to confirm.
- CI (`npm run check`, `npm test`, `npm run build`, then the site-audit
  SEO check and an internal broken-link check on the build) and a preview
  deploy run on every PR. Look at the preview for visible changes. Branch
  protection isn't available on this plan, so auto-merge doesn't work:
  merge by hand once both pass. Squash-merge.
- Cloudflare Pages builds every branch itself: a PR gets a preview (never
  indexed), and a merge to `main` goes straight to production
  (`www.eggflame.com`). So check a change on its preview before merging
  (run the site-audit skill there for larger changes). Never deploy by hand
  with `wrangler`; to roll back, revert on `main` or roll back to an earlier
  deployment in the Pages project.
- Never merge a PR the user hasn't approved; CI passing is not approval.
  The one exception: work done unattended (scheduled or background runs)
  in the categories the `unattended-work` skill approves in advance, or on
  an issue the user labelled `automerge`.
- Copy a preview's address from the Cloudflare app's comment on the PR
  (`gh pr view <n> --comments`; it comes once the "Cloudflare Pages" check
  passes). Never build it from the branch name: Cloudflare turns `/` into
  `-` and cuts the branch part to 28 characters
  (`t3/update-creators-page-number` became
  `t3-update-creators-page-numb.website-qy0.pages.dev`), and a wrong
  address answers 404 for every page.
- After merging, remove the worktree and branch and pull `main` in the
  main checkout (see "Work in a worktree").
