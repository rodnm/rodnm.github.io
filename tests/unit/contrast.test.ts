import { describe, expect, it } from "vitest";
import { palette } from "../../src/lib/tokens";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16) / 255;
  const g = Number.parseInt(clean.slice(2, 4), 16) / 255;
  const b = Number.parseInt(clean.slice(4, 6), 16) / 255;
  return [r, g, b];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) =>
    c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const lighter = Math.max(la, lb);
  const darker = Math.min(la, lb);
  return (lighter + 0.05) / (darker + 0.05);
}

describe("HDD H2 — WCAG AA contrast across light & dark editorial tokens", () => {
  for (const mode of ["light", "dark"] as const) {
    const t = palette[mode];

    it(`${mode}: primary ink on canvas and surface >= 4.5`, () => {
      expect(contrastRatio(t.ink, t.canvas)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.ink, t.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.ink, t.surfaceSubtle)).toBeGreaterThanOrEqual(4.5);
    });

    it(`${mode}: muted ink on canvas and surface >= 4.5`, () => {
      expect(contrastRatio(t.inkMuted, t.canvas)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.inkMuted, t.surface)).toBeGreaterThanOrEqual(4.5);
    });

    it(`${mode}: accent on canvas & surface >= 4.5, and accentInk on accent >= 4.5`, () => {
      expect(contrastRatio(t.accent, t.canvas)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.accent, t.surface)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.accentInk, t.accent)).toBeGreaterThanOrEqual(4.5);
    });

    it(`${mode}: dock ink on dock bg/surface >= 4.5`, () => {
      expect(contrastRatio(t.dockInk, t.dockBg)).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(t.dockInk, t.dockSurface)).toBeGreaterThanOrEqual(4.5);
    });
  }
});
