import { getCollection, type CollectionEntry } from "astro:content";
import { siteConfig, type StatKey } from "../../site.config";
import { slugify } from "./utils";

export type PostEntry = CollectionEntry<"posts">;

export interface Post extends PostEntry {
  slug: string;
  wordCount: number;
  readingTime: number;
  categorySlug: string;
  tagSlugs: string[];
}

export interface Category {
  name: string;
  slug: string;
  description?: string;
  posts: Post[];
  count: number;
}

export interface Tag {
  name: string;
  slug: string;
  posts: Post[];
  count: number;
}

export function countWords(markdown: string): number {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_~\-]+/g, " ");

  return text.split(/\s+/).filter(Boolean).length;
}

export async function getPosts(
  options: { includeDrafts?: boolean } = {},
): Promise<Post[]> {
  const includeDrafts = options.includeDrafts ?? import.meta.env.DEV;
  const entries = await getCollection(
    "posts",
    ({ data }) => includeDrafts || !data.draft,
  );

  const posts = entries.map((entry) => {
    const body = entry.body ?? "";
    const wordCount = countWords(body);

    return {
      ...entry,
      slug: entry.id,
      wordCount,
      readingTime: Math.max(1, Math.round(wordCount / 200)),
      categorySlug: slugify(entry.data.category),
      tagSlugs: entry.data.tags.map(slugify),
    };
  });

  return posts.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
}

export function getCategories(posts: Post[]): Category[] {
  const configured = siteConfig.radar.categories.map((category) => ({
    name: category.name,
    slug: category.slug,
    description: category.description,
    posts: posts.filter((post) => post.categorySlug === category.slug),
    count: 0,
  }));

  const known = new Set(configured.map((category) => category.slug));
  const extras = new Map<string, Category>();

  for (const post of posts) {
    if (known.has(post.categorySlug)) continue;

    let category = extras.get(post.categorySlug);
    if (!category) {
      category = {
        name: post.data.category,
        slug: post.categorySlug,
        posts: [],
        count: 0,
      };
      extras.set(post.categorySlug, category);
    }
    category.posts.push(post);
  }

  return [...configured, ...extras.values()].map((category) => ({
    ...category,
    count: category.posts.length,
  }));
}

export function getAllTags(posts: Post[]): Tag[] {
  const tags = new Map<string, Tag>();

  for (const post of posts) {
    post.data.tags.forEach((tag, index) => {
      const slug = post.tagSlugs[index] ?? slugify(tag);
      let entry = tags.get(slug);
      if (!entry) {
        entry = { name: tag, slug, posts: [], count: 0 };
        tags.set(slug, entry);
      }
      entry.posts.push(post);
    });
  }

  return [...tags.values()]
    .map((tag) => ({ ...tag, count: tag.posts.length }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function getStats(
  posts: Post[],
  categories: Category[],
  tags: Tag[],
): Record<StatKey, number> {
  return {
    posts: posts.length,
    categories: categories.length,
    tags: tags.length,
    words: posts.reduce((total, post) => total + post.wordCount, 0),
  };
}
