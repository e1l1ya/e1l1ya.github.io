import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const singleFile = (file: string) =>
  glob({
    pattern: file,
    base: "./content",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  });

const blog = defineCollection({
  loader: glob({
    pattern: "*.md",
    base: "./content/blog",
    generateId: ({ entry }) => entry.replace(/\.md$/, ""),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

const blogPage = defineCollection({
  loader: singleFile("blog.md"),
  schema: z.object({
    eyebrow: z.string().default("Operations // Archive"),
    title: z.string(),
    summary: z.string(),
  }),
});

const about = defineCollection({
  loader: singleFile("about.md"),
  schema: z.object({
    eyebrow: z.string().default("Leadership // Profile"),
    title: z.string(),
    summary: z.string(),
    status: z.string().default("ONLINE"),
    statusLabel: z.string().default("Available for select collaborations"),
    location: z.string().default("Remote"),
    currently: z.string().default("Building"),
    focus: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
  }),
});

const contact = defineCollection({
  loader: singleFile("contact.md"),
  schema: z.object({
    eyebrow: z.string().default("Communications // Uplink"),
    title: z.string(),
    summary: z.string(),
    telegram: z.string().optional(),
    github: z.string().optional(),
    linkedin: z.string().optional(),
    twitter: z.string().optional(),
    email: z.string().optional(),
    pgp: z.string().optional(),
    availability: z.string().default("OPEN"),
    responseWindow: z.string().default("24–48H"),
  }),
});

const projects = defineCollection({
  loader: singleFile("projects.md"),
  schema: z.object({
    eyebrow: z.string().default("Analysis // Repositories"),
    title: z.string(),
    summary: z.string(),
    githubUsername: z.string().default("e1l1ya"),
    repos: z
      .array(
        z.object({
          name: z.string(),
          description: z.string().default(""),
          language: z.string().optional(),
          topics: z.array(z.string()).default([]),
          url: z.url(),
          pinned: z.boolean().default(false),
          stars: z.number().int().nonnegative().optional(),
          forks: z.number().int().nonnegative().optional(),
          updatedAt: z.string().optional(),
          archived: z.boolean().default(false),
        }),
      )
      .default([]),
  }),
});

export const collections = { blog, blogPage, about, contact, projects };
