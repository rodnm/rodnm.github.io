# Implementation Plan: `portfolio_v3` (ODD + HDD + Web Interface Guidelines)

## Goal & Context

Build Rodrigo Andrés Norabuena Mascaraqui's new bilingual (`ES` default `/` + `EN` `/en/`), Light/Dark, Desktop + Mobile personal portfolio in `c:\Users\DOKU\DEVELOPER\portfolio_v3` using **Astro + TypeScript + Tailwind CSS v4 + pnpm**, targeting static GitHub Pages deployment (`https://rodnm.github.io`).

- **Aesthetic direction (Original Identity — "Editorial Cuantitativo: Papel & Tinta")**: Inspired by the cleanliness, negative space, floating dock, 2×2 project showcase, dark Bento skills grid, circular CTA band, and monumental footer of `template/ashhhh - Portfoloio/Portfoloio (Community).svg`, WITHOUT copying it 1:1.
  - Light canvas `#F7F5F0`, elevated surface `#EFECE4`, ink `#111315`, muted ink `#52565E`, hairline `#DDD8CE`.
  - Dark canvas `#0B0D0F`, elevated/bento surface `#14171B`, inner pill `#1C2026`, ink `#F2EFE9`, muted ink `#A1A6B0`, hairline `#252A33`.
  - Single signature accent: Editorial Terracotta (`#C84B31` light / `#E06348` dark — subject to **HDD H2** mathematical + axe-core WCAG AA ≥4.5:1 gate; pivot light/dark accent & accent-ink tokens if needed so both text-on-canvas and button text pass ≥4.5:1).
  - Self-hosted fonts via Astro `fontProviders.local()` + `@fontsource`: **Bricolage Grotesque** (display/UI), **Instrument Serif** (italic editorial emphasis), **JetBrains Mono** (metrics, years, tags with `font-variant-numeric: tabular-nums`).
