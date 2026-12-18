/**
 * Design token color palette (single source of truth for tests & theme-color meta).
 * Keep synchronized with `@theme` / `:root` tokens in `src/styles/global.css`.
 *
 * HDD H2 pivot record:
 * - Initial light accent #C84B31 yielded 4.28:1 on #F7F5F0 (falsified < 4.5:1).
 * - Pivoted light accent to #B03A20 (5.58:1 on canvas, 5.16:1 on surface, 6.06:1 w/ #FFFFFF).
 * - Dark accent #E86F54 yields > 5.0:1 on #14171B surface and > 5.5:1 w/ #0B0D0F ink.
 */
export const palette = {
  light: {
    canvas: "#F7F5F0",
    surface: "#EFECE4",
    surfaceSubtle: "#E5E0D5",
    ink: "#111315",
    inkMuted: "#52565E",
    border: "#DDD8CE",
    accent: "#B03A20",
    accentInk: "#FFFFFF",
    dockBg: "#14171B",
    dockSurface: "#22262D",
    dockInk: "#F7F5F0",
  },
  dark: {
    canvas: "#0B0D0F",
    surface: "#14171B",
    surfaceSubtle: "#1C2026",
    ink: "#F2EFE9",
    inkMuted: "#A1A6B0",
    border: "#252A33",
    accent: "#E86F54",
    accentInk: "#0B0D0F",
    dockBg: "#14171B",
    dockSurface: "#22262D",
    dockInk: "#F2EFE9",
  },
} as const;
