import { defineCollection } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

export const l10n = z.object({ es: z.string().min(1), en: z.string().min(1) });

const yearMonth = z
  .string()
  .regex(/^\d{4}-\d{2}$/, "use YYYY-MM")
  .or(z.date().transform((d) => d.toISOString().slice(0, 7)));

const headlinePart = z.object({
  text: z.string().min(1),
  style: z.enum(["plain", "accent", "italic"]),
});

const profile = defineCollection({
  loader: file("src/data/profile.yaml"),
  schema: z.object({
    kicker: l10n,
    headline: z.object({
      es: z.array(z.array(headlinePart).min(1)).min(1),
      en: z.array(z.array(headlinePart).min(1)).min(1),
    }),
    bio: l10n,
    about: z.object({
      es: z.array(z.string().min(1)).min(1),
      en: z.array(z.string().min(1)).min(1),
    }),
    interests: z.object({ es: z.array(z.string()).min(1), en: z.array(z.string()).min(1) }),
    cvProfile: l10n,
  }),
});

const experience = defineCollection({
  loader: file("src/data/experience.yaml"),
  schema: z.object({
    kind: z.enum(["work", "volunteer"]),
    role: l10n,
    org: z.string(),
    location: z.string(),
    start: yearMonth,
    end: yearMonth.nullable(),
    summary: l10n.optional(),
    metric: z.object({ value: l10n, label: l10n }).optional(),
    highlights: z.array(l10n).min(1),
    stack: z.array(z.string()).default([]),
  }),
});

const skills = defineCollection({
  loader: file("src/data/skills.yaml"),
  schema: z.object({
    order: z.number(),
    label: l10n,
    items: z.array(z.string()).min(1),
    items_en: z.array(z.string()).optional(),
  }),
});

const education = defineCollection({
  loader: file("src/data/education.yaml"),
  schema: z.object({
    kind: z.enum(["degree", "diploma", "program"]),
    title: l10n,
    org: z.string(),
    period: l10n,
    note: l10n,
    start: yearMonth.optional(),
    end: yearMonth.optional(),
    conferred: yearMonth.optional(),
    current: z.boolean().default(false),
  }),
});

const honors = defineCollection({
  loader: file("src/data/honors.yaml"),
  schema: z.object({
    kind: z.enum(["datathon", "scholarship", "certification"]),
    badge: l10n,
    title: l10n,
    issuer: z.string(),
    year: z.string(),
    summary: l10n,
  }),
});

const archive = defineCollection({
  loader: file("src/data/archive.yaml"),
  schema: ({ image }) =>
    z.object({
      title: l10n,
      summary: l10n,
      metric: z.string().optional(),
      year: z.number().int(),
      context: l10n,
      categories: z
        .array(z.enum(["econometria", "geoespacial", "riesgo", "datos", "ia", "bi", "politica"]))
        .min(1),
      stack: z.array(z.string()).min(1),
      cover: image(),
      coverAlt: l10n,
      links: z
        .array(z.object({ kind: z.enum(["repo", "demo", "report", "video"]), url: z.url() }))
        .default([]),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      question: z.string().min(1),
      result: z.object({ value: z.string().min(1), label: z.string().min(1) }),
      metrics: z
        .array(z.object({ value: z.string().min(1), label: z.string().min(1) }))
        .default([]),
      stack: z.array(z.string()).min(1),
      cover: image(),
      coverAlt: z.string().min(1),
      coverFit: z.enum(["cover", "contain"]).default("cover"),
      year: z.number().int(),
      order: z.number().int(),
      context: z.string().min(1),
      categories: z
        .array(z.enum(["econometria", "geoespacial", "riesgo", "datos", "ia", "bi", "politica"]))
        .min(1),
      links: z
        .array(
          z.object({
            kind: z.enum(["repo", "demo", "video", "report", "story"]),
            url: z.url(),
          }),
        )
        .default([]),
    }),
});

export const collections = { profile, experience, skills, education, honors, archive, projects };
