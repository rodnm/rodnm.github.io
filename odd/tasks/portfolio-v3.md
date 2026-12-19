# ODD Feature Tracker — portfolio-v3

- **Objective**: Build Rodrigo Norabuena's clean, original, bilingual (`ES`/`EN`), Light/Dark, Desktop/Mobile portfolio (`portfolio_v3`) using Astro + TypeScript + Tailwind CSS v4 + pnpm, grounded in `template/ashhhh - Portfoloio`, `photos/`, and curated data from `portafolio_v2`.
- **Target Branch**: `feat/portfolio-v3` (branched from `main`)
- **Delivery Strategy**: Work-unit commits (~400 lines) with tests & docs in the same commit; zero AI attribution.
- **Test Runners**: `pnpm check`, `pnpm test`, `pnpm build`, `pnpm scan:privacy`, `pnpm test:e2e`, `pnpm format:check`

## Specs

- **S1**: "quiero diseñar un portafolio web basado en el template que se encuentra en la carpeta de portafolio_v3. quiero usar tailwind css, typescript, ppnm"
- **S2**: "mi intento anterior fue "C:\Users\DOKU\Documents\GitHub\portafolio_v2". aprende de sus errores. creo que era un sitio web muy recargado de contenido y que no era sencillo de navegar. muy visualmente llamativo pero dificil de navegar. por eso me gusta este template porque se ve limpio el diseño."
- **S3**: "quiero poder personalizarlo a para que se adapte a mi. inspecciona mi proyecto anterior para que tengas los datos que usaremos ya que seria la misma informacion pero mejorando su presentacion con nuestro nuevo diseño."
- **S4**: "quiero que elaboremos un plan de implementacion epleando /odd y /hdd . debemos ser creativos, moderno y originales. tambien podemos considerar las /web-design-guidelines . debemos tener una identidad propia y no copiar 1:1 el diseño del template."
- **S5**: "debe existir desktop mode, mobile mode, light/dark mode, ES/EN para el idioma"
- **S6**: Photos choice from `/grill-me`: "quiero usar las imagenes que tengo en esta carpeta: "C:\Users\DOKU\DEVELOPER\portfolio_v3\photos". la imagen "C:\Users\DOKU\DEVELOPER\portfolio_v3\photos\IMG-20240926-WA0041.jpg" creo que funciona mejor" -> Hybrid Editorial: `WA0041` cropped inside tunnel arch for Hero (monochrome warm -> subtle color on hover), `WA0045` on About (`4,736 m · Punta Olímpica, Áncash`), v2 `profile.png` for CV & dock avatar.
- **S7**: Architecture (`/grill-me` A1): 4 clean views + project detail (`Home`, `Proyectos`, `Sobre mí y Stack`, `CV`) in `ES` (default `/`) and `EN` (`/en/`), strict curation (no empty `Papers` section, no 38-card wall, no Q-LAB/AeroQ duplication).
- **S8**: Aesthetic identity (`/grill-me` A1): "Editorial Cuantitativo (Papel Cálido & Tinta)" — Light `#F7F5F0` / Dark `#0B0D0F` + Terracotta accent (WCAG AA validated via HDD H2) + Bricolage Grotesque, Instrument Serif, JetBrains Mono (`tabular-nums`).
- **S9**: Navigation (`/grill-me` A1): Minimal Top Bar (`@rodnm`, `ES/EN`, `Light/Dark`) + Adaptive Bottom Nav (Desktop floating pill dock with labels + quick links; Mobile fixed bottom tab bar with `safe-area` and ≥44px targets; zero hamburger).
- **S10**: Strict privacy (`portafolio_v2` rule): never publish phone number, DNI, student ID, CV references, or third-party private data; enforce `scripts/scan-privacy.mjs` on `dist/`.

## Tasks

