import type { Locale } from "./locales";

export type RouteKey = "home" | "projects" | "about" | "cv";

const routeMap: Record<RouteKey, Record<Locale, string>> = {
  home: { es: "/", en: "/en/" },
  projects: { es: "/proyectos/", en: "/en/projects/" },
  about: { es: "/sobre-mi/", en: "/en/about/" },
  cv: { es: "/cv/", en: "/en/cv/" },
};

export function routePath(lang: Locale, key: RouteKey): string {
  return routeMap[key][lang];
}

export function projectPath(lang: Locale, slug: string): string {
  return lang === "es" ? `/proyectos/${slug}/` : `/en/projects/${slug}/`;
}

/**
 * Maps any current pathname cleanly to its equivalent route in `targetLang`.
 */
export function switchLocalePath(pathname: string, targetLang: Locale): string {
  const normalized = pathname.endsWith("/") ? pathname : `${pathname}/`;

  if (normalized === "/" || normalized === "/en/") return routePath(targetLang, "home");
  if (normalized === "/proyectos/" || normalized === "/en/projects/") {
    return routePath(targetLang, "projects");
  }
  if (normalized === "/sobre-mi/" || normalized === "/en/about/") {
    return routePath(targetLang, "about");
  }
  if (normalized === "/cv/" || normalized === "/en/cv/") {
    return routePath(targetLang, "cv");
  }

  const esProj = normalized.match(/^\/proyectos\/([^/]+)\/$/);
  if (esProj) return projectPath(targetLang, esProj[1]);

  const enProj = normalized.match(/^\/en\/projects\/([^/]+)\/$/);
  if (enProj) return projectPath(targetLang, enProj[1]);

  return routePath(targetLang, "home");
}