- **Source Data**: Reuse and curate bilingual data & assets from `C:\Users\DOKU\Documents\GitHub\portafolio_v2` (eliminating v2's 10-chapter single-page overload, premature `<1280px` hamburger, 38-card duplicated credential wall, duplicate Q-LAB/AeroQ entries, empty `Papers` chapter, HUD/StataConsole clutter, and bash `node.sh` wrapper).
- **Photography**:
  - Hero: cropped editorial portrait from `photos/IMG-20240926-WA0041.jpg` (centered on Rodrigo framed inside the dark Punta Olímpica tunnel arch, removing the busy sign/graffiti at top), rendered in warm monochrome with subtle color reveal on hover.
  - About page: full `photos/IMG-20240926-WA0045.jpg` with caption `"4,736 m · Punta Olímpica, Áncash"`.
  - CV & Dock avatar: `portafolio_v2/src/assets/profile.png`.
- **Strict Privacy Policy (Non-negotiable)**: NEVER publish phone number, DNI, student ID, CV references, or third-party private data. Run `scripts/scan-privacy.mjs` on `dist/` as a mandatory gate.
- **Git Rules (Non-negotiable)**:
  - Initialize Git on `main`, cut feature branch `feat/portfolio-v3` (never push straight to `main`).
  - Conventional Commits (`chore(...)`, `feat(...)`, `test(...)`, `docs(...)`) in reviewable ~400-line work units with tests & docs in the same commit.
  - **ZERO AI attribution** anywhere in commits, tags, or messages.

---

## Ordered Execution Steps

### Step 0 (`T0`): Save Plan Copy, Initialize Git & ODD Tracking
1. Save a complete copy of this implementation plan to `docs/PLAN.md`.
2. Create `.gitignore` excluding `node_modules/`, `dist/`, `.astro/`, `template/`, `photos/`, `playwright-report/`, `test-results/`, `.vitest-cache/`, `*.log`, `.DS_Store`.
3. Create `odd/tasks/portfolio-v3.md` following ODD (`Header`, `## Specs`, `## Tasks`, `## Log`) and save Engram mirror `odd/portfolio-v3/tasks`.
4. Initialize Git (`git init -b main`), commit `T0`, and checkout `feat/portfolio-v3`.

### Step 1 (`T1`): Project Scaffold, Design Tokens & HDD Proof Slices (`H1`, `H2`, `H3`)
1. Initialize `package.json`, `pnpm-workspace.yaml`, `tsconfig.json`, `astro.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `.prettierrc.json`.
2. Create `src/styles/global.css` (Tailwind v4 CSS-first `@import "tailwindcss";` + `@theme` tokens + `color-scheme: light dark` + `<meta name="color-scheme">` mapping + `@view-transition { navigation: auto; }` + progressive `@supports ((animation-timeline: view()) and (animation-range: entry))` reveals + `scroll-margin-top` + `:focus-visible` + `touch-action: manipulation` + `@media (pointer: fine) { html { overscroll-behavior: none; } }`).
3. Create `scripts/prepare-photos.mjs` (using `sharp`) to crop `WA0041` -> `src/assets/hero-portrait.webp`, optimize `WA0045` -> `src/assets/about-punta-olimpica.webp`, and copy `profile.png`.
4. Execute HDD Proof Slices:
   - **H2**: `tests/unit/contrast.test.ts` computing WCAG 2.1 contrast ratios for all light/dark token pairs (`>= 4.5:1`). Pivot exact hex values if needed before styling components.
   - **H1 & H3**: Minimal `BaseLayout.astro` + Top Bar + Adaptive Dock + minimal Hero prototype, verified via Playwright (`tests/e2e/hdd-proofs.spec.ts`) for zero FOUC, zero horizontal overflow (`360px`, `390px`, `1440px`), `>= 44×44px` mobile targets, `CLS === 0`, hero asset `<= 150 KB`, zero `axe-core` contrast violations, and visual framing inspection.

### Step 2 (`T2`): Curated Data Migration, Bilingual i18n & Privacy Gate
1. Migrate & curate `src/data/` (`site.ts`, `profile.yaml`, `experience.yaml`, `education.yaml`, `skills.yaml`, `honors.yaml`, `archive.yaml`) and `src/content/projects/{es,en}/*.md` + 6 project cover images + CV PDFs (`public/cv/`).
2. Create `src/content.config.ts`, `src/i18n/{locales.ts,routes.ts,ui.ts}`, `scripts/privacy.mjs`, `scripts/scan-privacy.mjs`.
3. Add `tests/unit/i18n-and-data.test.ts` and verify with `pnpm test`.

### Step 3 (`T3`): Editorial Shell — `BaseLayout`, Top Bar, Adaptive Dock/Tab Bar, Contact CTA Band & Monumental Footer
1. Build `BaseLayout.astro` (FOUC-free `<meta name="color-scheme">` + `theme-color` sync, `hreflang`, skip link, `pb-28 md:pb-32` clearance).
2. Build `TopBar.astro` (`@rodnm`, `ES/EN` route-preserving switcher, two-state accessible Light/Dark toggle per `modern-web-guidance/dark-mode-toggle`).
3. Build `NavDock.astro` (Desktop floating dock with 4 routes + GitHub/LinkedIn/Email; Mobile fixed bottom tab bar with `env(safe-area-inset-bottom)` and `>= 48px` targets).
4. Build `ContactBand.astro` (signature circular Terracotta CTA with pointer-fine subtle magnetic offset) and `Footer.astro` (monumental inverted wordmark + back-to-top button).

### Step 4 (`T4`): Home Page (`/` & `/en/`)
1. Build `Hero.astro` (hybrid editorial portrait `hero-portrait.webp` with warm monochrome -> color hover, display headline, 3-stat proof strip, pausable discipline marquee respecting `prefers-reduced-motion`).
2. Build `HomeIntro.astro` (asymmetric 2-column statement + `"Más sobre mí"` link).
3. Build `SelectedWork.astro` (2×2 image-first cards for top 4 projects + `"Explorar todos los proyectos (17)"` pill CTA).
4. Wire `src/pages/index.astro` and `src/pages/en/index.astro`.

### Step 5 (`T5`): Projects Index & Case Study Detail (`/proyectos/`, `/proyectos/[slug]/` & EN)
1. Build `ProjectsIndex.astro` (6 featured case studies + URL-synced `?cat=` category filter + compact 11-project archive + `aria-live="polite"` count + empty state).
2. Build `ProjectDetail.astro` (back link, question callout, hero result + 3 `tabular-nums` metrics, cover, external links with `target="_blank" rel="noopener noreferrer"`, stack pills, prose, next project).
3. Wire `src/pages/proyectos/index.astro`, `src/pages/en/projects/index.astro`, `src/pages/proyectos/[slug].astro`, `src/pages/en/projects/[slug].astro`, `src/pages/404.astro` + `tests/unit/projects-filter.test.ts`.

### Step 6 (`T6`): About & Stack Bento (`/sobre-mi/`, `/en/about/`) & CV (`/cv/`, `/en/cv/`)
1. Build `AboutPage.astro` (bio + `about-punta-olimpica.webp`, Experience & Education timeline without duplicates, 7-card Bento Grid of Skills adapted to Light/Dark, Top 6 curated honors/credentials).
2. Build `CvPage.astro` (print-ready ES/EN web CV with `profile.png`, PDF download buttons, `@media print` styles).
3. Wire `/sobre-mi/`, `/en/about/`, `/cv/`, `/en/cv/`, and `src/pages/robots.txt.ts`.

### Step 7 (`T7`): Full E2E Verification, Visual Audit, Web Interface Guidelines Review & ODD Closure
1. Build `tests/e2e/portfolio.spec.ts` covering all 10 routes, Desktop (`1440×900`) & Mobile (`390×844`, `360×800`), Light/Dark toggle & reload persistence, ES↔EN route preservation, `?cat=` URL filtering, `prefers-reduced-motion`, zero console errors, `@axe-core/playwright`, and verification screenshots.
2. Run `pnpm format:check`, `pnpm check`, `pnpm test`, `pnpm build`, `pnpm scan:privacy`, `pnpm test:e2e`.
3. Inspect verification screenshots visually and perform full Vercel Web Interface Guidelines audit (`file:line`), fixing any issue and re-verifying.
4. Commit `T7`, finalize `odd/tasks/portfolio-v3.md`, update Engram mirror, and deliver final summary with Risk Line.