| Task | Linked S# | Route | Status | Commit / Proof |
|---|---|---|---|---|
| T0 | S1, S4 | inline | done | `2d7856f` · Git init, `docs/PLAN.md`, `odd/tasks/portfolio-v3.md` |
| T1 | S1, S4, S5, S6, S8, S9 | inline | done | Astro + Tailwind v4 + H2 pivot (`#B03A20`/`#E86F54`) + H1/H3 Playwright 4/4 + Vitest 8/8 |
| T2 | S2, S3, S5, S7, S10 | inline | done | Migrated ES/EN data, 6 projects + 11 archive, top 6 honors, i18n, Vitest 13/13, privacy clean |
| T3 | S4, S5, S8, S9 | inline | done | `BaseLayout`, `TopBar`, adaptive `NavDock`, magnetic `ContactBand`, `Footer` |
| T4 | S2, S4, S5, S6, S8 | inline | done | Hybrid `Hero`, `HomeIntro`, 2×2 `SelectedWork` in ES & EN (`/`, `/en/`) |
| T5 | S2, S3, S5, S7 | inline | done | URL-filtered `/proyectos/` & `/en/projects/` + 6×2 case study routes + `404` + unit tests |
| T6 | S2, S3, S5, S6, S7, S8 | inline | done | `AboutPage` (Bento Stack + Top 6 Honors + `about-punta-olimpica`), `CvPage` ES/EN + `robots.txt` |
| T7 | S1, S4, S5, S10 | inline | done | Full suite: `format:check`, `check` (0/0/0), Vitest `16/16`, `build` (21 pages), `scan:privacy`, Playwright+axe `16/16` |
| T8 | S2, S3, S4, S5, S7, S8 | inline | done | Live review polish: Hero name/narrative coherence, `Rodrigo Norabuena` footer, remove contextless metrics, `coverFit: contain` charts, 11 archive visuals, filter hover contrast fix, underline link hover, identical `En curso` pills; Vitest `16/16`, Playwright+axe `18/18` |
| T9 | S1, S5, S10 | inline | done | CI/Pages workflows, root `sw.js` kill switch, README, portable paths (no hardcoded local paths) |

## Log

- **L1 (2026-12-17)**: User requested clean portfolio in `portfolio_v3` using Tailwind CSS, TypeScript, pnpm, learning from `portafolio_v2` overload & navigation issues, reusing v2 personal data, using ODD + HDD + Web Interface Guidelines, Desktop/Mobile, Light/Dark, ES/EN, and `photos/IMG-20240926-WA0041.jpg` / `WA0045.jpg`.
- **L2 (2026-12-17)**: `/grill-me` locked: Astro + GitHub Pages (`rodnm.github.io`), 4 curated views, Editorial Cuantitativo (Papel & Tinta + Terracotta), Hybrid photo treatment, Top Bar + Adaptive Dock/Tab Bar, full E2E + axe-core + privacy + Web Interface Guidelines audit. Plan saved to `docs/PLAN.md`.
- **L3 (2026-12-17)**: HDD H2 falsified initial light accent `#C84B31` (4.28:1 on `#F7F5F0` < 4.5:1); pivoted to `#B03A20` (light, >=5.16:1) and `#E86F54` (dark, >5.0:1). H1 & H3 validated via Playwright (4/4 desktop + mobile, zero FOUC, zero overflow, >=44px touch targets, CLS=0, axe color-contrast clean) and cropped `hero-portrait.webp` (19–52 kB). Pinned TypeScript 5.9.3 for `astro check` compatibility.
- **L4 (2026-12-17)**: `T4`–`T7` complete. Resolved 360px grid overflow (`min-w-0` on project grid cards + `overflow-hidden` on marquee wrapper) and WCAG 2.5.3 `label-content-name-mismatch` on `TopBar` toggles. Verified all 10 ES/EN routes, Desktop (`1440×900`) & Mobile (`360×800`, `390×844`), Light & Dark, URL `?cat=` filtering, `prefers-reduced-motion`, `@axe-core/playwright`, and `scan-privacy`. Risk: none.
- **L5 (2026-12-18)**: Applied live review feedback (`T8`): added `Rodrigo Norabuena` to Hero & monumental Footer, removed Hero KPI dashboard block & contextless metrics on project/archive cards, tightened Home intro narrative coherence, set `coverFit: contain` on analytical charts (`riesgo-crediticio`, `mcp-sbs`), added 8 real GitHub screenshots + 3 bespoke SVGs to Archive, fixed active filter hover contrast via declarative `aria-pressed` styles, added `hover:underline` on links, and locked single-line `En curso` pills (`shrink-0 whitespace-nowrap`). Re-verified `format:check`, `check` (0/0/0), Vitest `16/16`, `build` (21 pages), `scan:privacy`, Playwright+axe `18/18`. Risk: none.
- **L6 (2026-12-18)**: Updated ES/EN Hero positioning (`Economista · Ciencia de Datos & Analytics`, end-to-end data solutions), `homeIntro.statement` to user's exact phrasing, and footer tagline.
- **L7 (2026-12-19)**: Cutover requested — previous `rodnm/rodnm.github.io` renamed to `rodnm/portafolio_v2` (PR #6 moving `BASE_PATH` to `/portafolio_v2/`), and `portfolio_v3` prepared for `rodnm/rodnm.github.io` root (`sw.js` kill switch, CI + deploy workflows, README, portable script/test paths).
