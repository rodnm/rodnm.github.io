import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("HDD H1 & H3 — Layout shell, theme FOUC, overflow, touch targets, CLS & contrast", () => {
  test("H1: toggles light/dark without FOUC on reload and reverts to system default", async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");

    const meta = page.locator('meta[name="color-scheme"]');
    await expect(meta).toHaveAttribute("content", "light dark");

    await page.getByRole("button", { name: /oscuro|dark|claro|light/i }).click();
    await expect(meta).toHaveAttribute("content", "dark");

    await page.reload();
    await expect(meta).toHaveAttribute("content", "dark");

    const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    expect(bg).toBe("rgb(11, 13, 15)");

    // Toggling back when system is light removes override and restores "light dark"
    await page.getByRole("button", { name: /oscuro|dark|claro|light/i }).click();
    await expect(meta).toHaveAttribute("content", "light dark");
  });

  test("H1 & H3: zero horizontal overflow, >=44px touch targets, CLS=0, and axe contrast pass", async ({
    page,
  }, testInfo) => {
    const viewports =
      testInfo.project.name === "mobile"
        ? [
            { width: 360, height: 800 },
            { width: 390, height: 844 },
          ]
        : [{ width: 1440, height: 900 }];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      await page.goto("/");

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
      );
      expect(overflow, `Overflow at ${vp.width}x${vp.height}`).toBe(false);

      // Visible touch targets >= 44x44
      const interactive = page.locator("header a:visible, header button:visible, nav a:visible");
      const count = await interactive.count();
      for (let i = 0; i < count; i++) {
        const box = await interactive.nth(i).boundingBox();
        expect(box?.width).toBeGreaterThanOrEqual(44);
        expect(box?.height).toBeGreaterThanOrEqual(44);
      }

      // Hero image loaded & CLS check
      const metrics = await page.evaluate(
        () =>
          new Promise<{ imgOk: boolean; cls: number }>((resolve) => {
            let cls = 0;
            try {
              const observer = new PerformanceObserver((list) => {
                for (const entry of list.getEntries() as unknown as Array<
                  PerformanceEntry & { hadRecentInput?: boolean; value?: number }
                >) {
                  if (!entry.hadRecentInput && entry.value) cls += entry.value;
                }
              });
              observer.observe({ type: "layout-shift", buffered: true });
            } catch {
              // layout-shift unsupported
            }
            requestAnimationFrame(() => {
              const img = document.querySelector("main img") as HTMLImageElement | null;
              resolve({
                imgOk: Boolean(img && img.complete && img.naturalWidth > 0),
                cls,
              });
            });
          }),
      );
      expect(metrics.imgOk).toBe(true);
      expect(metrics.cls).toBeLessThan(0.01);
    }

    // Axe contrast check in both Light and Dark modes
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    const lightScan = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
    expect(lightScan.violations).toEqual([]);

    const toggle = page.getByRole("button", { name: /oscuro|dark|claro|light/i });
    await toggle.click();
    await expect(toggle).toHaveCSS("color", "rgb(242, 239, 233)");
    const darkScan = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze();
    expect(darkScan.violations).toEqual([]);
  });
});
