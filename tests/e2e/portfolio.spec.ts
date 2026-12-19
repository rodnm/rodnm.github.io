import { mkdirSync } from "node:fs";
import { join } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const verifyDir = process.env.VERIFY_SCREENSHOT_DIR;

const allRoutes = [
  "/",
  "/proyectos/",
  "/proyectos/huella-minera/",
  "/sobre-mi/",
  "/cv/",
  "/en/",
  "/en/projects/",
  "/en/projects/huella-minera/",
  "/en/about/",
  "/en/cv/",
];

test.describe("Full Portfolio E2E, Accessibility & Visual Verification", () => {
  test("all 10 ES/EN routes render without console errors, overflow, or broken images", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    const viewports =
      testInfo.project.name === "mobile"
        ? [
            { width: 360, height: 800 },
            { width: 390, height: 844 },
          ]
        : [{ width: 1440, height: 900 }];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      for (const route of allRoutes) {
        const res = await page.goto(route);
        expect(res?.status(), `${route} HTTP status`).toBe(200);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
        );
        expect(overflow, `Horizontal overflow on ${route} @ ${vp.width}px`).toBe(false);

        const imagesState = await page.evaluate(() => {
          const imgs = [...document.querySelectorAll("img")];
          return imgs.map((img) => ({
            alt: img.alt,
            complete: img.complete,
            naturalWidth: img.naturalWidth,
            hasDims: img.hasAttribute("width") && img.hasAttribute("height"),
          }));
        });
        for (const img of imagesState) {
          expect(img.hasDims, `Image missing width/height on ${route}`).toBe(true);
          if (img.complete) {
            expect(img.naturalWidth, `Broken image on ${route}: ${img.alt}`).toBeGreaterThan(0);
          }
        }
      }
    }

    expect(errors).toEqual([]);
  });

  test("ES <-> EN switcher preserves equivalent page route", async ({ page }) => {
    await page.goto("/sobre-mi/");
    await page.getByRole("link", { name: /EN\s+—/i }).click();
    await expect(page).toHaveURL(/\/en\/about\/$/);

    await page.goto("/en/projects/huella-minera/");
    await page.getByRole("link", { name: /ES\s+—/i }).click();
    await expect(page).toHaveURL(/\/proyectos\/huella-minera\/$/);
  });

  test("/proyectos/ ?cat= filter updates URL, keeps active contrast on hover, and reloads cleanly", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/proyectos/");
    await expect(page.locator("[data-filter-count]")).toContainText("17 proyectos");

    const geoBtn = page.locator('[data-filter-btn][data-cat="geoespacial"]');
    await geoBtn.click();
    await geoBtn.hover();
    await expect(page).toHaveURL(/\?cat=geoespacial/);
    await expect(page.locator("[data-filter-count]")).toContainText("3 proyectos");
    await expect(geoBtn).toHaveCSS("background-color", "rgb(232, 111, 84)");

    const contrastScan = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
    expect(contrastScan.violations).toEqual([]);

    await page.reload();
    await expect(page.locator("[data-filter-count]")).toContainText("3 proyectos");
  });

  test("Home shows full name without dashboard KPIs, Footer says Rodrigo Norabuena, and About status pills match", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("main")).toContainText("Rodrigo Norabuena");
    await expect(page.locator("main")).not.toContainText("3 d → 5 min");
    await expect(page.locator("footer")).toContainText("Rodrigo Norabuena");

    await page.goto("/sobre-mi/");
    const pills = page.locator("[data-status-pill]");
    await expect(pills).toHaveCount(2);
    const box0 = await pills.nth(0).boundingBox();
    const box1 = await pills.nth(1).boundingBox();
    expect(box0?.height).toBeLessThanOrEqual(30);
    expect(Math.abs((box0?.height ?? 0) - (box1?.height ?? 0))).toBeLessThanOrEqual(1);
  });

  test("prefers-reduced-motion disables hero marquee animation", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const animName = await page
      .locator("[data-marquee-track]")
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(animName).toBe("none");
  });

  test("axe-core zero serious/critical violations in Light & Dark modes across key views", async ({
    page,
  }) => {
    const keyRoutes = ["/", "/proyectos/", "/proyectos/huella-minera/", "/sobre-mi/", "/cv/"];

    for (const scheme of ["light", "dark"] as const) {
      await page.emulateMedia({ colorScheme: scheme });
      for (const route of keyRoutes) {
        await page.goto(route);
        const results = await new AxeBuilder({ page }).analyze();
        const serious = results.violations.filter(
          (v) => v.impact === "serious" || v.impact === "critical",
        );
        expect(serious, `Axe ${scheme} violations on ${route}`).toEqual([]);
      }
    }
  });

  test("captures verification screenshots for visual inspection", async ({ page }, testInfo) => {
    const outPath = (name: string) => {
      if (verifyDir) {
        mkdirSync(verifyDir, { recursive: true });
        return join(verifyDir, name);
      }
      return testInfo.outputPath(name);
    };

    if (testInfo.project.name === "desktop") {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.emulateMedia({ colorScheme: "light" });
      await page.goto("/");
      await page.screenshot({ path: outPath("desktop-home-light.png"), fullPage: false });

      await page.emulateMedia({ colorScheme: "dark" });
      await page.goto("/");
      await page.screenshot({ path: outPath("desktop-home-dark.png"), fullPage: false });

      await page.goto("/proyectos/");
      await page.screenshot({ path: outPath("desktop-projects-dark.png"), fullPage: true });

      await page.goto("/sobre-mi/");
      await page.screenshot({ path: outPath("desktop-about-dark.png"), fullPage: true });
    } else {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.emulateMedia({ colorScheme: "light" });
      await page.goto("/");
      await page.screenshot({ path: outPath("mobile-home-light.png"), fullPage: false });

      await page.emulateMedia({ colorScheme: "dark" });
      await page.goto("/proyectos/");
      await page.screenshot({ path: outPath("mobile-projects-dark.png"), fullPage: false });
    }
  });
});
