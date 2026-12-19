import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { findLeaks } from "../../scripts/privacy.mjs";
import { routePath, switchLocalePath } from "../../src/i18n/routes";
import { ui } from "../../src/i18n/ui";

describe("i18n route symmetry & copy", () => {
  it("maps top-level routes cleanly between ES and EN", () => {
    expect(switchLocalePath("/", "en")).toBe("/en/");
    expect(switchLocalePath("/en/", "es")).toBe("/");
    expect(switchLocalePath("/proyectos/", "en")).toBe("/en/projects/");
    expect(switchLocalePath("/en/projects/", "es")).toBe("/proyectos/");
    expect(switchLocalePath("/sobre-mi/", "en")).toBe("/en/about/");
    expect(switchLocalePath("/en/about/", "es")).toBe("/sobre-mi/");
    expect(switchLocalePath("/cv/", "en")).toBe("/en/cv/");
    expect(switchLocalePath("/en/cv/", "es")).toBe("/cv/");
  });

  it("maps project detail slugs cleanly between ES and EN", () => {
    expect(switchLocalePath("/proyectos/huella-minera/", "en")).toBe("/en/projects/huella-minera/");
    expect(switchLocalePath("/en/projects/huella-minera/", "es")).toBe("/proyectos/huella-minera/");
  });

  it("keeps PDF routes synced and present in public/cv", () => {
    expect(existsSync(join(process.cwd(), "public", ui.es.cv.pdfHref))).toBe(true);
    expect(existsSync(join(process.cwd(), "public", ui.en.cv.pdfHref))).toBe(true);
    expect(routePath("es", "home")).toBe("/");
    expect(routePath("en", "home")).toBe("/en/");
  });
});

describe("migrated content parity & privacy rules", () => {
  it("has identical project slugs in ES and EN", () => {
    const esFiles = readdirSync(join(process.cwd(), "src/content/projects/es")).sort();
    const enFiles = readdirSync(join(process.cwd(), "src/content/projects/en")).sort();
    expect(esFiles.length).toBe(6);
    expect(esFiles).toEqual(enFiles);
  });

  it("detects synthetic phone/ID/template leaks and allows clean copy", () => {
    expect(findLeaks("Call +51 912 345 678").length).toBeGreaterThan(0);
    expect(findLeaks("DNI 12345678").length).toBeGreaterThan(0);
    expect(findLeaks("its.ashwin.23@gmail.com").length).toBeGreaterThan(0);
    expect(findLeaks("Rodrigo Norabuena · Lima · Peru · 2026")).toEqual([]);
  });
});
