# Rodrigo Norabuena — Portfolio

Personal bilingual (`ES` / `EN`), Light/Dark, Desktop & Mobile portfolio built with **Astro**, **TypeScript**, **Tailwind CSS v4**, and **pnpm**.

Live site: [https://rodnm.github.io/](https://rodnm.github.io/)

Previous versions:

- v2: [https://rodnm.github.io/portafolio_v2/](https://rodnm.github.io/portafolio_v2/)
- v1: [https://rodnm.github.io/portafolio_v1/](https://rodnm.github.io/portafolio_v1/)

## Routes

| Section             | ES                   | EN                     |
| ------------------- | -------------------- | ---------------------- |
| Home                | `/`                  | `/en/`                 |
| Projects & Archive  | `/proyectos/`        | `/en/projects/`        |
| Case Study Detail   | `/proyectos/[slug]/` | `/en/projects/[slug]/` |
| About & Stack Bento | `/sobre-mi/`         | `/en/about/`           |
| CV (Web + PDF)      | `/cv/`               | `/en/cv/`              |

## Scripts

- `pnpm dev` — start local dev server
- `pnpm build` — build static output to `dist/`
- `pnpm preview` — preview production build locally
- `pnpm check` — run `astro check` and TypeScript diagnostics
- `pnpm test` — run Vitest unit tests (WCAG AA contrast, i18n parity, category filters, privacy rules)
- `pnpm test:e2e` — run Playwright + axe-core verification across Desktop and Mobile
- `pnpm format:check` — verify Prettier formatting
- `pnpm scan:privacy` — verify `dist/` contains no personal phone numbers, IDs, or private documents
