<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/logo-dark.svg">
    <img src="public/brand/logo.svg" alt="Charter" width="220">
  </picture>
</h1>

<p align="center">
  <strong>Build a resume in English or Polish, pick a template and download it as a PDF. Free, no sign up.</strong>
</p>

<p align="center">
  <a href="https://github.com/kris1027/Charter/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/kris1027/Charter/ci.yml?branch=main&style=flat-square&label=CI&labelColor=000000" alt="CI"></a>
  <img src="https://img.shields.io/badge/React-19-333333?style=flat-square&logo=react&logoColor=white&labelColor=000000" alt="React 19">
  <img src="https://img.shields.io/badge/Vite-8-333333?style=flat-square&logo=vite&logoColor=white&labelColor=000000" alt="Vite 8">
  <img src="https://img.shields.io/badge/TypeScript-strict-333333?style=flat-square&logo=typescript&logoColor=white&labelColor=000000" alt="TypeScript strict">
  <img src="https://img.shields.io/badge/Tailwind-4-333333?style=flat-square&logo=tailwindcss&logoColor=white&labelColor=000000" alt="Tailwind 4">
  <img src="https://img.shields.io/badge/PWA-offline-333333?style=flat-square&logo=pwa&logoColor=white&labelColor=000000" alt="PWA: works offline">
</p>

<p align="center">
  <img src="src/features/templates/previews/developer-en.webp" alt="Developer template: a purple header and monospace type, filled with a sample full stack developer resume" width="250">
  <img src="src/features/templates/previews/default-en.webp" alt="Default template: a grey header and Montserrat type, filled with a sample marketing manager resume" width="250">
  <img src="src/features/templates/previews/veterinary-en.webp" alt="Veterinary template: a mint header and serif headings, filled with a sample veterinarian resume" width="250">
</p>

Charter is a resume builder that runs entirely in your browser. Fill in a form, watch the resume update next to it, choose one of three templates and download a text based PDF that applicant tracking systems can read. Import that PDF later to pick up where you left off. There is no account and no server: your resume stays in your browser's storage and never leaves your device.

