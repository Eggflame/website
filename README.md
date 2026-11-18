# Eggflame website

A static Astro website for Eggflame's creator-marketing services. It uses
Tailwind CSS and shadcn/ui, with React islands for interactive components.

## Development

```sh
npm ci
npm run dev
```

The development site runs at `http://localhost:4321`.

```sh
npm test                 # Validation and contact-form regression checks
npm run type-check       # Astro and TypeScript diagnostics
npm run build            # Static production output in dist/
npm run preview          # Preview the production build
```

`npm run check` also invokes lint and formatting checks. ESLint currently needs
an `eslint.config.*` file before that combined command can complete.

## Structure

- `src/pages/`: Home, About, Media Kit, FAQ, Contact, and Use Cases.
- `src/layouts/Layout.astro`: HTML document, metadata, fonts, and theme setup.
- `src/layouts/SiteLayout.astro`: Shared header, main-content landmark, and footer.
  Pages pass their SEO props through this layout and provide content in its slot.
- `src/components/`: Page sections and shared UI.
- `src/components/ui/`: Locally owned shadcn/ui components.
- `src/data/faq.ts`: FAQ categories, question order, and stable answer IDs.
- `src/data/faq/*.md`: FAQ answers, including links, lists, and tables.
- `src/data/media-kit.json` and `src/data/use-cases.json`: Structured page content.
- `src/config/site.mjs`: Site metadata and the Web3Forms access key.
- `src/styles/global.css`: Tailwind setup, theme tokens, and interaction styles.
- `src/utils/validation.ts`: Shared contact-field validators.

The Use Cases page is intentionally excluded from the sitemap.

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
- ScrollReveal keeps content visible without JavaScript and respects reduced motion.

Theme tokens follow the existing `data-theme` preference. Interaction motion and
scroll reveals respect reduced-motion settings. Only interactive React islands
hydrate in the browser; other React components render on the server.
