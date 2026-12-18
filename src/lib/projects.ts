import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../i18n/locales";

export type ProjectEntry = CollectionEntry<"projects">;

export function projectSlug(entry: ProjectEntry): string {
  return entry.id.replace(/^(es|en)\//, "");
}

export async function getProjects(lang: Locale): Promise<ProjectEntry[]> {
  const all = await getCollection("projects", ({ id }) => id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}

export function filterByCategory<T extends { categories: readonly string[] }>(
  items: readonly T[],
  category: string | null | undefined,
): T[] {
  if (!category || category === "all") return [...items];
  return items.filter((item) => item.categories.includes(category));
}