> [!NOTE]
> The hosted app is offline: its Vercel deployment is currently disabled. [Local setup](#local-setup) runs the same app on your machine in a couple of minutes.

## What it does

| Build                                                                                              | Preview                                                                  | Export & import                                                                         |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| Personal details, experience, education, skills, languages, interests and an optional GDPR clause. | A live preview beside the form on wide screens, drawn from the real PDF. | Download a text based PDF with selectable text and embedded fonts.                      |
| Reorder list entries by dragging or with the up and down buttons.                                  | A full preview page with every page of the PDF.                          | Import a PDF Charter exported to continue editing it.                                   |
| Fields are checked as you go, with messages in your language.                                      | Full size, or fit the whole resume on one page.                          | The GDPR clause prints at the bottom of every template, with or without a company name. |

- **Templates:** Developer (Fira Code, purple), Default (Montserrat, grey) and Veterinary (Lato and Merriweather, mint), each with a gallery page and a sample resume in both languages.
- **Languages:** the whole app, the templates and the sample data in English and Polish, switched with one click. Language levels follow the European framework, A1 to C2 plus native.
- **Theme:** light, dark or system for the app. Templates always print on white.
- **Saving:** your resume saves itself in the browser as you type; a manual save keeps a backup that survives a reset.
- **Offline:** install it as an app and keep working without a connection.
- **Accessibility:** keyboard navigation, screen reader labels and reduced motion support, checked with axe and Lighthouse in CI.
- **No sign up:** open it and start; nothing to create, nothing to pay.

## Screenshots

Captured on 2026-11-28 from a production build served by `vite preview`, with the sample resumes that ship with the templates. Desktop shots are 1440 px wide and phone shots 390 px.

| Landing                                                                                                   | Template gallery                                                                                                  | Builder                                                                                                                             | Preview                                                                                                    |
| --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| ![Landing page with the headline Build your perfect CV in minutes](docs/screenshots/desktop-landing.webp) | ![Template gallery with the three templates and a Continue editing banner](docs/screenshots/desktop-gallery.webp) | ![Builder with the Personal Information form and the live preview of the Developer template](docs/screenshots/desktop-builder.webp) | ![Preview page with the Developer resume and a Download PDF button](docs/screenshots/desktop-preview.webp) |

| Builder on a phone, dark                                                           | Preview on a phone                                                                | Template page                                                                                                               | Builder in Polish                                                                                                       |
| ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| ![Builder form on a phone in dark mode](docs/screenshots/mobile-builder-dark.webp) | ![Preview of the Default resume on a phone](docs/screenshots/mobile-preview.webp) | ![Veterinary template page with a Use Template button and the sample resume](docs/screenshots/desktop-template-detail.webp) | ![Builder in Polish with the Veterinary template and a two page live preview](docs/screenshots/desktop-builder-pl.webp) |

## Development status

The original app (landing, gallery, builder, templates, PDF export and import, saving, EN/PL, theme, PWA and SEO) has been reworked feature by feature. Features 1 to 15 and 17 to 20 in the [scope](docs/scope/scope.md) have shipped: the stack review and upgrades, the folder structure, performance budgets, the design system, the builder split, the shared template model, the import parser, lazy loading and the UI refresh of every page. Feature 16, the accessibility and Lighthouse pass, is in progress. The decisions behind each one are in [docs/specs/](docs/specs/).

## How it fits together

```mermaid
flowchart LR
  form["Builder form<br/>TanStack Form + Zod"]
  storage["Browser storage<br/>safeStorage"]
  model["Shared template model"]
  worker["Preview worker<br/>@react-pdf/renderer"]
  pdf["PDF file"]
  parser["Import parser<br/>pdfjs-dist"]

  form <--> storage
  form --> model
  model --> worker
  worker -- pages on screen --> form
  worker -- download --> pdf
  pdf -- import --> parser
  parser --> form
```

Everything runs in the browser. The form writes to local storage (falling back to memory when storage is blocked), each template renders from one shared model, and a web worker draws the PDF for both the live preview and the download. An exported PDF carries the resume data, so importing it restores the form. No request ever leaves the page with your data.

## Local setup

You will want Node.js 24 (pinned in [.nvmrc](.nvmrc)) and the pnpm version pinned in the `packageManager` field of [package.json](package.json).

```sh
git clone https://github.com/kris1027/Charter.git
cd Charter
pnpm install --frozen-lockfile
cp .env.example .env
pnpm dev
```

Open [localhost:5173](http://localhost:5173). `/` is the landing page, `/templates` the gallery, `/templates/developer` a template page, and `/builder` and `/preview` take `?templateId=developer`, `default` or `veterinary`.

`.env` holds one setting, `VITE_SITE_URL`, the base URL for canonical links, Open Graph tags and the sitemap. The app refuses to load without it, so keep `http://localhost:5173` for development.

## Everyday commands

| Command                   | Purpose                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| `pnpm dev`                | Start the dev server on port 5173.                                                                |
| `pnpm build`              | Type check (`tsc -b`, the only type check) and build for production into `dist/`.                 |
| `pnpm preview`            | Serve the production build.                                                                       |
| `pnpm test`               | Run the Vitest suite once; `pnpm test:watch` keeps it running.                                    |
| `pnpm test:coverage`      | Run the tests with coverage, failing below 50%.                                                   |
| `pnpm lint`               | Run ESLint, including the import boundaries and the React Compiler rules.                         |
| `pnpm format`             | Format everything with Prettier; `pnpm format:check` only checks.                                 |
| `pnpm templates:previews` | Regenerate the gallery images after a template change; `--check`, `--baseline`, `--diff`.         |
| `pnpm brand:icons`        | Regenerate the logo files, favicons, PWA icons and OG image from `src/lib/brand.ts`.              |
| `pnpm perf:size`          | Check each page's JavaScript against [perf/budgets.json](perf/budgets.json); needs a fresh build. |
| `pnpm perf:lighthouse`    | Build, then run Lighthouse CI locally.                                                            |
| `pnpm a11y`               | Build, then run axe on every page and overlay in both languages, both themes, phone and desktop.  |
| `pnpm pre-commit`         | Format, previews check, lint, test, build and size check. Run it before you push.                 |

[CI](.github/workflows/ci.yml) runs on pull requests and pushes to `main`, in three jobs: formatting, the previews check, lint, tests, build and the size budgets; then Lighthouse and the axe scan on the built app.

## Deployment

Charter is a static site built for [Vercel](https://vercel.com). [vercel.json](vercel.json) rewrites every path to `index.html` for client side routing and sets the Content Security Policy, which must stay in sync with the one in [vite.config.ts](vite.config.ts). The policy has no `'unsafe-eval'`. Set `VITE_SITE_URL` to the production URL in the project's environment variables. The deployment is disabled for now; see the note at the top.

## Repository map

| Path                                               | Contents                                                                     |
| -------------------------------------------------- | ---------------------------------------------------------------------------- |
| [src/routes/](src/routes/)                         | TanStack Router file routes; `routeTree.gen.ts` beside them is generated.    |
| [src/app/](src/app/)                               | App shell: root layout, privacy notice, PWA prompts, offline banner.         |
| [src/features/landing/](src/features/landing/)     | Landing page.                                                                |
| [src/features/gallery/](src/features/gallery/)     | Template gallery and template detail pages.                                  |
| [src/features/builder/](src/features/builder/)     | Builder page, form sections and field components.                            |
| [src/features/preview/](src/features/preview/)     | Preview page and the page strip.                                             |
| [src/features/templates/](src/features/templates/) | Shared template model, the PDF templates and the generated gallery previews. |
| [src/features/pdf/](src/features/pdf/)             | PDF export, the preview worker and the import parser.                        |
| [src/features/resume/](src/features/resume/)       | Resume schema, form types, sample resumes and stored resume access.          |
| [src/components/](src/components/)                 | Shared components, with the shadcn style primitives in `ui/`.                |
| [src/lib/](src/lib/)                               | Storage, SEO, dates, template IDs and other helpers.                         |
| [src/locales/](src/locales/)                       | English and Polish translations.                                             |
| [scripts/](scripts/)                               | Preview image generation, size budgets, Lighthouse and the axe scan.         |
| [perf/](perf/)                                     | JavaScript size budgets.                                                     |
| [docs/](docs/)                                     | Scope, specs, agent notes and screenshots.                                   |
| [.github/](.github/)                               | CI, issue forms and the pull request template.                               |

Imports point one way: pages (`landing`, `gallery`, `builder`, `preview`), then `pdf`, `templates`, `resume`, then shared code. `pnpm lint` enforces it.

## Working on Charter

This is a solo project built with the help of AI agents. Before you change anything, read [AGENTS.md](AGENTS.md) and the `AGENTS.md` in the folder you are touching; [CONTRIBUTING.md](CONTRIBUTING.md) covers code style and the pull request checklist, and [DESIGN.md](DESIGN.md) the design system. Larger changes start as a spec in [docs/specs/](docs/specs/).

Branch from `main` with a `feat/`, `fix/`, `chore/` or `docs/` prefix, write Conventional Commits, and merge through a pull request once CI passes. [Issue forms](https://github.com/kris1027/Charter/issues/new/choose) cover bugs and feature requests.

## License

Copyright (c) 2026 Kris1027. All rights reserved. The source is public so you can read it, but no license is granted to use, copy, modify or distribute it without written permission. See [LICENSE](LICENSE).
